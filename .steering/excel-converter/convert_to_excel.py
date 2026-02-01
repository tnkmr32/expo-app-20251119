#!/usr/bin/env python3
"""
UXシナリオテストケースをExcelファイルに変換するスクリプト

Markdownファイル（output/scenario-test/*.md）を解析して、
構造化されたExcelファイルに変換します。
"""

import re
import os
from pathlib import Path
from typing import Dict, List, Any
from dataclasses import dataclass
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter


@dataclass
class TestStep:
    """テストステップのデータクラス"""
    step_number: int
    description: str
    expected_results: List[str]
    ux_criteria: str


@dataclass
class TestCase:
    """テストケースのデータクラス"""
    test_id: str
    title: str
    persona: str
    priority: str
    test_type: str
    preconditions: List[str]
    steps: List[TestStep]
    postconditions: List[str]
    ux_checklist: List[Dict[str, Any]]
    notes: List[str]


class MarkdownParser:
    """Markdownファイルを解析してテストケースを抽出"""
    
    def __init__(self, file_path: str):
        self.file_path = file_path
        with open(file_path, 'r', encoding='utf-8') as f:
            self.content = f.read()
    
    def parse(self) -> TestCase:
        """Markdownファイルを解析してTestCaseオブジェクトを返す"""
        lines = self.content.split('\n')
        
        # テストIDとタイトルを抽出
        test_id, title = self._extract_title(lines)
        
        # メタデータを抽出
        persona = self._extract_field(lines, '**ユーザーペルソナ**:')
        priority = self._extract_field(lines, '**優先度**:')
        test_type = self._extract_field(lines, '**テストタイプ**:')
        
        # セクションを抽出
        preconditions = self._extract_section_list(lines, '#### 事前条件')
        steps = self._extract_steps(lines)
        postconditions = self._extract_section_list(lines, '#### 事後条件')
        ux_checklist = self._extract_checklist(lines)
        notes = self._extract_section_list(lines, '#### 備考')
        
        return TestCase(
            test_id=test_id,
            title=title,
            persona=persona,
            priority=priority,
            test_type=test_type,
            preconditions=preconditions,
            steps=steps,
            postconditions=postconditions,
            ux_checklist=ux_checklist,
            notes=notes
        )
    
    def _extract_title(self, lines: List[str]) -> tuple[str, str]:
        """タイトルとテストIDを抽出"""
        for line in lines:
            if line.startswith('### TC-'):
                match = re.match(r'### (TC-\d+):\s*(.+)', line)
                if match:
                    return match.group(1), match.group(2)
        return "TC-000", "不明なテストケース"
    
    def _extract_field(self, lines: List[str], field_name: str) -> str:
        """特定のフィールドを抽出"""
        for line in lines:
            if field_name in line:
                return line.split(field_name, 1)[1].strip()
        return ""
    
    def _extract_section_list(self, lines: List[str], section_header: str) -> List[str]:
        """セクション内のリスト項目を抽出"""
        items = []
        in_section = False
        
        for line in lines:
            if section_header in line:
                in_section = True
                continue
            
            if in_section:
                if line.startswith('####'):
                    break
                if line.strip().startswith('-'):
                    items.append(line.strip()[1:].strip())
        
        return items
    
    def _extract_steps(self, lines: List[str]) -> List[TestStep]:
        """テスト手順を抽出"""
        steps = []
        current_step = None
        expected_results = []
        ux_criteria = ""
        in_expected = False
        in_ux = False
        
        for line in lines:
            # ステップの開始を検出
            step_match = re.match(r'#####\s*ステップ\s*(\d+):\s*(.+)', line)
            if step_match:
                # 前のステップを保存
                if current_step:
                    steps.append(TestStep(
                        step_number=current_step[0],
                        description=current_step[1],
                        expected_results=expected_results,
                        ux_criteria=ux_criteria
                    ))
                
                # 新しいステップを開始
                current_step = (int(step_match.group(1)), step_match.group(2))
                expected_results = []
                ux_criteria = ""
                in_expected = False
                in_ux = False
                continue
            
            # 期待される結果セクション
            if '**期待される結果:**' in line:
                in_expected = True
                in_ux = False
                continue
            
            # UX基準セクション
            if '**UX 基準:**' in line:
                in_ux = True
                in_expected = False
                ux_criteria = line.split('**UX 基準:**', 1)[1].strip()
                continue
            
            # 次のセクションへの移行を検出
            if line.startswith('####'):
                in_expected = False
                in_ux = False
            
            # 期待される結果のリスト項目を収集
            if in_expected and line.strip().startswith('-'):
                expected_results.append(line.strip()[1:].strip())
        
        # 最後のステップを保存
        if current_step:
            steps.append(TestStep(
                step_number=current_step[0],
                description=current_step[1],
                expected_results=expected_results,
                ux_criteria=ux_criteria
            ))
        
        return steps
    
    def _extract_checklist(self, lines: List[str]) -> List[Dict[str, Any]]:
        """UX検証チェックリストを抽出"""
        checklist = []
        in_checklist = False
        
        for line in lines:
            if '#### UX 検証チェックリスト' in line:
                in_checklist = True
                continue
            
            if in_checklist:
                if line.startswith('####'):
                    break
                
                if line.strip().startswith('- ['):
                    checked = '[x]' in line
                    text = re.sub(r'- \[.\]\s*', '', line).strip()
                    checklist.append({'checked': checked, 'text': text})
        
        return checklist


