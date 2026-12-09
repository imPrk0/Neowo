import enUS from './en-us';

export default {
    ...enUS,
    footer: { ...enUS.footer, license: 'GNU GPL v3' }
} satisfies typeof enUS;
