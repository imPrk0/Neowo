import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: 'ローカルファーストの API 開発ワークスペース',

    nav: {
        home: 'ホーム',
        docs: 'ドキュメント',
        extensions: '拡張機能',
        about: 'Neowo について',
        privacy: 'プライバシー',
        conduct: '行動規範',
        download: 'ダウンロード'
    },
    docs: {
        group: 'はじめに',
        overview: '概要',
        example: 'ローカルリクエストの例',
        menu: 'メニュー',
        outline: 'このページの内容',
        top: 'ページの先頭へ',
        prev: '前のページ',
        next: '次のページ',
        languages: '言語を変更',
        closeLanguages: '言語選択を閉じる',
        skip: '本文へ移動'
    },
    cookies: {
        settings: 'Cookie 設定',
        title: 'アクセス解析 Cookie',
        description:
            '同意いただいた場合に、Google Analytics を使ってウェブサイトとドキュメントの利用状況を把握します。',
        reject: '解析を拒否',
        accept: '解析を許可',
        close: '閉じる'
    },
    appearance: {
        label: '外観',
        auto: 'システム設定に従う',
        light: 'ライトモード',
        dark: 'ダークモード'
    },
    home: {
        title: 'ローカルファーストの',
        accent: 'API ワークスペース。',
        intro: 'API の設計、デバッグ、テストを一つのワークスペースで。リクエストをコレクションに整理し、エンドポイント定義から共有用ドキュメントを生成できます。',
        readDocs: 'ドキュメントを読む',
        preview: 'ローカルリクエストのプレビュー',
        workspace: 'ワークスペース',
        example: 'ローカルの例',
        success: '成功するリクエスト',
        failure: '失敗するリクエスト',
        request: 'リクエスト',
        response: 'レスポンス',
        send: '送信',
        headers: 'ヘッダー',
        heading: '一つのワークスペースで API を開発',
        available: 'デスクトップ版で利用可能',
        features: [
            {
                title: 'エンドポイントの設計',
                body: 'HTTP メソッド、パス、パラメーター、レスポンス例を定義し、API コレクションにまとめます。'
            },
            {
                title: 'HTTP リクエストのデバッグ',
                body: '環境を切り替え、認証を設定し、リクエストと並べてレスポンスのヘッダーと本文を確認できます。'
            },
            {
                title: 'レスポンスの検証と基本的な負荷テスト',
                body: 'ステータスコードやレスポンスの内容を検証し、同時実行数を指定して基本的な負荷テストを実行できます。'
            },
            {
                title: 'API ドキュメントの自動生成',
                body: 'エンドポイントの定義や説明、レスポンス例を、共有しやすい独立した HTML ドキュメントに出力します。'
            }
        ],
        roadmap: '今後の機能',
        planned: [
            {
                title: '自動テスト',
                body: 'API のチェックを繰り返し実行できるテストスイートにまとめ、複数の環境で動作を検証します。'
            },
            {
                title: 'モック API',
                body: 'エンドポイント定義からレスポンス例を返し、API の実装が終わる前からフロントエンドとバックエンドを並行して開発できます。'
            },
            {
                title: '通信のキャプチャとエンドポイントの自動生成',
                body: 'キャプチャした HTTP 通信を確認し、選んだリクエストをコレクション内の編集可能なエンドポイントに変換します。'
            },
            {
                title: 'MCP による AI ツール連携',
                body: 'Model Context Protocol（MCP）経由で AI クライアントに API ツールを公開し、許可した範囲内での呼び出しを可能にします。'
            }
        ],
        storageHeading: 'プロジェクトの保存先を選択',
        storage: [
            {
                title: 'ローカル保存',
                body: 'デスクトップ版の基本機能はアカウントなしで使え、テレメトリーは収集しません。プロジェクトファイルはローカルに保存し、iCloud Drive や OneDrive の同期フォルダーにも配置できるようにする予定です。'
            },
            {
                title: 'クラウドサーバー · 計画中',
                body: '必要に応じてクラウド同期やチームでの共同作業を有効にできます。プロジェクトデータは許可を得てからアップロードします。'
            },
            {
                title: 'セルフホスト · 計画中',
                body: '共同作業用のサーバーを自分のインフラに設置し、アクセス権限やバックアップを管理できます。'
            }
        ],
        openHeading: 'GPL v3 ライセンスのオープンソース',
        openBody: 'Neowo のソースコードは公開されており、GPL v3 ライセンスに従って閲覧、変更、再配布できます。',
        source: 'ソースコードを見る'
    },
    download: {
        title: 'Neowo をダウンロード',
        intro: 'OS を選び、お使いのプロセッサーに合ったパッケージを確認してください。',
        platform: 'OS',
        sourceTitle: 'ソースコードから Neowo を起動',
        sourceBody: 'ローカルリクエストのガイドに従ってアプリを起動し、モックサーバーで試せます。',
        sourceLink: 'ローカルセットアップガイドを開く'
    },
    extensions: {
        browser: 'ブラウザー拡張機能',
        ide: 'IDE の拡張機能',
        unavailable: '未公開'
    },
    sourcePolicy: 'リポジトリの行動規範を読む',
    product: '製品',
    footer: {
        iconCredits: 'アイコンの出典',
        license: 'GPL v3 ライセンス',
        features: '機能',
        resources: 'リソース',
        community: 'コミュニティ',
        legal: '法的情報',
        contribute: '開発に参加',
        reportIssue: '問題を報告'
    }
} satisfies typeof enUS;