class ExcelConverter:
    """テストケースをExcelファイルに変換"""
    
    def __init__(self):
        self.wb = Workbook()
        self.ws = self.wb.active
        self.ws.title = "テストケース"
        
        # スタイル定義
        self.header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
        self.header_font = Font(bold=True, color="FFFFFF", size=11)
        self.section_fill = PatternFill(start_color="D9E1F2", end_color="D9E1F2", fill_type="solid")
        self.section_font = Font(bold=True, size=10)
        self.border = Border(
            left=Side(style='thin'),
            right=Side(style='thin'),
            top=Side(style='thin'),
            bottom=Side(style='thin')
        )
        
        self.current_row = 1
    
    def add_test_case(self, test_case: TestCase):
        """テストケースをワークシートに追加"""
        # ヘッダー情報
        self._add_header_section(test_case)
        
        # 事前条件
        self._add_list_section("事前条件", test_case.preconditions)
        
        # テスト手順
        self._add_steps_section(test_case.steps)
        
        # 事後条件
        self._add_list_section("事後条件", test_case.postconditions)
        
        # UX検証チェックリスト
        self._add_checklist_section(test_case.ux_checklist)
        
        # 備考
        self._add_list_section("備考", test_case.notes)
        
        # 空行を追加
        self.current_row += 2
    
    def _add_header_section(self, test_case: TestCase):
        """ヘッダーセクションを追加"""
        # タイトル行
        self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
        cell = self.ws[f'A{self.current_row}']
        cell.value = f"{test_case.test_id}: {test_case.title}"
        cell.fill = self.header_fill
        cell.font = Font(bold=True, color="FFFFFF", size=14)
        cell.alignment = Alignment(horizontal='left', vertical='center')
        self._apply_border(f'A{self.current_row}:E{self.current_row}')
        self.current_row += 1
        
        # メタデータ
        metadata = [
            ("ユーザーペルソナ", test_case.persona),
            ("優先度", test_case.priority),
            ("テストタイプ", test_case.test_type)
        ]
        
        for label, value in metadata:
            self.ws[f'A{self.current_row}'] = label
            self.ws[f'A{self.current_row}'].font = self.section_font
            self.ws[f'A{self.current_row}'].fill = self.section_fill
            
            self.ws.merge_cells(f'B{self.current_row}:E{self.current_row}')
            self.ws[f'B{self.current_row}'] = value
            
            self._apply_border(f'A{self.current_row}:E{self.current_row}')
            self.current_row += 1
        
        self.current_row += 1
    
    def _add_list_section(self, title: str, items: List[str]):
        """リストセクションを追加"""
        if not items:
            return
        
        # セクションヘッダー
        self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
        cell = self.ws[f'A{self.current_row}']
        cell.value = title
        cell.fill = self.section_fill
        cell.font = self.section_font
        cell.alignment = Alignment(horizontal='left', vertical='center')
        self._apply_border(f'A{self.current_row}:E{self.current_row}')
        self.current_row += 1
        
        # リスト項目
        for item in items:
            self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
            cell = self.ws[f'A{self.current_row}']
            cell.value = f"• {item}"
            cell.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
            self._apply_border(f'A{self.current_row}:E{self.current_row}')
            self.current_row += 1
        
        self.current_row += 1
    
    def _add_steps_section(self, steps: List[TestStep]):
        """テスト手順セクションを追加（横並びレイアウト）"""
        if not steps:
            return
        
        # セクションヘッダー
        self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
        cell = self.ws[f'A{self.current_row}']
        cell.value = "テスト手順"
        cell.fill = self.section_fill
        cell.font = self.section_font
        cell.alignment = Alignment(horizontal='left', vertical='center')
        self._apply_border(f'A{self.current_row}:E{self.current_row}')
        self.current_row += 1
        
        # 列ヘッダー
        headers = ['ステップ', '説明', '期待される結果', 'UX基準']
        header_cols = ['A', 'B', 'C', 'D']
        for col, header in zip(header_cols, headers):
            cell = self.ws[f'{col}{self.current_row}']
            cell.value = header
            cell.fill = PatternFill(start_color="E7E6E6", end_color="E7E6E6", fill_type="solid")
            cell.font = Font(bold=True)
            cell.alignment = Alignment(horizontal='center', vertical='center')
            cell.border = self.border
        
        # E列は使用しない（D列まで使用）
        self.ws[f'E{self.current_row}'].value = ""
        self.ws[f'E{self.current_row}'].border = self.border
        self.current_row += 1
        
        # 各ステップを行として追加
        for step in steps:
            # A列: ステップ番号
            cell_a = self.ws[f'A{self.current_row}']
            cell_a.value = step.step_number
            cell_a.alignment = Alignment(horizontal='center', vertical='top')
            cell_a.border = self.border
            
            # B列: ステップの説明
            cell_b = self.ws[f'B{self.current_row}']
            cell_b.value = step.description
            cell_b.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
            cell_b.border = self.border
            
            # C列: 期待される結果
            cell_c = self.ws[f'C{self.current_row}']
            if step.expected_results:
                cell_c.value = '\n'.join([f"• {result}" for result in step.expected_results])
            else:
                cell_c.value = ""
            cell_c.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
            cell_c.border = self.border
            
            # D列: UX基準
            cell_d = self.ws[f'D{self.current_row}']
            cell_d.value = step.ux_criteria if step.ux_criteria else ""
            cell_d.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
            cell_d.border = self.border
            
            # E列は空白
            self.ws[f'E{self.current_row}'].value = ""
            self.ws[f'E{self.current_row}'].border = self.border
            
            self.current_row += 1
        
        self.current_row += 1
    
    def _add_checklist_section(self, checklist: List[Dict[str, Any]]):
        """チェックリストセクションを追加"""
        if not checklist:
            return
        
        # セクションヘッダー
        self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
        cell = self.ws[f'A{self.current_row}']
        cell.value = "UX検証チェックリスト"
        cell.fill = self.section_fill
        cell.font = self.section_font
        cell.alignment = Alignment(horizontal='left', vertical='center')
        self._apply_border(f'A{self.current_row}:E{self.current_row}')
        self.current_row += 1
        
        # チェックリスト項目
        for item in checklist:
            checkbox = "☑" if item['checked'] else "☐"
            self.ws.merge_cells(f'A{self.current_row}:E{self.current_row}')
            cell = self.ws[f'A{self.current_row}']
            cell.value = f"{checkbox} {item['text']}"
            cell.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
            self._apply_border(f'A{self.current_row}:E{self.current_row}')
            self.current_row += 1
        
        self.current_row += 1
    
    def _apply_border(self, cell_range: str):
        """セル範囲に罫線を適用"""
        if ':' in cell_range:
            start, end = cell_range.split(':')
            start_col, start_row = self._parse_cell(start)
            end_col, end_row = self._parse_cell(end)
            
            for row in range(start_row, end_row + 1):
                for col in range(start_col, end_col + 1):
                    self.ws.cell(row=row, column=col).border = self.border
        else:
            col, row = self._parse_cell(cell_range)
            self.ws.cell(row=row, column=col).border = self.border
    
    def _parse_cell(self, cell_ref: str) -> tuple[int, int]:
        """セル参照から列番号と行番号を取得"""
        match = re.match(r'([A-Z]+)(\d+)', cell_ref)
        if match:
            col_letter = match.group(1)
            row_num = int(match.group(2))
            col_num = sum((ord(c) - ord('A') + 1) * (26 ** i) 
                         for i, c in enumerate(reversed(col_letter)))
            return col_num, row_num
        return 1, 1
    
    def adjust_column_widths(self):
        """列幅を自動調整"""
        column_widths = {
            'A': 10,   # ステップ番号
            'B': 30,   # 説明
            'C': 40,   # 期待される結果
            'D': 30,   # UX基準
            'E': 5     # 予備
        }
        
        for col, width in column_widths.items():
            self.ws.column_dimensions[col].width = width
    
    def save(self, output_path: str):
        """Excelファイルを保存"""
        self.adjust_column_widths()
        self.wb.save(output_path)


