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
        available: 'Tersedia dalam ruang kerja desktop',
        features: [
            {
                title: 'Reka bentuk titik akhir',
                body: 'Takrifkan kaedah, laluan, parameter dan contoh respons semasa membina koleksi API.'
            },
            {
                title: 'Nyahpepijat permintaan HTTP',
                body: 'Tukar persekitaran, konfigurasikan pengesahan dan periksa pengepala serta isi respons di sisi permintaan.'
            },
            {
                title: 'Semak respons dan jalankan ujian beban',
                body: 'Semak kod status dan kandungan respons, kemudian jalankan ujian beban asas dengan bilangan permintaan serentak yang boleh dilaraskan.'
            },
            {
                title: 'Jana dokumentasi API',
                body: 'Eksport keterangan titik akhir dan contoh respons sebagai dokumentasi HTML kendiri.'
            }
        ],
        roadmap: 'Dalam pelan pembangunan',
        planned: [
            {
                title: 'Suit ujian automatik',
                body: 'Gabungkan semakan permintaan dalam suit ujian yang boleh diulang untuk mengesahkan tingkah laku API merentas persekitaran.'
            },
            {
                title: 'API olok-olok',
                body: 'Sajikan contoh respons daripada takrifan titik akhir supaya pembangunan bahagian hadapan dan bahagian belakang boleh berjalan serentak.'
            },
            {
                title: 'Tangkap trafik dan jana titik akhir',
                body: 'Periksa trafik HTTP yang ditangkap dan tukarkan permintaan terpilih kepada titik akhir yang boleh disunting dalam koleksi.'
            },
            {
                title: 'Sambungkan alat AI melalui MCP',
                body: 'Benarkan klien AI yang diberi kuasa mencari dan memanggil alat API melalui Model Context Protocol (MCP) dalam skop kebenaran yang anda tetapkan.'
            }
        ],
        storageHeading: 'Pilih tempat menyimpan projek',
        storage: [
            {
                title: 'Storan setempat',
                body: 'Jalankan aliran kerja teras desktop pada peranti anda tanpa akaun atau telemetri desktop. Format projek yang dirancang menggunakan fail setempat yang boleh disimpan dalam folder yang disegerakkan oleh iCloud Drive atau OneDrive.'
            },
            {
                title: 'Awan terhos · Dirancang',
                body: 'Dayakan penyegerakan projek berasaskan pelayan dan kerjasama pasukan jika diperlukan. Data projek hanya dimuat naik dengan kebenaran anda.'
            },
            {
                title: 'Pelayan hos kendiri · Dirancang',
                body: 'Jalankan pelayan kerjasama pada infrastruktur sendiri dan urus akses serta sandaran anda.'
            }
        ],
        openHeading: 'Sumber terbuka di bawah GNU GPL v3',
        openBody:
            'Kod sumber Neowo tersedia kepada umum. Anda boleh membaca, mengubah suai dan mengedarkannya semula di bawah GNU GPL v3.',
        source: 'Lihat kod sumber'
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
