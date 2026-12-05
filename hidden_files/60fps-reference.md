# 60fps.design 参考メモ（2026-12-05、なおが紹介した投稿経由で確認）

iOSアプリのマイクロインタラクション動画ギャラリー（2,100件超）。本作の仕上げで効く型：

- **Bottom Sheet Open**（Plasma Duo Style）: シートは下から spring で。コメント/共有シートの開き方に
- **Card Scale Morph**（Peaks）: カード→詳細の scale 遷移。写真ビューア・記事遷移に
- **Pop**（Duolingo Sparkle / Circle Bubbles）: いいね等の決定フィードバック。本作のダブルタップハート（bigheartA）は実装済み
- **Tab Scroll**（Revolut）: タブのインジケータが滑って移動。本作のタブ類は切替のみ
- **Press feedback**: 押下 scale 0.96 / 150ms（better-motion の数値ルールと一致）→ v594 で主要ボタンに適用

個別の動画はサイトで目視確認する前提（テキスト取得では動きの仕様は取れない）。
