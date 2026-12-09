import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '本機優先的 API 工程工作區',

    nav: {
        home: '首頁',
        docs: '文件',
        extensions: '擴充功能',
        about: '關於',
        privacy: '隱私權',
        conduct: '行為準則',
        download: '下載'
    },
    docs: {
        group: '開始使用',
        overview: '總覽',
        example: '本機請求範例',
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
        intro: '在同一個工作區設計、偵錯與測試 API，用集合管理請求，並從端點定義產生可分享的文件。',
        readDocs: '閱讀文件',
        preview: '本機請求預覽',
        workspace: '工作區',
        example: '本機範例',
        success: '成功請求',
        failure: '失敗請求',
        request: '請求',
        response: '回應',
        send: '傳送',
        headers: '標頭',
        heading: '在同一個工作區開發 API',
        available: '桌面工作區已提供',
        features: [
            { title: 'API 設計', body: '定義端點的方法、路徑、參數和回應範例，並整理至 API 集合。' },
            { title: 'HTTP 請求偵錯', body: '切換環境、設定驗證，並在請求旁查看回應標頭與本文。' },
            { title: '回應斷言與基本負載測試', body: '檢查狀態碼與回應內容，依指定的並行數執行基本負載測試。' },
            { title: '自動產生 API 文件', body: '從端點定義、描述和回應範例產生獨立的 HTML 文件，方便分享。' }
        ],
        roadmap: '功能路線圖',
        planned: [
            { title: '自動化測試', body: '將 API 檢查組成可重複執行的測試套件，在不同環境中驗證 API 行為。' },
            { title: 'Mock 服務', body: '依端點定義回傳範例回應，讓前後端在 API 實作完成前並行開發。' },
            { title: '擷取流量並自動產生端點', body: '檢查擷取的 HTTP 流量，將選取的請求自動轉為集合中可編輯的端點。' },
            {
                title: '透過 MCP 連接 AI 工具',
                body: '透過模型上下文協定（MCP）向 AI 用戶端提供 API 工具，工具呼叫受你授予的權限限制。'
            }
        ],
        storageHeading: '選擇專案資料的存放方式',
        storage: [
            {
                title: '本機儲存',
                body: '核心桌面流程可在本機使用，無須帳號，桌面應用程式不收集遙測資料。專案檔案規劃支援存放於本機資料夾，也可由 iCloud Drive 或 OneDrive 同步。'
            },
            { title: '雲端伺服器 · 規劃中', body: '按需啟用雲端專案同步和團隊協作。專案資料只會在你授權後上傳。' },
            { title: '自行部署伺服器 · 規劃中', body: '在自己的基礎設施上部署協作服務，自行管理存取權限和備份。' }
        ],
        openHeading: '完整開放原始碼，採用 GPL v3 授權',
        openBody: 'Neowo 的原始碼公開，可依 GPL v3 授權條款檢視、修改及再散布。',
        source: '查看原始碼'
    },
    download: {
        title: '下載 Neowo',
        intro: '選擇作業系統，並尋找符合處理器架構的套件。',
        platform: '作業系統',
        sourceTitle: '從原始碼執行 Neowo',
        sourceBody: '依照本機請求指南啟動桌面應用程式，並透過模擬伺服器試用。',
        sourceLink: '開啟本機設定指南'
    },
    extensions: {
        browser: '瀏覽器擴充功能',
        ide: 'IDE 擴充功能',
        unavailable: '尚未發布'
    },
    sourcePolicy: '閱讀儲存庫中的完整行為準則',
    product: '產品',
    footer: {
        iconCredits: '圖示授權',
        license: 'GPL v3 授權',
        features: '功能',
        resources: '資源',
        community: '社群',
        legal: '法律',
        contribute: '參與貢獻',
        reportIssue: '回報問題'
    }
} satisfies typeof enUS;