def convert_markdown_to_excel(input_dir: str, output_file: str):
    """ディレクトリ内のすべてのMarkdownファイルを1つのExcelファイルに変換"""
    input_path = Path(input_dir)
    md_files = sorted(input_path.glob('TC-*.md'))
    
    if not md_files:
        print(f"エラー: {input_dir} にテストケースファイルが見つかりません")
        return
    
    converter = ExcelConverter()
    
    for md_file in md_files:
        print(f"処理中: {md_file.name}")
        parser = MarkdownParser(str(md_file))
        test_case = parser.parse()
        converter.add_test_case(test_case)
    
    converter.save(output_file)
    print(f"\n変換完了: {output_file}")
    print(f"処理したファイル数: {len(md_files)}")


def main():
    """メイン関数"""
    import argparse
    
    parser = argparse.ArgumentParser(
        description='UXシナリオテストケースをExcelファイルに変換'
    )
    parser.add_argument(
        '-i', '--input',
        default='output/scenario-test',
        help='入力ディレクトリ（デフォルト: output/scenario-test）'
    )
    parser.add_argument(
        '-o', '--output',
        default='output/ux-test-cases.xlsx',
        help='出力Excelファイル名（デフォルト: output/ux-test-cases.xlsx）'
    )
    
    args = parser.parse_args()
    
    # 出力ディレクトリが存在しない場合は作成
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    
    convert_markdown_to_excel(args.input, args.output)


if __name__ == '__main__':
    main()
