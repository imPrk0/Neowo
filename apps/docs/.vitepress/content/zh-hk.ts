import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '本機優先的 API 工程工作區',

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
        group: '開始使用',
        overview: '總覽',
        example: '本機請求示例',
        menu: '選單',
        outline: '本頁內容',
        top: '回到頂端',
        prev: '上一頁',
        next: '下一頁',
        languages: '切換語言',
        closeLanguages: '關閉語言選擇',
        skip: '跳至內容'
    },
    cookies: {
        settings: 'Cookie 設定',
        title: '分析 Cookie',
        description: '經你同意後，我們會使用 Google Analytics 瞭解官網與文件的瀏覽情況。',
        reject: '拒絕分析',
        accept: '允許分析',
        close: '關閉'
    },
    appearance: {
        label: '外觀',
        auto: '跟隨系統',
        light: '淺色模式',
        dark: '深色模式'
    },
    home: {
        title: '本機優先的',
        accent: 'API 工作區。',
        intro: '發送 HTTP 請求、檢查回應，把 API 開發工作留在自己的電腦上。',
        readDocs: '閱讀文件',
        preview: '本機請求預覽',
        workspace: '工作區',
        example: '本機示例',
        success: '成功請求',
        failure: '失敗請求',
        request: '請求',
        response: '回應',
        send: '發送',
        headers: '標頭',
        heading: '掌握自己的 API 開發流程。',
        features: [
            { title: '本機優先', body: '核心工作流程可離線使用，無須帳戶。' },
            { title: '重視隱私', body: '不收集遙測資料。項目資料只會在你授權後傳出裝置。' },
            { title: '開放源碼', body: '桌面版核心免費，採用 GPL v3 授權。' }
        ]
    },
    download: {
        title: '下載 Neowo',
        intro: '選擇作業系統，並尋找符合處理器架構的套件。',
        platform: '作業系統',
        sourceTitle: '從源碼執行 Neowo',
        sourceBody: '依照本機請求指南啟動桌面應用程式，並透過模擬伺服器試用。',
        sourceLink: '開啟本機設定指南'
    },
    extensions: {
        browser: '瀏覽器擴充功能',
        ide: 'IDE 擴充功能',
        unavailable: '尚未發布'
    },
    sourcePolicy: '閱讀程式碼儲存庫中的完整行為守則',
    product: '產品',
    footer: {
        iconCredits: '圖示授權',
        license: 'GPL v3 授權',
        features: '功能',
        resources: '資源',
        community: '社群',
        legal: '法律',
        contribute: '參與貢獻',
        reportIssue: '報告問題'
    }
} satisfies typeof enUS;
