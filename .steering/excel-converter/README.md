# UXシナリオテストケース Excel変換ツール

UXシナリオテストケースのMarkdownファイルをExcelファイル（.xlsx）に変換するPythonスクリプトです。

## 機能

- `output/scenario-test/`ディレクトリ内の複数のMarkdownテストケースを1つのExcelファイルに統合
- 構造化されたレイアウトと色分けで見やすく整形
- テストケースの全要素を保持:
  - テストID、タイトル、ペルソナ、優先度、テストタイプ
  - 事前条件、テスト手順、事後条件
  - 期待される結果とUX基準
  - UX検証チェックリスト
  - 備考

## インストール

### 1. 必要なパッケージをインストール

```bash
pip install -r requirements.txt
```

または直接インストール:

```bash
pip install openpyxl
```

## 使用方法

### 基本的な使い方

デフォルト設定で実行（`output/scenario-test/`から読み込み、`output/ux-test-cases.xlsx`に出力）:

```bash
python convert_to_excel.py
```

### カスタム入出力パス

入力ディレクトリと出力ファイルを指定:

```bash
python convert_to_excel.py -i path/to/markdown/files -o path/to/output.xlsx
```

### オプション

- `-i, --input`: 入力ディレクトリ（デフォルト: `output/scenario-test`）
- `-o, --output`: 出力Excelファイル名（デフォルト: `output/ux-test-cases.xlsx`）
- `-h, --help`: ヘルプを表示

## 出力形式

生成されるExcelファイルの特徴:

- **ヘッダー**: 青色背景、白色テキストでテストIDとタイトルを表示
- **メタデータ**: ペルソナ、優先度、テストタイプを灰色背景で表示
- **セクション**: 事前条件、テスト手順、事後条件などを明確に区切り
- **テスト手順**: ステップごとに番号付けし、期待される結果とUX基準を含む
- **チェックリスト**: ☑（チェック済み）または☐（未チェック）で表示
- **罫線**: すべてのセルに罫線を適用して読みやすく

## ファイル構成

```
.steering/excel-converter/
├── convert_to_excel.py     # メインスクリプト
├── requirements.txt         # 依存パッケージ
└── README.md               # このファイル
```

## 入力ファイルの形式

スクリプトは以下の形式のMarkdownファイルを想定しています:

```markdown
# UX シナリオテストケース

### TC-001: タイトル

**ユーザーペルソナ**: ペルソナの説明
**優先度**: クリティカル
**テストタイプ**: 機能、ユーザビリティ

#### 事前条件

- 条件1
- 条件2

#### テスト手順

##### ステップ 1: ステップの説明

**期待される結果:**

- 結果1
- 結果2

**UX 基準:** UX基準の説明

#### 事後条件

- 条件1

#### UX 検証チェックリスト

- [x] チェック済み項目
- [ ] 未チェック項目

#### 備考

- 備考1
```

## トラブルシューティング

### ModuleNotFoundError: No module named 'openpyxl'

```bash
pip install openpyxl
```

### ファイルが見つからない

入力ディレクトリにTC-\*.mdファイルが存在することを確認してください。

### パーミッションエラー

出力先ディレクトリへの書き込み権限があることを確認してください。

## ライセンス

このプロジェクトは自由に使用できます。

## 作成者

GitHub Copilot (Claude Sonnet 4.5)
