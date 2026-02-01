# React Native for Web 導入計画

> **⚠️ 注意: このプロジェクトはスマートフォンアプリ（iOS/Android）専用です**  
> 製品版ではWeb対応は不要であるため、この計画は実装されていません。  
> 参考資料としてのみ残されています。

## 📋 プロジェクト概要

**プロジェクト名**: expo-app-20251119  
**フレームワーク**: Expo SDK 54 + Expo Router 6  
**対象プラットフォーム**: iOS、Android のみ  
**現在の状態**: react-native-web は依存関係に含まれていますが、Web固有の最適化は実装していません

## 🎯 目的

React Native for Webを活用して、既存のReact Nativeアプリケーションをウェブプラットフォームでも実行可能にし、コードベースの共有を最大化する。

## 📊 現状分析

### ✅ 既に導入済みの要素

1. **パッケージ**
   - `react-native-web`: ~0.21.0
   - `react-dom`: 19.1.0
   - `expo`: ~54.0.25（Web サポート内蔵）

2. **設定**
   - `app.json` に Web 設定が存在
   - `web` スクリプトが package.json に定義済み
   - Expo Router 6 による統合ルーティング

3. **実行コマンド**
   ```bash
   npm run web
   # または
   expo start --web
   ```

### 🔍 確認が必要な項目

1. **コンポーネントの互換性**
   - プラットフォーム固有のコンポーネント使用状況
   - ネイティブモジュールへの依存
   - Web未対応のサードパーティライブラリ

2. **スタイリング**
   - Platform-specific スタイル
   - レスポンシブデザインの対応
   - Web 固有の CSS 最適化

## 📝 導入ステップ

### Phase 1: 環境確認と初期セットアップ（既に完了）

- [x] react-native-web のインストール
- [x] react-dom のインストール
- [x] Expo Web 設定の追加
- [x] TypeScript 設定

### Phase 2: Web 互換性の確認（実施推奨）

1. **コンポーネント監査**

   ```bash
   # プラットフォーム固有のコードを検索
   grep -r "Platform.OS" app/
   grep -r ".ios." app/
   grep -r ".android." app/
   grep -r ".native." app/
   ```

2. **依存関係の確認**
   - expo-haptics → Web では動作しないが、エラーにはならない
   - expo-symbols → Web サポート状況の確認
   - react-native-gesture-handler → Web サポート確認
   - react-native-reanimated → Web サポート確認

### Phase 3: Web 固有の最適化

1. **Web 固有のメタタグ設定**
   - `app.json` の `web` セクションを拡張

   ```json
   "web": {
     "output": "static",
     "favicon": "./assets/images/favicon.png",
     "bundler": "metro",
     "lang": "ja"
   }
   ```

2. **レスポンシブデザインの実装**
   - メディアクエリの追加
   - `useMediaQuery` フックの活用
   - デスクトップレイアウトの最適化

3. **Web 固有のファイル作成**
   ```
   app/
     +html.tsx           # カスタム HTML ドキュメント
   components/
     *.web.tsx           # Web 固有のコンポーネント実装
   ```

### Phase 4: パフォーマンス最適化

1. **コード分割**
   - React.lazy() の活用
   - 動的インポートの実装

2. **バンドルサイズの最適化**

   ```bash
   # バンドルサイズの分析
   npx expo export --platform web --dump-sourcemap
   ```

3. **プリレンダリング/SSG の検討**
   - Expo Router の Static Export 機能を活用
   - SEO 対応の強化

### Phase 5: テストとデバッグ

1. **ブラウザ互換性テスト**
   - Chrome / Safari / Firefox / Edge
   - モバイルブラウザ（iOS Safari / Chrome Android）

2. **レスポンシブテスト**
   - デスクトップ（1920x1080, 1366x768）
   - タブレット（768x1024）
   - モバイル（375x667, 414x896）

3. **パフォーマンステスト**
   - Lighthouse スコア
   - Core Web Vitals

### Phase 6: デプロイメント

