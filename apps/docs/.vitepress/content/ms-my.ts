import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: 'Ruang kerja kejuruteraan API yang mengutamakan penggunaan setempat',

    nav: {
        home: 'Laman utama',
        docs: 'Dokumentasi',
        extensions: 'Sambungan',
        about: 'Perihal',
        privacy: 'Privasi',
        conduct: 'Tatakelakuan',
        download: 'Muat turun'
    },
    docs: {
        group: 'Permulaan',
        overview: 'Gambaran keseluruhan',
        example: 'Contoh permintaan setempat',
        menu: 'Menu',
        outline: 'Pada halaman ini',
        top: 'Kembali ke atas',
        prev: 'Halaman sebelumnya',
        next: 'Halaman seterusnya',
        languages: 'Tukar bahasa',
        closeLanguages: 'Tutup pemilih bahasa',
        skip: 'Langkau ke kandungan'
    },
    cookies: {
        settings: 'Tetapan kuki',
        title: 'Kuki analitik',
        description:
            'Dengan kebenaran anda, kami menggunakan Google Analytics untuk memahami cara orang menggunakan laman web ini dan dokumentasinya.',
        reject: 'Tolak analitik',
        accept: 'Benarkan analitik',
        close: 'Tutup'
    },
    appearance: {
        label: 'Penampilan',
        auto: 'Ikut tetapan sistem',
        light: 'Mod cerah',
        dark: 'Mod gelap'
    },
    home: {
        title: 'Ruang kerja API',
        accent: 'pada peranti anda.',
        intro: 'Hantar permintaan HTTP, periksa respons dan simpan kerja API pada komputer anda sendiri.',
        readDocs: 'Baca dokumentasi',
        preview: 'Pratonton permintaan setempat',
        workspace: 'Ruang kerja',
        example: 'Contoh setempat',
        success: 'Permintaan berjaya',
        failure: 'Permintaan gagal',
        request: 'Permintaan',
        response: 'Respons',
        send: 'Hantar',
        headers: 'Pengepala',
        heading: 'Bangunkan API mengikut cara anda.',
        features: [
            {
                title: 'Utamakan penggunaan setempat',
                body: 'Aliran kerja teras boleh dijalankan di luar talian tanpa akaun.'
            },
            {
                title: 'Direka untuk privasi',
                body: 'Tiada telemetri. Data projek hanya dihantar keluar daripada peranti dengan kebenaran anda.'
            },
            {
                title: 'Sumber terbuka',
                body: 'Teras aplikasi desktop adalah percuma dan tersedia di bawah lesen GPL v3.'
            }
        ]
    },
    download: {
        title: 'Muat turun Neowo',
        intro: 'Pilih sistem pengendalian dan cari pakej yang sepadan dengan pemproses anda.',
        platform: 'Sistem pengendalian',
        sourceTitle: 'Jalankan Neowo daripada kod sumber',
        sourceBody:
            'Ikuti panduan permintaan setempat untuk menjalankan aplikasi desktop dan mencubanya dengan pelayan olok-olok.',
        sourceLink: 'Buka panduan persediaan setempat'
    },
    extensions: {
        browser: 'Sambungan pelayar',
        ide: 'Sambungan IDE',
        unavailable: 'Belum tersedia'
    },
    sourcePolicy: 'Baca Tatakelakuan dalam repositori',
    product: 'Produk',
    footer: {
        iconCredits: 'Kredit ikon',
        license: 'Lesen GPL v3',
        features: 'Ciri',
        resources: 'Sumber',
        community: 'Komuniti',
        legal: 'Perundangan',
        contribute: 'Menyumbang',
        reportIssue: 'Laporkan isu'
    }
} satisfies typeof enUS;
