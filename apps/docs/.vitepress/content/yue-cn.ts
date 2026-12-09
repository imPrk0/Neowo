import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '以本机为先嘅 API 工程工作区',

    nav: {
        home: '主页',
        docs: '文件',
        extensions: '扩充功能',
        about: '关于',
        privacy: '隐私',
        conduct: '行为守则',
        download: '下载'
    },
    docs: {
        group: '点样开始',
        overview: '概览',
        example: '本机请求示例',
        menu: '选单',
        outline: '呢页嘅内容',
        top: '返到页顶',
        prev: '上一页',
        next: '下一页',
        languages: '转语言',
        closeLanguages: '关闭语言选单',
        skip: '跳去正文'
    },
    cookies: {
        settings: 'Cookie 设定',
        title: '分析用 Cookie',
        description: '如果你同意，我哋会用 Google Analytics 了解大家点样用呢个网站同睇文件。',
        reject: '拒绝分析',
        accept: '允许分析',
        close: '关闭'
    },
    appearance: {
        label: '外观',
        auto: '跟系统设定',
        light: '浅色模式',
        dark: '深色模式'
    },
    home: {
        title: '以本机为先嘅',
        accent: 'API 工作区。',
        intro: '发送 HTTP 请求、查看回应，将 API 开发工作留喺自己部电脑。',
        readDocs: '睇文件',
        preview: '本机请求预览',
        workspace: '工作区',
        example: '本机示例',
        success: '成功嘅请求',
        failure: '失败嘅请求',
        request: '请求',
        response: '回应',
        send: '发送',
        headers: '请求头',
        heading: '用你自己嘅方式开发 API。',
        available: '桌面工作区而家用到嘅功能',
        features: [
            { title: '设计端点', body: '喺建立 API 集合嗰阵，设定方法、路径、参数同响应示例。' },
            { title: '调试 HTTP 请求', body: '切换环境、设置认证方式，喺请求隔篱睇响应头同正文。' },
            {
                title: '检查响应同做负载测试',
                body: '检查状态码同响应内容，仲可以设置同时发出几多个请求，做基本负载测试。'
            },
            { title: '生成 API 文档', body: '将端点描述同响应示例导出做独立嘅 HTML 文档。' }
        ],
        roadmap: '开发计划',
        planned: [
            { title: '自动化测试套件', body: '将请求检查组合成可以重复运行嘅测试套件，验证 API 喺唔同环境嘅表现。' },
            { title: '模拟 API', body: '跟端点定义传返示例响应，等前端同后端可以同时开发。' },
            { title: '捕获流量同生成端点', body: '睇捕获到嘅 HTTP 流量，将拣中嘅请求变成集合入面可以编辑嘅端点。' },
            {
                title: '用 MCP 连接 AI 工具',
                body: '畀获授权嘅 AI 客户端透过模型上下文协议（MCP），喺你授权嘅范围入面揾同调用 API 工具。'
            }
        ],
        storageHeading: '拣专案摆喺边度',
        storage: [
            {
                title: '本机存储',
                body: '喺自己部机用桌面版嘅核心功能，唔使开账号，桌面版亦唔收集遥测数据。计划中嘅专案格式会用本机文件，可以放喺由 iCloud Drive 或 OneDrive 同步嘅文件夹。'
            },
            {
                title: '托管云服务 · 规划中',
                body: '有需要先开启服务器同步同团队协作。专案资料只会喺你授权之后先上传。'
            },
            { title: '自行托管服务器 · 规划中', body: '喺自己嘅基础设施运行协作服务器，自己管理访问权限同备份。' }
        ],
        openHeading: '用 GNU GPL v3 开放源码',
        openBody: 'Neowo 嘅源码系公开嘅，可以按 GNU GPL v3 睇、修改同再分发。',
        source: '睇源码'
    },
    download: {
        title: '下载 Neowo',
        intro: '拣你用紧嘅操作系统，再揾返适合你粒处理器嘅套件。',
        platform: '操作系统',
        sourceTitle: '由源码执行 Neowo',
        sourceBody: '跟住本机请求指南启动桌面版，再用模拟服务器试吓。',
        sourceLink: '开启本机设定指南'
    },
    extensions: {
        browser: '浏览器扩展',
        ide: 'IDE 扩展',
        unavailable: '暂时未有'
    },
    sourcePolicy: '睇代码仓库入面嘅完整行为守则',
    product: '产品',
    footer: {
        iconCredits: '图示来源',
        license: 'GPL v3 授权',
        features: '功能',
        resources: '资源',
        community: '社群',
        legal: '法律',
        contribute: '参与贡献',
        reportIssue: '报告问题'
    }
} satisfies typeof enUS;
