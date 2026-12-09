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
        available: '桌面工作區而家用到嘅功能',
        features: [
            { title: '設計端點', body: '喺建立 API 集合嗰陣，設定方法、路徑、參數同回應例子。' },
            { title: '除錯 HTTP 請求', body: '切換環境、設定驗證方式，喺請求旁邊睇回應標頭同內文。' },
            {
                title: '檢查回應同做負載測試',
                body: '檢查狀態碼同回應內容，仲可以設定同時發出幾多個請求，做基本負載測試。'
            },
            { title: '產生 API 文件', body: '將端點描述同回應例子匯出做獨立嘅 HTML 文件。' }
        ],
        roadmap: '開發計劃',
        planned: [
            { title: '自動化測試套件', body: '將請求檢查組合成可以重複執行嘅測試套件，驗證 API 喺唔同環境嘅表現。' },
            { title: '模擬 API', body: '跟端點定義傳返示例回應，等前端同後端可以同時開發。' },
            { title: '擷取流量同產生端點', body: '睇擷取到嘅 HTTP 流量，將揀中嘅請求變成集合入面可以編輯嘅端點。' },
            {
                title: '用 MCP 連接 AI 工具',
                body: '畀獲授權嘅 AI 用戶端透過模型上下文協議（MCP），喺你授權嘅範圍內搵同呼叫 API 工具。'
            }
        ],
        storageHeading: '揀專案擺喺邊度',
        storage: [
            {
                title: '本機儲存',
                body: '喺自己部機用桌面版嘅核心功能，唔使開帳戶，桌面版亦唔收集遙測資料。計劃中嘅專案格式會用本機檔案，可以放喺由 iCloud Drive 或 OneDrive 同步嘅資料夾。'
            },
            {
                title: '託管雲端服務 · 規劃中',
                body: '有需要先開啟伺服器同步同團隊協作。專案資料只會喺你授權之後先上傳。'
            },
            { title: '自行託管伺服器 · 規劃中', body: '喺自己嘅基礎設施運行協作伺服器，自己管理存取權限同備份。' }
        ],
        openHeading: '用 GNU GPL v3 開放源碼',
        openBody: 'Neowo 嘅源碼係公開嘅，可以按 GNU GPL v3 睇、修改同再發佈。',
        source: '睇源碼'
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
