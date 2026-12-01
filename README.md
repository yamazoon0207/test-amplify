# amplify-notes-app

AWS Amplify(新しいコンソール)で動かす、ノートアプリです。Next.js、認証(メールアドレスとパスワード)、PostgreSQL、Data API、行レベルセキュリティ(RLS)を使います。サインインしたユーザーは、自分のノートだけ読み書きできます。

## 構成

| ファイル | 内容 |
| --- | --- |
| `amplify.jsonc` | アプリ名、ビルド設定、バックエンドの有効化(`"backend": {}`) |
| `migrations/` | テーブルとRLSのSQL。デプロイのたびに、未適用のものが順番に実行されます |
| `lib/backend.ts` | バックエンドのクライアント(`@aws-amplifygen3/backend-client-js`) |
| `app/page.tsx` | サインアップ、サインイン、ノートの追加と一覧の画面 |
| `next.config.ts` | バックエンドのURLと公開用キーを、ブラウザのコードに渡す設定 |

バックエンドのURL(`AMPLIFY_BACKEND_URL`)と公開用キー(`AMPLIFY_BACKEND_PUBLISHABLE_KEY`)は、デプロイのたびに Amplify が設定します。どちらもブラウザのコードで使ってよい値です。

## ローカルでの確認

`aws amplifygen3` が入った AWS CLI v2 と、起動中の Docker(または Finch)が必要です。

```bash
aws amplifygen3 local run
```

## デプロイ

GitHub に push し、Amplify のコンソールでリポジトリを接続します。Git の push だけでは、バックエンドは作られません。バックエンドを有効にしてから、マイグレーションを適用します。詳しくは、Amplify のドキュメントの「Add or remove a backend」を参照してください。

## コミットしないもの

`.secrets/`、`amplify.local.json`、`.amplify/`(`.gitignore` に入れてあります)。
