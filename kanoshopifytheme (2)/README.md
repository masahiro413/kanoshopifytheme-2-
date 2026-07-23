# Kano Simple Store — Shopify Liquid テーマ

Online Store 2.0(JSONテンプレート + セクション構成)で組んだ、シンプルなECサイト用のカスタムテーマです。

## 構成

```
layout/theme.liquid        共通レイアウト(head, header, footer, スクリプト読み込み)
sections/
  header.liquid            ヘッダー(ロゴ・メニュー・カートアイコン)
  footer.liquid             フッター(テキスト・メニュー)
  hero.liquid                トップのメインビジュアル
  featured-collection.liquid おすすめ商品グリッド
  main-product.liquid       商品詳細(バリアント選択・カート追加 Ajax)
  main-collection.liquid    コレクション一覧(ページネーション付き)
  main-cart.liquid          カートページ(数量変更・チェックアウト)
  main-page.liquid          固定ページ(会社概要・特商法表記など)
templates/                  各ページ種別のJSONテンプレート
snippets/                   product-card, price, icon-cart などの再利用パーツ
assets/base.css, global.js  スタイルとカート操作用JS
locales/ja.default.json     日本語の文言・スキーマ翻訳
config/settings_schema.json テーマ設定(カラーなど)
```

## この構成でできること

- トップページ:ヒーロー画像 + おすすめ商品一覧(管理画面でコレクションを選ぶだけ)
- 商品ページ:バリアント(色・サイズ等)選択、価格の動的更新、Ajaxでのカート追加
- コレクションページ:商品グリッド + ページネーション
- カートページ:数量変更、小計表示、チェックアウトへの導線
- ヘッダー/フッターのメニューは管理画面の「ナビゲーション」からそのまま反映されます

## Shopifyストアへの反映方法

1. [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) をインストール
   ```
   npm install -g @shopify/cli @shopify/theme
   ```
2. ストアにログインしてテーマをプッシュ(開発用テーマとして反映)
   ```
   shopify theme dev --store=your-store.myshopify.com
   # 問題なければ本番反映
   shopify theme push --store=your-store.myshopify.com
   ```
3. 管理画面の「オンラインストア > テーマ」でテーマエディタを開き、
   - メインメニュー / フッターメニューを設定
   - トップページの「おすすめ商品」セクションで表示するコレクションを選択
   - ヒーローセクションの画像・見出し・ボタンリンクを設定
   すれば表示が完成します。

## 注意点

- 接続されているShopifyストアは `fleur-sereine-store.myshopify.com`(開発ストア)でした。
  ご提示いただいた `jiu2pc-mm-my-com.myshopify.com` とはドメインが異なるため、
  反映先のストアを再度ご確認ください。異なるストアへ反映する場合は `--store` オプションを変更してください。
- 決済(チェックアウト以降)はShopify標準のチェックアウトフローがそのまま使われるため、テーマ側での実装は不要です。
- 商品・コレクション・在庫などのデータは管理画面(または本リポジトリと同じセッションで使えるShopify MCPツール)から登録してください。
