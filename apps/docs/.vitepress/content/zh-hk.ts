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
        available: '桌面工作區現有功能',
        features: [
            { title: '設計端點', body: '定義方法、路徑、參數和回應範例，並將端點加入 API 集合。' },
            { title: '偵錯 HTTP 請求', body: '切換環境、設定驗證方式，並在請求旁檢視回應標頭和內文。' },
            { title: '檢查回應及執行負載測試', body: '檢查狀態碼和回應內容，並按指定的並行請求數執行基本負載測試。' },
            { title: '產生 API 文件', body: '將端點描述和回應範例匯出為獨立的 HTML 文件。' }
        ],
        roadmap: '開發計劃',
        planned: [
            { title: '自動化測試套件', body: '把請求檢查組合成可重複執行的測試套件，以驗證 API 在不同環境下的行為。' },
            { title: '模擬 API', body: '依照端點定義提供範例回應，讓前端和後端可以並行開發。' },
            { title: '擷取流量並產生端點', body: '檢視擷取的 HTTP 流量，將選取的請求轉換成集合內可編輯的端點。' },
            {
                title: '透過 MCP 連接 AI 工具',
                body: '讓獲授權的 AI 用戶端透過模型上下文協議（MCP），在你授予的權限內探索及呼叫 API 工具。'
            }
        ],
        storageHeading: '選擇項目的儲存位置',
        storage: [
            {
                title: '本機儲存',
                body: '在裝置上使用桌面核心功能，無須帳戶，桌面應用程式亦不收集遙測資料。規劃中的項目格式採用本機檔案，可存放在由 iCloud Drive 或 OneDrive 同步的資料夾。'
            },
            {
                title: '託管雲端服務 · 規劃中',
                body: '按需要啟用伺服器項目同步和團隊協作。項目資料只會在你授權後上傳。'
            },
            { title: '自行託管伺服器 · 規劃中', body: '在自己的基礎設施上運行協作伺服器，自行管理存取權限和備份。' }
        ],
        openHeading: '以 GNU GPL v3 開放源碼',
        openBody: 'Neowo 的原始碼公開，可依照 GNU GPL v3 檢視、修改和再發佈。',
        source: '檢視原始碼'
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
