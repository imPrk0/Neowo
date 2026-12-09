import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '以本機為先嘅 API 工程工作區',

    nav: {
        home: '主頁',
        docs: '文件',
        extensions: '擴充功能',
        about: '關於',
        privacy: '私隱',
        conduct: '行為守則',
        download: '下載'
    },
    docs: {
        group: '點樣開始',
        overview: '概覽',
        example: '本機請求示例',
        menu: '選單',
        outline: '呢頁嘅內容',
        top: '返到頁頂',
        prev: '上一頁',
        next: '下一頁',
        languages: '轉語言',
        closeLanguages: '關閉語言選單',
        skip: '跳去正文'
    },
    cookies: {
        settings: 'Cookie 設定',
        title: '分析用 Cookie',
        description: '如果你同意，我哋會用 Google Analytics 了解大家點樣用呢個網站同睇文件。',
        reject: '拒絕分析',
        accept: '允許分析',
        close: '關閉'
    },
    appearance: {
        label: '外觀',
        auto: '跟系統設定',
        light: '淺色模式',
        dark: '深色模式'
    },
    home: {
        title: '以本機為先嘅',
        accent: 'API 工作區。',
        intro: '發送 HTTP 請求、查看回應，將 API 開發工作留喺自己部電腦。',
        readDocs: '睇文件',
        preview: '本機請求預覽',
        workspace: '工作區',
        example: '本機示例',
        success: '成功嘅請求',
        failure: '失敗嘅請求',
        request: '請求',
        response: '回應',
        send: '發送',
        headers: '標頭',
        heading: '用你自己嘅方式開發 API。',
        features: [
            { title: '本機優先', body: '核心工作流程離線都用到，唔使開帳戶。' },
            { title: '重視私隱', body: '冇遙測。專案資料只會喺你授權之後先傳出裝置。' },
            { title: '開放源碼', body: '桌面版核心免費，採用 GPL v3 授權。' }
        ]
    },
    download: {
        title: '下載 Neowo',
        intro: '揀你用緊嘅作業系統，再搵返適合你粒處理器嘅套件。',
        platform: '作業系統',
        sourceTitle: '由源碼執行 Neowo',
        sourceBody: '跟住本機請求指南啟動桌面版，再用模擬伺服器試吓。',
        sourceLink: '開啟本機設定指南'
    },
    extensions: {
        browser: '瀏覽器擴充功能',
        ide: 'IDE 擴充功能',
        unavailable: '暫時未有'
    },
    sourcePolicy: '睇程式碼儲存庫入面嘅完整行為守則',
    product: '產品',
    footer: {
        iconCredits: '圖示來源',
        license: 'GPL v3 授權',
        features: '功能',
        resources: '資源',
        community: '社群',
        legal: '法律',
        contribute: '參與貢獻',
        reportIssue: '回報問題'
    }
} satisfies typeof enUS;