1. **ビルドコマンド**

   ```bash
   npx expo export --platform web
   ```

2. **デプロイ先の選択肢**
   - **Vercel**: 推奨（Expo との統合が良好）
   - **Netlify**: 静的ホスティング
   - **GitHub Pages**: 無料オプション
   - **AWS S3 + CloudFront**: エンタープライズ向け

3. **環境変数の設定**
   ```bash
   # .env.production
   EXPO_PUBLIC_API_URL=https://api.example.com
   ```

## 🔧 推奨される追加設定

### 1. Web 専用のメタデータ（app.json）

```json
{
  "expo": {
    "web": {
      "output": "static",
      "favicon": "./assets/images/favicon.png",
      "lang": "ja",
      "name": "Expo App",
      "description": "Your app description",
      "backgroundColor": "#ffffff",
      "themeColor": "#000000",
      "meta": {
        "viewport": "width=device-width, initial-scale=1, maximum-scale=1"
      }
    }
  }
}
```

### 2. カスタム +html.tsx ファイル

```tsx
// app/+html.tsx
import { ScrollViewStyleReset } from "expo-router/html";

export default function Root({ children }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 3. Web 固有のスタイリング

```tsx
// Platform-specific styles
import { Platform } from "react-native";

const styles = {
  container: {
    flex: 1,
    ...Platform.select({
      web: {
        maxWidth: 1200,
        marginHorizontal: "auto",
      },
      default: {},
    }),
  },
};
```

### 4. useMediaQuery フックの実装

```tsx
// hooks/useMediaQuery.ts
import { useWindowDimensions } from "react-native";

export function useMediaQuery() {
  const { width } = useWindowDimensions();

  return {
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1024,
    isDesktop: width >= 1024,
  };
}
```

## ⚠️ 注意事項と制限事項

### Web で動作しないネイティブ機能

1. **Haptic Feedback**
   - `expo-haptics` は Web では無視される
   - 条件分岐で Web では実行しないように

2. **一部のネイティブモジュール**
   - Camera / Bluetooth / NFC など
   - Platform.OS で分岐して代替実装

3. **ネイティブナビゲーションバー**
   - タブバーやヘッダーは Web 用に調整が必要

### パフォーマンス考慮事項

1. **初期バンドルサイズ**
   - Web では初回読み込みが重要
   - コード分割で最適化

2. **アニメーション**
   - Reanimated の Web サポートに制限がある場合あり
   - フォールバックアニメーションの検討

## 📈 成功指標

1. **機能的指標**
   - [ ] すべての主要機能が Web で動作
   - [ ] クロスプラットフォームでの UI 一貫性
   - [ ] レスポンシブデザインの実装

2. **パフォーマンス指標**
   - [ ] Lighthouse Performance スコア > 90
   - [ ] First Contentful Paint < 1.5s
   - [ ] Time to Interactive < 3.0s
   - [ ] バンドルサイズ < 500KB (gzipped)

3. **互換性指標**
   - [ ] 主要ブラウザでの動作確認完了
   - [ ] モバイルブラウザでの動作確認完了
   - [ ] アクセシビリティ基準への準拠

## 🚀 次のステップ

1. **Phase 2 を実行**: コンポーネント監査とプラットフォーム固有コードの確認
2. **Web で動作確認**: `npm run web` で開発サーバーを起動してテスト
3. **問題のある箇所を特定**: Web 固有の調整が必要な部分をリストアップ
4. **段階的に最適化**: レスポンシブデザイン、パフォーマンス改善を実施

## 📚 参考リソース

- [Expo Web ドキュメント](https://docs.expo.dev/workflow/web/)
- [React Native Web 公式](https://necolas.github.io/react-native-web/)
- [Expo Router ドキュメント](https://docs.expo.dev/router/introduction/)
- [React Native Web のコンポーネント対応表](https://necolas.github.io/react-native-web/docs/components/)

---

**作成日**: 2026年2月1日  
**対象プロジェクト**: expo-app-20251119  
**バージョン**: 1.0
