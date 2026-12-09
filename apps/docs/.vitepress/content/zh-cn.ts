import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '本地优先的 API 工程工作区',

    nav: {
        home: '首页',
        docs: '文档',
        extensions: '扩展',
        about: '关于',
        privacy: '隐私',
        conduct: '行为准则',
        download: '下载'
    },
    docs: {
        group: '快速开始',
        overview: '概览',
        example: '本地请求示例',
        menu: '菜单',
        outline: '本页内容',
        top: '返回顶部',
        prev: '上一页',
        next: '下一页',
        languages: '切换语言',
        closeLanguages: '关闭语言选择',
        skip: '跳至内容'
    },
    cookies: {
        settings: 'Cookie 设置',
        title: '分析 Cookie',
        description: '经你同意后，我们使用 Google Analytics 了解官网和文档的访问情况。',
        reject: '拒绝分析',
        accept: '允许分析',
        close: '关闭'
    },
    appearance: {
        label: '外观',
        auto: '跟随系统',
        light: '浅色模式',
        dark: '深色模式'
    },
    home: {
        title: '本地优先的',
        accent: 'API 工作区。',
        intro: '在同一个工作区设计、调试和测试 API，用集合管理请求，并从接口定义生成可分享的文档。',
        readDocs: '阅读文档',
        preview: '本地请求预览',
        workspace: '工作区',
        example: '本地示例',
        success: '成功请求',
        failure: '失败请求',
        request: '请求',
        response: '响应',
        send: '发送',
        headers: '请求头',
        heading: '在同一个工作区开发 API',
        available: '桌面工作区已提供',
        features: [
            { title: '接口设计', body: '定义接口的方法、路径、参数和响应示例，并统一纳入 API 集合。' },
            { title: 'HTTP 请求调试', body: '切换环境、配置认证，在请求旁查看响应头和响应正文。' },
            { title: '响应断言与基础压测', body: '检查状态码和响应内容，按指定并发数运行基础负载测试。' },
            { title: '自动生成接口文档', body: '从接口定义、描述和响应示例生成独立的 HTML 文档，便于分享。' }
        ],
        roadmap: '功能路线图',
        planned: [
            { title: '自动化测试', body: '将接口检查组合成可重复运行的测试套件，在不同环境中验证 API 行为。' },
            { title: 'Mock 服务', body: '根据接口定义返回示例响应，让前后端在接口实现完成前并行开发。' },
            { title: '抓包并自动生成接口', body: '检查捕获的 HTTP 流量，将选中的请求自动转换为集合中可编辑的接口。' },
            {
                title: '通过 MCP 连接 AI 工具',
                body: '通过模型上下文协议（MCP）向 AI 客户端提供 API 工具，调用受你授予的权限约束。'
            }
        ],
        storageHeading: '选择项目数据的存放方式',
        storage: [
            {
                title: '本机存储',
                body: '核心桌面流程可在本机使用，无需账号，桌面应用不收集遥测。项目文件规划支持放在本地目录，也可以交由 iCloud Drive 或 OneDrive 同步。'
            },
            { title: '云端服务器 · 规划中', body: '按需启用云端项目同步和团队协作。项目数据仅在你授权后上传。' },
            { title: '自部署服务器 · 规划中', body: '在自己的基础设施上部署协作服务，自主管理访问权限和备份。' }
        ],
        openHeading: '完全开源，采用 GPL v3 许可证',
        openBody: 'Neowo 的源代码公开，允许按照 GPL v3 许可证查看、修改和再分发。',
        source: '查看源代码'
    },
    download: {
        title: '下载 Neowo',
        intro: '选择操作系统，查找与你的处理器架构匹配的软件包。',
        platform: '操作系统',
        sourceTitle: '从源代码运行 Neowo',
        sourceBody: '按照本地请求指南启动桌面应用，并通过模拟服务器试用。',
        sourceLink: '打开本地设置指南'
    },
    extensions: {
        browser: '浏览器扩展',
        ide: 'IDE 扩展',
        unavailable: '尚未发布'
    },
    sourcePolicy: '阅读仓库中的完整行为准则',
    product: '产品',
    footer: {
        iconCredits: '图标许可',
        license: 'GPL v3 许可证',
        features: '功能',
        resources: '资源',
        community: '社区',
        legal: '法律',
        contribute: '参与贡献',
        reportIssue: '反馈问题'
    }
} satisfies typeof enUS;
