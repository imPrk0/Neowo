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
        intro: 'HTTP リクエストを送信し、レスポンスを確認。API 開発は自分の端末で進められます。',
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
        heading: '自分の環境で API を開発。',
        features: [
            { title: 'ローカルファースト', body: '基本機能はオフラインで使え、アカウントも不要です。' },
            {
                title: 'プライバシーを尊重',
                body: 'テレメトリーはありません。プロジェクトデータの外部送信にはユーザーの許可が必要です。'
            },
            { title: 'オープンソース', body: 'デスクトップ版のコアは無料で、MIT ライセンスで公開されています。' }
        ]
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
        license: 'MIT ライセンス',
        features: '機能',
        resources: 'リソース',
        community: 'コミュニティ',
        legal: '法的情報',
        contribute: '開発に参加',
        reportIssue: '問題を報告'
    }
} satisfies typeof enUS;
