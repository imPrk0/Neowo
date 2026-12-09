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
        intro: '发送 HTTP 请求、检查响应，把 API 开发工作留在自己的电脑上。',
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
        heading: '掌握自己的 API 开发流程。',
        features: [
            { title: '本地优先', body: '核心工作流程支持离线使用，无需账号。' },
            { title: '重视隐私', body: '没有遥测。项目数据仅在你授权后离开设备。' },
            { title: '开放源代码', body: '桌面版核心免费，采用 MIT 许可证。' }
        ]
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
        license: 'MIT 许可证',
        features: '功能',
        resources: '资源',
        community: '社区',
        legal: '法律',
        contribute: '参与贡献',
        reportIssue: '反馈问题'
    }
} satisfies typeof enUS;
