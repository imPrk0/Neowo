import enUS from './en-us';

export default {
    ...enUS,
    footer: { ...enUS.footer, license: 'MIT Licence' }
} satisfies typeof enUS;
