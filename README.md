# Expo Todo アプリ 📝

> Expo と React Native で構築されたシンプルで使いやすい Todo 管理アプリ

[![Expo](https://img.shields.io/badge/Expo-~54.0-000020.svg?style=flat&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB.svg?style=flat&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-~5.9-3178C6.svg?style=flat&logo=typescript)](https://www.typescriptlang.org)

## ✨ 主な機能

### Todo アプリ

- ✅ **タスク管理** - タスクの追加、完了、削除
- 🏷️ **フィルタリング** - 全て / 未完了 / 完了済みの 3 つのビュー
- 🎨 **ダークモード対応** - システムテーマに自動対応
- 📱 **クロスプラットフォーム** - iOS、Android、Web で動作

### GitHub Copilot スキル

- 📝 **README Writer** - 効果的な README ファイルの作成支援
- 🔄 **Refactor** - コードリファクタリングのベストプラクティス
- 💾 **Git Commit** - Conventional Commits に準拠したコミットメッセージ生成

### 技術的特徴

- 🚀 **モダンな技術スタック** - Expo Router、React 19、TypeScript
- ⚡ **最新機能** - React Compiler、Typed Routes、New Architecture

## 📦 インストール

### 必要な環境

- Node.js 18 以上
- npm または yarn
- iOS 開発の場合: Xcode（macOS のみ）
- Android 開発の場合: Android Studio

### セットアップ

```bash
# リポジトリをクローン
git clone <repository-url>
cd expo-app-20251119

# 依存関係をインストール
npm install
```

## 🚀 開発

### アプリの起動

```bash
# 開発サーバーを起動
npm start

# 特定のプラットフォームで起動
npm run ios      # iOS シミュレータ
npm run android  # Android エミュレータ
npm run web      # ブラウザ
```

起動後、以下のオプションから選択できます：

- **Expo Go アプリ** - QR コードをスキャンして実機で確認
- **iOS シミュレータ** - 'i' キーを押して起動
- **Android エミュレータ** - 'a' キーを押して起動
- **Web ブラウザ** - 'w' キーを押して起動

### その他のコマンド

```bash
# コードのリント
npm run lint

# プロジェクトリセット（テンプレートコード削除）
npm run reset-project
```

## 📖 プロジェクト構造

```
expo-app-20251119/
├── .github/               # GitHub 設定
│   └── skills/           # GitHub Copilot スキル定義
│       ├── readme-writer/ # README 作成スキル
│       ├── refactor/     # リファクタリングスキル
│       └── git-commit/   # Git コミットスキル
├── app/                   # アプリケーションのルーティング
│   ├── (tabs)/           # タブナビゲーション
│   │   ├── index.tsx     # ホーム画面
│   │   ├── todo.tsx      # Todo 画面（メイン機能）
│   │   └── explore.tsx   # 探索画面
│   ├── _layout.tsx       # ルートレイアウト
│   └── modal.tsx         # モーダル画面
├── components/           # 再利用可能なコンポーネント
│   ├── add-task-modal.tsx # タスク追加モーダル
│   ├── todo-item.tsx     # Todoアイテム
│   └── ui/              # UIコンポーネント
├── constants/           # 定数定義
│   └── theme.ts         # テーマ設定
├── hooks/               # カスタムフック
├── assets/              # 画像やフォント
└── docs/                # ドキュメント
    └── todo-app-design-spec.md
```

## 🎯 使い方

### Todo 機能

1. **タスクを追加**

   - 画面右下の「＋」ボタンをタップ
   - タスク内容を入力して「追加」

2. **タスクを完了**

   - タスク左側のチェックボックスをタップ

3. **タスクを削除**

   - タスクを左にスワイプして削除ボタンを表示
   - 削除ボタンをタップ

4. **フィルタリング**
   - 「全て」: すべてのタスクを表示
   - 「未完了」: 未完了のタスクのみ表示
   - 「完了済み」: 完了したタスクのみ表示

## 🛠️ 技術スタック

- **フレームワーク**: [Expo](https://expo.dev) ~54.0
- **言語**: TypeScript ~5.9
- **UI ライブラリ**: React Native 0.81
- **ナビゲーション**: [Expo Router](https://docs.expo.dev/router/introduction/) ~6.0（ファイルベースルーティング）
- **アイコン**: @expo/vector-icons
- **状態管理**: React Hooks（useState）

### 主要な依存関係

```json
{
  "expo": "~54.0.25",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo-router": "~6.0.15",
  "typescript": "~5.9.2"
}
```

## 📚 ドキュメント

### プロジェクトドキュメント

- [Todo アプリ設計仕様](docs/todo-app-design-spec.md) - UI コンポーネント、データ構造、イベント定義

### GitHub Copilot スキル

このプロジェクトには、開発を効率化する GitHub Copilot スキルが含まれています：

- [README Writer](.github/skills/readme-writer/SKILL.md) - README 作成のベストプラクティスとテンプレート
- [Refactor](.github/skills/refactor/SKILL.md) - コードリファクタリングのパターンと手法
- [Git Commit](.github/skills/git-commit/SKILL.md) - Conventional Commits に基づくコミットメッセージ作成

### Expo 公式リソース

- [Expo ドキュメント](https://docs.expo.dev/) - 基礎から応用まで
- [Expo チュートリアル](https://docs.expo.dev/tutorial/introduction/) - ステップバイステップガイド
- [Expo Router](https://docs.expo.dev/router/introduction/) - ファイルベースルーティング

## 🤝 コントリビューション

プルリクエストを歓迎します！大きな変更の場合は、まず Issue を開いて変更内容を議論してください。

### 開発フロー

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'feat: add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

**ヒント**: Conventional Commits 形式でのコミットメッセージ作成には、`.github/skills/git-commit/SKILL.md` を参照してください。

## 📄 ライセンス

このプロジェクトは MIT ライセンスの下で公開されています。

## 🙏 謝辞

このプロジェクトは [create-expo-app](https://www.npmjs.com/package/create-expo-app) で作成されました。

---

**開発者向けメモ**:

- React Compiler 実験的機能が有効: `experiments.reactCompiler: true`
- Typed Routes 有効: `experiments.typedRoutes: true`
- New Architecture 有効: `newArchEnabled: true`
