export default {
    paths: [
        'index',
        'about',
        'code-of-conduct',
        'docs/index',
        'docs/local-request',
        'download',
        'extensions',
        'privacy'
    ].map((page) => ({ params: { page } }))
};
