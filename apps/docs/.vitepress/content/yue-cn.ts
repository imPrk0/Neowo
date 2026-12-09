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
        features: [
            { title: '本机优先', body: '核心工作流程离线都用到，唔使开账号。' },
            { title: '重视隐私', body: '冇遥测。专案资料只会喺你授权之后先传出设备。' },
            { title: '开放源码', body: '桌面版核心免费，采用 GPL v3 授权。' }
        ]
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
