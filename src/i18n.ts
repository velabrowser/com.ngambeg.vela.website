import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

const STORAGE_KEY = 'vela-lang'

export type Lang = 'en' | 'id'

export const SITE_URL = 'https://vela.ngambeg.com'
export const APP_NAME = 'Vela Browser'
export const PACKAGE_NAME = 'com.ngambeg.vela'
export const DEVELOPER_NAME = 'Ngambeg Cyber Media'
export const SUPPORT_EMAIL = 'support@ngambeg.com'
export const DEVELOPER_URL = 'https://www.ngambeg.com'
export const PLAY_DEVELOPER_URL =
  'https://play.google.com/store/apps/dev?id=4920238601421127194'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.ngambeg.vela'
export const LAST_UPDATED = 'October 3, 2026'

const messages: Record<Lang, Record<string, string>> = {
  en: {
    'seo.home.title': 'Vela Uncensored Web Browser - Privacy-first Android Browser',
    'seo.home.desc':
      'Vela Browser is a privacy-first Android browser with built-in uBlock Origin, encrypted DNS, an in-browser proxy, downloads, and consent-gated torrents.',
    'seo.privacy.title': 'Privacy Policy - Vela Browser',
    'seo.privacy.desc':
      'How Vela Browser handles information. Browsing data stays on your device. No accounts, no advertising SDKs, and no third-party analytics.',
    'seo.terms.title': 'Terms of Service - Vela Browser',
    'seo.terms.desc':
      'The terms that govern your use of Vela Browser, a privacy-first Android browser published by Ngambeg Cyber Media.',

    'nav.home': 'Home',
    'nav.privacy': 'Privacy Policy',
    'nav.terms': 'Terms of Service',
    'nav.getApp': 'Get the app',

    'brand.name': 'Vela Browser',
    'brand.tagline': 'Privacy-first Android browser',
    'brand.footerTagline': 'A privacy-first browser by Ngambeg Cyber Media',

    'gp.getItOn': 'Get it on',
    'gp.googlePlay': 'Google Play',

    'home.hero.eyebrow': 'Vela Browser · Android',
    'home.hero.title': 'A browser that keeps your browsing on your device',
    'home.hero.title.a': 'A browser that keeps your browsing',
    'home.hero.title.b': 'on your device.',
    'home.hero.body':
      'A modern web engine, uBlock Origin, encrypted DNS, and a per-tab proxy ship inside the app. There is no account, no ad profile, and no analytics.',
    'home.hero.ctaSecondary': 'See what is inside',

    'home.features.eyebrow': 'What is inside',
    'home.features.title': 'Protection and tools, included',
    'home.features.body': 'These are part of the install, not separate add-ons.',
    'home.feature.engine.title': 'Modern web engine',
    'home.feature.engine.body':
      'Pages render to current web standards with hardware-accelerated scrolling.',
    'home.feature.blocking.title': 'uBlock Origin built in',
    'home.feature.blocking.body':
      'The official uBlock Origin extension ships with the app and is active on first launch. Filter lists update in the background, and a single tap trusts a site that breaks.',
    'home.feature.dns.title': 'Encrypted DNS',
    'home.feature.dns.body':
      'DNS lookups go out over DNS-over-HTTPS. Choose Cloudflare, Google, AdGuard, Quad9, or enter your own DoH endpoint.',
    'home.feature.proxy.title': 'In-browser proxy',
    'home.feature.proxy.body':
      'Send a tab through an HTTP, HTTPS, SOCKS4, or SOCKS5 proxy you configure. It runs inside the browser and leaves your device-wide network settings alone.',
    'home.feature.private.title': 'Private tabs',
    'home.feature.private.body':
      'Each private tab gets its own session. Close it and its cookies, history, and site data are gone. HTTPS-only mode is one switch.',
    'home.feature.torrents.title': 'Downloads and torrents',
    'home.feature.torrents.body':
      'A chunked download manager writes to your Downloads folder. A libtorrent4j client handles magnet links and .torrent files you add yourself, behind a first-run consent screen.',
    'home.feature.quickaccess.title': 'Quick-access home',
    'home.feature.quickaccess.body':
      'The home screen groups common sites into categories such as AI, news, shopping, finance, and learning. Your top sites stay pinned in the order you set.',
    'home.feature.addons.title': 'Add-ons store',
    'home.feature.addons.body':
      'Browse a public catalog of add-ons or install a trusted .xpi file yourself. Every install shows the permissions it requests before anything runs.',
    'home.feature.translate.title': 'Page translation',
    'home.feature.translate.body':
      'Translate pages with on-device language models that download only when you ask. Choose always translate, offer, or never per language and per site.',
    'home.feature.autofill.title': 'Autofill',
    'home.feature.autofill.body':
      'Save logins, addresses, and payment methods and fill forms on websites. Everything stays in the app private storage on your device.',

    'home.network.eyebrow': 'Network privacy',
    'home.tablet.title': 'The same calm, on a tablet',
    'home.tablet.body':
      'Home and Hub reflow to the wider screen. The same blocks, more room around them.',
    'home.network.title': 'What leaves your device, and what does not',
    'home.network.body':
      'Two features shape how Vela talks to the network. Both are optional and under your control.',
    'home.network.dns.title': 'Secure DNS',
    'home.network.dns.body':
      'When a resolver is selected, domain lookups are sent to that resolver over HTTPS. Your network provider sees an encrypted connection instead of each domain name. Vela does not log the sites you visit.',
    'home.network.proxy.title': 'Browser proxy',
    'home.network.proxy.body':
      'A proxy routes requests from the browser. It never changes your device-wide network settings and never disconnects another VPN app. The proxy server you choose sees your traffic under its own policy.',
    'home.network.note':
      'No privacy tool makes you anonymous. Vela removes the tracking it can and tells you where the limits are.',

    'home.transfers.eyebrow': 'Downloads and torrents',
    'home.transfers.title': 'Files you ask for, saved where you expect',
    'home.transfers.downloads.title': 'Download manager',
    'home.transfers.downloads.body':
      'Downloads save to the Android Downloads folder through scoped storage. Progress updates live, and you can pause or cancel a transfer while it runs.',
    'home.transfers.torrents.title': 'BitTorrent client',
    'home.transfers.torrents.body':
      'Transfers start only after you add a magnet link or .torrent file and accept the disclaimer. Vela ships no search, no index, and no tracker catalog. Transfers pause when the six-hour background quota runs out on Android 15 and later.',

    'home.extras.title': 'Also included',
    'home.extra.reader': 'Reader mode',
    'home.extra.private': 'Private tabs',
    'home.extra.pip': 'Picture-in-picture',
    'home.extra.audio': 'Background audio',
    'home.extra.qr': 'QR scanner',
    'home.extra.bookmarks': 'Bookmarks and history',
    'home.extra.backup': 'Backup and restore',
    'home.extra.trusted': 'Trusted sites',
    'home.extra.find': 'Find in page',
    'home.extra.sitecontrols': 'Site controls',
    'home.extra.media': 'Media and playback',
    'home.extra.languages': '11 languages',

    'home.shots.title': 'Screenshots',
    'home.shots.sub': 'Six screens, light theme.',

    'nav.features': 'Features',
    'nav.download': 'Download',

    'nav.apps': 'Apps',
    'nav.games': 'Games',
    'catalog.published': 'On Google Play',
    'catalog.unpublished': 'Not yet on Play',
    'apps.wetonku.name': 'WetonKu',
    'apps.wetonku.body': 'Javanese weton, primbon, and calendar, offline.',
    'apps.pejuangcpns.name': 'Pejuang CPNS',
    'apps.pejuangcpns.body': 'SKD practice for TWK, TIU, and TKP, with explanations.',
    'apps.compound.name': 'Compound Interest Calculator',
    'apps.compound.body': 'Compound and simple interest, goals, and saved simulations.',

    'home.facts.1': 'No account',
    'home.facts.2': 'No ad SDK',
    'home.facts.3': 'No analytics',
    'home.facts.4': 'Android 8.0+',

    'home.rows.title': 'Everything, inside the app',
    'home.rows.sub': 'Six screens, all of it included.',
    'home.slide.hub.title': 'Bookmarks, downloads, torrents',
    'home.slide.hub.body': 'Every Vela tool in one hub.',
    'home.slide.privacy.title': 'Private from the first launch',
    'home.slide.privacy.body': 'HTTPS-only, clear-on-exit, and site permissions.',
    'home.slide.settings.title': 'Themes, languages, search engines',
    'home.slide.settings.body': 'Eleven interface languages, light or dark.',
    'home.row.blocking.title': 'Ads and trackers never load',
    'home.row.blocking.body':
      'uBlock Origin ships inside the app and is active on first launch. Filter lists update on their own.',
    'home.row.dns.title': 'Encrypted DNS',
    'home.row.dns.body':
      'Domain lookups go out over DNS-over-HTTPS to Cloudflare, Google, AdGuard, Quad9, or your own endpoint.',
    'home.row.private.title': 'Private tabs',
    'home.row.private.body':
      'Each private tab gets its own session. Close it and its cookies and history are gone. HTTPS-only is one toggle.',

    'home.more.title': 'Everything else it does',
    'home.more.sub': 'All of it included, all of it local.',
    'home.more.quickaccess.title': 'Quick-access home',
    'home.more.quickaccess.body': 'Top sites and AI, news, shopping, finance, learning categories.',
    'home.more.reader.title': 'Reader mode',
    'home.more.reader.body': 'Clean text, adjustable size, day and night themes.',
    'home.more.translate.title': 'Page translation',
    'home.more.translate.body': 'On-device models, per language and per site.',
    'home.more.autofill.title': 'Autofill',
    'home.more.autofill.body': 'Logins, addresses, and payment methods stay on the device.',
    'home.more.downloads.title': 'Download manager',
    'home.more.downloads.body': 'Chunked, live progress, pause and cancel.',
    'home.more.torrents.title': 'Torrents',
    'home.more.torrents.body': 'Magnet and .torrent, behind a consent screen.',
    'home.more.addons.title': 'Add-ons',
    'home.more.addons.body': 'Public catalog or your own trusted .xpi.',
    'home.more.qr.title': 'QR scanner',
    'home.more.qr.body': 'Point the camera, the link opens.',
    'home.more.theme.title': 'Themes and languages',
    'home.more.theme.body': 'Light and dark, eleven interface languages.',
    'home.more.media.title': 'Media center',
    'home.more.media.body': 'Picture-in-picture and background audio.',
    'home.more.misc.title': 'And the rest',
    'home.more.misc.body':
      'History, bookmarks, find in page, site controls, backup and restore, search engines.',

    'home.compare.title': 'Vela, next to the browser you use now',
    'home.compare.us': 'Vela',
    'home.compare.them': 'Default browsers',
    'home.compare.r1.us': 'Ads blocked before they load',
    'home.compare.r1.them': 'Ads rendered, some blocked by extensions',
    'home.compare.r2.us': 'DNS encrypted by default once enabled',
    'home.compare.r2.them': 'Plain-text DNS to your provider',
    'home.compare.r3.us': 'No account, no profile',
    'home.compare.r3.them': 'Signed in, synced, profiled',
    'home.compare.r4.us': 'No analytics, no ad SDK',
    'home.compare.r4.them': 'Varies, rarely disclosed',

    'home.steps.title': 'Switching takes a minute',
    'home.steps.1.title': 'Install from Google Play',
    'home.steps.1.body': 'Free, about 20 MB, Android 8.0 or later.',
    'home.steps.2.title': 'Bring your bookmarks',
    'home.steps.2.body': 'Import bookmarks from your old browser, or export from Vela anytime.',
    'home.steps.3.title': 'Check the defaults',
    'home.steps.3.body': 'Blocking and private tabs are already on. Secure DNS asks once, then stays.',

    'home.faq.title': 'Questions people ask',
    'home.faq.1.q': 'Is Vela free?',
    'home.faq.1.a': 'Yes. No purchase, no subscription, no ads inside the app.',
    'home.faq.2.q': 'Does Vela record the sites I visit?',
    'home.faq.2.a':
      'No. History, tabs, and downloads stay in app-private storage on your device. We receive none of it.',
    'home.faq.3.q': 'Why do torrents need a consent screen?',
    'home.faq.3.a':
      'Torrent transfers use bandwidth and have legal weight. Vela starts none on its own and ships no search or index. You add the link, you accept the disclaimer, then it runs.',
    'home.faq.4.q': 'What does the in-browser proxy do?',
    'home.faq.4.a':
      'It routes browser traffic through an HTTP, HTTPS, SOCKS4, or SOCKS5 proxy you configure. It never touches device-wide network settings and never disconnects a VPN app.',
    'home.faq.5.q': 'How do I contact support?',
    'home.faq.5.a':
      'Email support@ngambeg.com or use our Google Play developer page. That is also where you can request deletion of information you sent us by email.',

    'home.cta.title': 'Free on Android',
    'home.cta.body':
      'Vela runs on Android 8.0 and later. Content blocking, encrypted DNS, and private tabs work from the first launch.',

    'footer.home': 'Home',
    'footer.contact': 'Contact',
    'footer.play': 'Google Play',
    'footer.website': 'ngambeg.com',
    'footer.rights': 'All rights reserved.',
    'footer.moreFrom': 'More from Ngambeg',

    'legal.eyebrow': 'Legal',
    'legal.back': 'Back to home',
    'legal.updated': 'Last updated',
    'legal.application': 'Application',
    'legal.package': 'Package',
    'legal.developer': 'Developer',
    'legal.contact': 'Contact',
    'legal.playPage': 'Google Play developer page',

    'privacy.title': 'Privacy Policy',
    'privacy.summary':
      'Vela Browser is a privacy-first web browser. Bookmarks, history, tabs, downloads, and settings stay on your device. There is no account system, no advertising SDK, and no third-party analytics.',
    'privacy.s1Title': 'Introduction & Scope',
    'privacy.s1Body':
      'This Privacy Policy explains how Ngambeg Cyber Media ("we", "us") handles information when you use Vela Browser (package com.ngambeg.vela) and the website at https://vela.ngambeg.com. It also describes the network features in the app and how third-party services are, or are not, involved.',
    'privacy.s2Title': 'Information We Collect / Do Not Collect',
    'privacy.s2Body':
      'Vela Browser does not require an account. We do not collect your name, email address, or precise location. The only information we receive is what you choose to send us, for example when you email support@ngambeg.com.',
    'privacy.s3Title': 'Data Stored on Your Device',
    'privacy.s3Body':
      'The data you create while browsing is stored locally in the app private storage. This includes bookmarks, browsing history, open tabs, downloads, torrent records, saved filter lists, DNS and proxy profiles, and app settings. We do not receive this data and cannot read it. Removing the app removes it.',
    'privacy.s4Title': 'Device Permissions',
    'privacy.s4Body':
      'Vela asks for a permission only when a feature needs it, and you can deny any request. The app requests:',
    'privacy.s4Item1': 'Internet and network state, to load pages and detect connectivity.',
    'privacy.s4Item2': 'Camera, to scan QR codes into the address bar.',
    'privacy.s4Item3': 'Microphone, only when a website asks to record audio, gated per site.',
    'privacy.s4Item4': 'Location, only when a website asks for it, gated per site.',
    'privacy.s4Item5': 'Notifications, for download and torrent progress.',
    'privacy.s4Item6':
      'Storage, to save downloads and to export or import backups on Android 12 and below.',
    'privacy.s4Item7':
      'Foreground service (data sync), to keep an active torrent transfer running with a visible notification.',
    'privacy.s5Title': 'Advertising & Third-Party Services',
    'privacy.s5Body':
      'Vela Browser contains no advertising SDKs and no third-party analytics. The app bundles the official uBlock Origin extension with public filter lists. These components are governed by their respective providers policies. We do not sell or share your data.',
    'privacy.s6Title': 'Browsing & Network Features',
    'privacy.s6Body':
      'Vela includes optional network features that you control. Secure DNS sends DNS-over-HTTPS queries to the resolver you pick, such as Cloudflare, Google, AdGuard, Quad9, or a custom provider. The in-browser proxy routes traffic through a server you configure. Content blocking matches requests against filter lists downloaded from their public sources and cached on your device. Torrent transfers start only after you add a link or file and accept the disclaimer. We do not log, store, or inspect the sites you visit through these features. A resolver or proxy server you choose processes your traffic under its own terms and privacy policy.',
    'privacy.s7Title': "Children's Privacy",
    'privacy.s7Body':
      'Vela Browser is not directed at children under 13, and we do not knowingly collect personal information from children. Because browsing data stays on your device, parents and guardians keep control of what is stored locally.',
    'privacy.s8Title': 'Security of Your Data',
    'privacy.s8Body':
      'Your browsing data leaves your device only if you export a backup yourself. Security depends on the physical security and access controls of your device. No method of storage or transmission is completely secure, and you use the app at your own risk.',
    'privacy.s9Title': 'Retention, Your Choices & Data Deletion',
    'privacy.s9Body':
      'Data stored on your device stays until you delete it in the app or uninstall Vela. To request deletion of information you sent us by email, contact support@ngambeg.com. You can also clear history, cookies, cache, and site data from within the browser at any time.',
    'privacy.s10Title': 'Changes to This Privacy Policy',
    'privacy.s10Body':
      'We may update this policy from time to time. Changes appear on this page (https://vela.ngambeg.com/en/p/privacy-policy) with a new "Last updated" date.',
    'privacy.s11Title': 'Contact',
    'privacy.s11Body':
      'Questions about this policy? Email support@ngambeg.com or use our Google Play developer page.',

    'terms.title': 'Terms of Service',
    'terms.intro':
      'These terms govern your use of Vela Browser, an Android browser published by Ngambeg Cyber Media.',
    'terms.s1Title': 'Acceptance of Terms',
    'terms.s1Body':
      'By downloading, installing, or using Vela Browser (package com.ngambeg.vela), published by Ngambeg Cyber Media, you agree to these Terms of Service. If you do not agree, do not use the app.',
    'terms.s2Title': 'Nature of the Application',
    'terms.s2Body':
      'Vela Browser is a general-purpose web browser. It provides content blocking through uBlock Origin, encrypted DNS, an optional in-browser proxy, a download manager, and a consent-gated BitTorrent client. These features are tools. We do not guarantee that every website loads correctly, that blocking is complete, or that a network feature works on every network.',
    'terms.s3Title': 'License & Restrictions',
    'terms.s3Body':
      'We grant you a personal, non-commercial, non-exclusive, non-transferable license to use Vela Browser. You may not reverse engineer, decompile, modify, redistribute, or resell the app except as permitted by law. The app bundles third-party components under their own licenses, including uBlock Origin.',
    'terms.s4Title': 'Acceptable Use',
    'terms.s4Body':
      'You agree to use Vela Browser lawfully and to follow the laws that apply to you. You are responsible for the sites you visit, the files you download or share, and the proxy or DNS endpoints you configure. Do not use the app to infringe copyright, distribute malware, or interfere with services it connects to. Vela hosts no torrent content, offers no search or index, and starts no transfer on its own.',
    'terms.s5Title': 'Third-Party Services & Advertising',
    'terms.s5Body':
      'Vela Browser shows no advertising and uses no third-party analytics. It does connect to services you choose, such as DNS resolvers, filter list providers, and any proxy server you configure. Those services are governed by their own terms and privacy policies. We are not responsible for third-party content, availability, or practices.',
    'terms.s6Title': 'Browsing & Network Features',
    'terms.s6Body':
      'Network features are provided as they are and may be blocked, throttled, or unavailable on some networks. No privacy tool can promise complete anonymity. You are responsible for understanding the trust model of any resolver or proxy endpoint you choose, and for complying with the rules of the networks you use.',
    'terms.s7Title': 'Disclaimer of Warranties',
    'terms.s7Body':
      'Vela Browser is provided "as is" and "as available", without warranties of any kind, express or implied, including fitness for a particular purpose and non-infringement.',
    'terms.s8Title': 'Limitation of Liability',
    'terms.s8Body':
      'To the maximum extent permitted by law, Ngambeg Cyber Media is not liable for indirect, incidental, special, or consequential damages arising from your use of or inability to use the app, including data loss, device issues, or legal consequences of your activity.',
    'terms.s9Title': 'Termination & Updates',
    'terms.s9Body':
      'We may update, suspend, or discontinue the app or these terms at any time. Continued use after a change means you accept the updated terms.',
    'terms.s10Title': 'Contact',
    'terms.s10Body':
      'Questions about these terms? Email support@ngambeg.com or use our Google Play developer page.',
  },

  id: {
    'seo.home.title': 'Vela Uncensored Web Browser - Browser Android yang Mengutamakan Privasi',
    'seo.home.desc':
      'Vela Browser adalah browser Android yang mengutamakan privasi dengan uBlock Origin bawaan, DNS terenkripsi, proxy dalam browser, unduhan, dan torrent dengan persetujuan.',
    'seo.privacy.title': 'Kebijakan Privasi - Vela Browser',
    'seo.privacy.desc':
      'Bagaimana Vela Browser menangani informasi. Data penjelajahan tetap di perangkatmu. Tanpa akun, tanpa SDK iklan, dan tanpa analitik pihak ketiga.',
    'seo.terms.title': 'Syarat & Ketentuan - Vela Browser',
    'seo.terms.desc':
      'Syarat yang mengatur penggunaan Vela Browser, browser Android yang mengutamakan privasi dari Ngambeg Cyber Media.',

    'nav.home': 'Beranda',
    'nav.privacy': 'Kebijakan Privasi',
    'nav.terms': 'Syarat & Ketentuan',
    'nav.getApp': 'Dapatkan aplikasi',

    'brand.name': 'Vela Browser',
    'brand.tagline': 'Browser Android yang mengutamakan privasi',
    'brand.footerTagline': 'Browser yang mengutamakan privasi dari Ngambeg Cyber Media',

    'gp.getItOn': 'Dapatkan di',
    'gp.googlePlay': 'Google Play',

    'home.hero.eyebrow': 'Vela Browser · Android',
    'home.hero.title': 'Browser yang menyimpan aktivitas penjelajahanmu di perangkat',
    'home.hero.title.a': 'Browser yang menyimpan aktivitas penjelajahanmu',
    'home.hero.title.b': 'di perangkat.',
    'home.hero.body':
      'Mesin web modern, uBlock Origin, DNS terenkripsi, dan proxy per tab sudah ada di dalam aplikasi. Tidak ada akun, tidak ada profil iklan, dan tidak ada analitik.',
    'home.hero.ctaSecondary': 'Lihat isinya',

    'home.features.eyebrow': 'Isi aplikasi',
    'home.features.title': 'Perlindungan dan alat, sudah termasuk',
    'home.features.body': 'Fitur-fitur ini sudah ada di dalam aplikasi.',
    'home.feature.engine.title': 'Mesin web modern',
    'home.feature.engine.body':
      'Halaman mengikuti standar web terkini dengan pengguliran berakselerasi perangkat keras.',
    'home.feature.blocking.title': 'uBlock Origin bawaan',
    'home.feature.blocking.body':
      'Ekstensi resmi uBlock Origin sudah ada di aplikasi dan aktif sejak pertama dibuka. Daftar filter diperbarui di latar belakang, dan satu ketukan mempercayai situs yang rusak.',
    'home.feature.dns.title': 'DNS terenkripsi',
    'home.feature.dns.body':
      'Permintaan DNS dikirim melalui DNS-over-HTTPS. Pilih Cloudflare, Google, AdGuard, Quad9, atau masukkan endpoint DoH milikmu sendiri.',
    'home.feature.proxy.title': 'Proxy dalam browser',
    'home.feature.proxy.body':
      'Arahkan tab melalui proxy HTTP, HTTPS, SOCKS4, atau SOCKS5 yang kamu atur. Proxy berjalan di dalam browser dan tidak mengubah pengaturan jaringan perangkatmu.',
    'home.feature.private.title': 'Tab privat',
    'home.feature.private.body':
      'Setiap tab privat punya sesi sendiri. Tutup tabnya, cookie, riwayat, dan data situsnya ikut hilang. Mode hanya-HTTPS tinggal satu tombol.',
    'home.feature.torrents.title': 'Unduhan dan torrent',
    'home.feature.torrents.body':
      'Pengelola unduhan terpotong menyimpan file ke folder Unduhan. Klien libtorrent4j menangani magnet link dan file .torrent yang kamu tambahkan sendiri, di balik layar persetujuan saat pertama dipakai.',
    'home.feature.quickaccess.title': 'Beranda akses cepat',
    'home.feature.quickaccess.body':
      'Beranda mengelompokkan situs umum ke dalam kategori seperti AI, berita, belanja, keuangan, dan pembelajaran. Situs utama tetap tersemat sesuai urutanmu.',
    'home.feature.addons.title': 'Toko add-on',
    'home.feature.addons.body':
      'Jelajahi katalog add-on publik atau pasang sendiri file .xpi yang kamu percaya. Setiap pemasangan menampilkan izin yang diminta sebelum berjalan.',
    'home.feature.translate.title': 'Terjemahan halaman',
    'home.feature.translate.body':
      'Terjemahkan halaman dengan model bahasa di perangkat yang diunduh hanya saat kamu minta. Pilih selalu terjemahkan, tawarkan, atau jangan pernah per bahasa dan per situs.',
    'home.feature.autofill.title': 'Isi otomatis',
    'home.feature.autofill.body':
      'Simpan login, alamat, dan metode pembayaran lalu isi formulir di situs web. Semuanya tetap di penyimpanan privat aplikasi di perangkatmu.',

    'home.network.eyebrow': 'Privasi jaringan',
    'home.tablet.title': 'Nuansa yang sama, di tablet',
    'home.tablet.body':
      'Home dan Hub menyesuaikan layar lebar. Blok yang sama, dengan ruang yang lebih lega.',
    'home.network.title': 'Apa yang keluar dari perangkatmu, dan apa yang tidak',
    'home.network.body':
      'Dua fitur menentukan cara Vela berkomunikasi dengan jaringan. Keduanya opsional dan bisa kamu atur.',
    'home.network.dns.title': 'DNS aman',
    'home.network.dns.body':
      'Saat resolver dipilih, pencarian domain dikirim ke resolver itu melalui HTTPS. Penyedia jaringamu melihat koneksi terenkripsi, bukan setiap nama domain. Vela tidak mencatat situs yang kamu buka.',
    'home.network.proxy.title': 'Proxy browser',
    'home.network.proxy.body':
      'Proxy mengarahkan permintaan dari browser. Fitur ini tidak mengubah pengaturan jaringan perangkat dan tidak memutus aplikasi VPN lain. Server proxy yang kamu pilih melihat lalu lintasmu sesuai kebijakannya sendiri.',
    'home.network.note':
      'Tidak ada alat privasi yang membuatmu anonim. Vela menghapus pelacakan yang bisa dihapus dan memberi tahu batasnya.',

    'home.transfers.eyebrow': 'Unduhan dan torrent',
    'home.transfers.title': 'File yang kamu minta, tersimpan di tempat yang jelas',
    'home.transfers.downloads.title': 'Pengelola unduhan',
    'home.transfers.downloads.body':
      'Unduhan tersimpan ke folder Unduhan Android melalui scoped storage. Progres tampil langsung, dan kamu bisa menjeda atau membatalkan transfer saat berjalan.',
    'home.transfers.torrents.title': 'Klien BitTorrent',
    'home.transfers.torrents.body':
      'Transfer baru dimulai setelah kamu menambahkan magnet link atau file .torrent dan menyetujui penafian. Vela tidak menyediakan pencarian, indeks, atau katalog tracker. Transfer berhenti saat kuota latar belakang enam jam habis di Android 15 dan setelahnya.',

    'home.extras.title': 'Juga termasuk',
    'home.extra.reader': 'Mode baca',
    'home.extra.private': 'Tab privat',
    'home.extra.pip': 'Picture-in-picture',
    'home.extra.audio': 'Audio latar',
    'home.extra.qr': 'Pemindai QR',
    'home.extra.bookmarks': 'Markah dan riwayat',
    'home.extra.backup': 'Cadangkan dan pulihkan',
    'home.extra.trusted': 'Situs tepercaya',
    'home.extra.find': 'Cari di halaman',
    'home.extra.sitecontrols': 'Kontrol situs',
    'home.extra.media': 'Media dan pemutaran',
    'home.extra.languages': '11 bahasa',

    'home.shots.title': 'Tangkapan layar',
    'home.shots.sub': 'Enam layar, tema terang.',

    'nav.features': 'Fitur',
    'nav.download': 'Unduh',

    'nav.apps': 'Aplikasi',
    'nav.games': 'Game',
    'catalog.published': 'Di Google Play',
    'catalog.unpublished': 'Belum di Play',
    'apps.wetonku.name': 'WetonKu',
    'apps.wetonku.body': 'Weton, primbon, dan kalender Jawa, offline.',
    'apps.pejuangcpns.name': 'Pejuang CPNS',
    'apps.pejuangcpns.body': 'Latihan SKD TWK, TIU, dan TKP, dengan pembahasan.',
    'apps.compound.name': 'Compound Interest Calculator',
    'apps.compound.body': 'Bunga majemuk dan sederhana, target, serta simulasi tersimpan.',

    'home.facts.1': 'Tanpa akun',
    'home.facts.2': 'Tanpa SDK iklan',
    'home.facts.3': 'Tanpa analitik',
    'home.facts.4': 'Android 8.0+',

    'home.rows.title': 'Semuanya, di dalam aplikasi',
    'home.rows.sub': 'Enam layar, semuanya termasuk.',
    'home.slide.hub.title': 'Markah, unduhan, torrent',
    'home.slide.hub.body': 'Semua alat Vela di satu hub.',
    'home.slide.privacy.title': 'Privat sejak pertama dibuka',
    'home.slide.privacy.body': 'HTTPS-only, hapus saat keluar, dan izin situs.',
    'home.slide.settings.title': 'Tema, bahasa, mesin pencari',
    'home.slide.settings.body': 'Sebelas bahasa antarmuka, terang atau gelap.',
    'home.row.blocking.title': 'Iklan dan pelacak tidak pernah dimuat',
    'home.row.blocking.body':
      'uBlock Origin sudah ada di aplikasi dan aktif sejak pertama dibuka. Daftar filter memperbarui dirinya sendiri.',
    'home.row.dns.title': 'DNS terenkripsi',
    'home.row.dns.body':
      'Pencarian domain dikirim lewat DNS-over-HTTPS ke Cloudflare, Google, AdGuard, Quad9, atau endpoint milikmu.',
    'home.row.private.title': 'Tab privat',
    'home.row.private.body':
      'Setiap tab privat punya sesi sendiri. Tutup tabnya, cookie dan riwayat ikut hilang. HTTPS-only tinggal satu tombol.',

    'home.more.title': 'Yang lainnya',
    'home.more.sub': 'Semua termasuk, semuanya lokal.',
    'home.more.quickaccess.title': 'Beranda akses cepat',
    'home.more.quickaccess.body': 'Situs teratas plus kategori AI, berita, belanja, keuangan, belajar.',
    'home.more.reader.title': 'Mode baca',
    'home.more.reader.body': 'Teks bersih, ukuran bisa diatur, tema siang dan malam.',
    'home.more.translate.title': 'Terjemahan halaman',
    'home.more.translate.body': 'Model di perangkat, diatur per bahasa dan per situs.',
    'home.more.autofill.title': 'Isi otomatis',
    'home.more.autofill.body': 'Login, alamat, dan kartu pembayaran tetap di perangkat.',
    'home.more.downloads.title': 'Pengelola unduhan',
    'home.more.downloads.body': 'Terpotong, progres langsung, jeda dan batal.',
    'home.more.torrents.title': 'Torrent',
    'home.more.torrents.body': 'Magnet dan .torrent, di balik layar persetujuan.',
    'home.more.addons.title': 'Add-on',
    'home.more.addons.body': 'Katalog publik atau file .xpi milikmu sendiri.',
    'home.more.qr.title': 'Pemindai QR',
    'home.more.qr.body': 'Arahkan kamera, tautannya terbuka.',
    'home.more.theme.title': 'Tema dan bahasa',
    'home.more.theme.body': 'Terang dan gelap, sebelas bahasa antarmuka.',
    'home.more.media.title': 'Pusat media',
    'home.more.media.body': 'Picture-in-picture dan audio latar.',
    'home.more.misc.title': 'Dan sisanya',
    'home.more.misc.body':
      'Riwayat, markah, cari di halaman, kontrol situs, cadangkan dan pulihkan, mesin pencari.',

    'home.compare.title': 'Vela, di samping browser yang kamu pakai sekarang',
    'home.compare.us': 'Vela',
    'home.compare.them': 'Browser bawaan',
    'home.compare.r1.us': 'Iklan diblokir sebelum dimuat',
    'home.compare.r1.them': 'Iklan tampil, sebagian diblokir ekstensi',
    'home.compare.r2.us': 'DNS terenkripsi begitu diaktifkan',
    'home.compare.r2.them': 'DNS polos ke penyedia jaringan',
    'home.compare.r3.us': 'Tanpa akun, tanpa profil',
    'home.compare.r3.them': 'Login, sinkron, diprofilkan',
    'home.compare.r4.us': 'Tanpa analitik, tanpa SDK iklan',
    'home.compare.r4.them': 'Bervariasi, jarang dijelaskan',

    'home.steps.title': 'Pindah browser cukup semenit',
    'home.steps.1.title': 'Pasang dari Google Play',
    'home.steps.1.body': 'Gratis, sekitar 20 MB, Android 8.0 ke atas.',
    'home.steps.2.title': 'Pindahkan markahmu',
    'home.steps.2.body': 'Impor markah dari browser lama, atau ekspor dari Vela kapan saja.',
    'home.steps.3.title': 'Cek pengaturan awal',
    'home.steps.3.body': 'Pemblokiran dan tab privat sudah aktif. DNS aman menanyakan sekali, lalu tetap.',

    'home.faq.title': 'Pertanyaan yang sering muncul',
    'home.faq.1.q': 'Apakah Vela gratis?',
    'home.faq.1.a': 'Ya. Tanpa pembelian, tanpa langganan, tanpa iklan di dalam aplikasi.',
    'home.faq.2.q': 'Apakah Vela mencatat situs yang saya buka?',
    'home.faq.2.a':
      'Tidak. Riwayat, tab, dan unduhan tersimpan di penyimpanan privat aplikasi di perangkatmu. Kami tidak menerimanya.',
    'home.faq.3.q': 'Kenapa torrent butuh layar persetujuan?',
    'home.faq.3.a':
      'Transfer torrent memakai kuota dan berat hukumnya. Vela tidak memulai apa pun sendiri dan tidak menyediakan pencarian atau indeks. Kamu menambahkan tautannya, menyetujui penafian, baru berjalan.',
    'home.faq.4.q': 'Apa yang dilakukan proxy dalam browser?',
    'home.faq.4.a':
      'Ia mengarahkan lalu lintas browser melalui proxy HTTP, HTTPS, SOCKS4, atau SOCKS5 yang kamu atur. Tidak mengubah pengaturan jaringan perangkat dan tidak memutus aplikasi VPN.',
    'home.faq.5.q': 'Bagaimana cara menghubungi dukungan?',
    'home.faq.5.a':
      'Email support@ngambeg.com atau gunakan halaman developer Google Play kami. Di alamat yang sama kamu juga bisa meminta penghapusan informasi yang kamu kirim lewat email.',

    'home.cta.title': 'Gratis di Android',
    'home.cta.body':
      'Vela berjalan di Android 8.0 dan setelahnya. Pemblokiran konten, DNS terenkripsi, dan tab privat aktif sejak pertama dibuka.',

    'footer.home': 'Beranda',
    'footer.contact': 'Kontak',
    'footer.play': 'Google Play',
    'footer.website': 'ngambeg.com',
    'footer.rights': 'Seluruh hak dilindungi.',
    'footer.moreFrom': 'Produk Ngambeg lainnya',

    'legal.eyebrow': 'Legal',
    'legal.back': 'Kembali ke beranda',
    'legal.updated': 'Terakhir diperbarui',
    'legal.application': 'Aplikasi',
    'legal.package': 'Package',
    'legal.developer': 'Pengembang',
    'legal.contact': 'Kontak',
    'legal.playPage': 'Halaman developer Google Play',

    'privacy.title': 'Kebijakan Privasi',
    'privacy.summary':
      'Vela Browser adalah browser web yang mengutamakan privasi. Markah, riwayat, tab, unduhan, dan pengaturan tetap di perangkatmu. Tidak ada sistem akun, tidak ada SDK iklan, dan tidak ada analitik pihak ketiga.',
    'privacy.s1Title': 'Pendahuluan & Cakupan',
    'privacy.s1Body':
      'Kebijakan Privasi ini menjelaskan bagaimana Ngambeg Cyber Media ("kami") menangani informasi saat kamu menggunakan Vela Browser (package com.ngambeg.vela) dan situs https://vela.ngambeg.com. Kebijakan ini juga menjelaskan fitur jaringan di aplikasi dan bagaimana layanan pihak ketiga terlibat, atau tidak terlibat.',
    'privacy.s2Title': 'Informasi yang Kami Kumpulkan / Tidak Kumpulkan',
    'privacy.s2Body':
      'Vela Browser tidak memerlukan akun. Kami tidak mengumpulkan nama, alamat email, atau lokasi presisimu. Satu-satunya informasi yang kami terima adalah yang kamu kirim sendiri, misalnya saat mengirim email ke support@ngambeg.com.',
    'privacy.s3Title': 'Data yang Disimpan di Perangkatmu',
    'privacy.s3Body':
      'Data yang kamu buat saat menjelajah disimpan secara lokal di penyimpanan privat aplikasi. Ini mencakup markah, riwayat penjelajahan, tab yang terbuka, unduhan, catatan torrent, daftar filter yang tersimpan, profil DNS dan proxy, serta pengaturan aplikasi. Kami tidak menerima data ini dan tidak dapat membacanya. Menghapus aplikasi akan menghapusnya.',
    'privacy.s4Title': 'Izin Perangkat',
    'privacy.s4Body':
      'Vela meminta izin hanya saat sebuah fitur membutuhkannya, dan kamu boleh menolak permintaan apa pun. Aplikasi meminta:',
    'privacy.s4Item1': 'Internet dan status jaringan, untuk memuat halaman dan mendeteksi koneksi.',
    'privacy.s4Item2': 'Kamera, untuk memindai kode QR ke bilah alamat.',
    'privacy.s4Item3': 'Mikrofon, hanya saat situs meminta merekam audio, dibatasi per situs.',
    'privacy.s4Item4': 'Lokasi, hanya saat situs memintanya, dibatasi per situs.',
    'privacy.s4Item5': 'Notifikasi, untuk progres unduhan dan torrent.',
    'privacy.s4Item6':
      'Penyimpanan, untuk menyimpan unduhan dan mengekspor atau mengimpor cadangan di Android 12 dan sebelumnya.',
    'privacy.s4Item7':
      'Layanan latar depan (data sync), untuk menjaga transfer torrent yang aktif tetap berjalan dengan notifikasi yang terlihat.',
    'privacy.s5Title': 'Periklanan & Layanan Pihak Ketiga',
    'privacy.s5Body':
      'Vela Browser tidak berisi SDK iklan dan tidak memakai analitik pihak ketiga. Aplikasi menyertakan ekstensi resmi uBlock Origin dengan daftar filter publik. Komponen tersebut diatur oleh kebijakan penyedianya masing-masing. Kami tidak menjual atau membagikan datamu.',
    'privacy.s6Title': 'Fitur Penjelajahan & Jaringan',
    'privacy.s6Body':
      'Vela menyertakan fitur jaringan opsional yang kamu kendalikan. DNS aman mengirim kueri DNS-over-HTTPS ke resolver yang kamu pilih, seperti Cloudflare, Google, AdGuard, Quad9, atau penyedia kustom. Proxy dalam browser mengarahkan lalu lintas melalui server yang kamu atur. Pemblokiran konten mencocokkan permintaan dengan daftar filter yang diunduh dari sumber publiknya dan di-cache di perangkatmu. Transfer torrent baru dimulai setelah kamu menambahkan tautan atau file dan menyetujui penafian. Kami tidak mencatat, menyimpan, atau memeriksa situs yang kamu buka melalui fitur ini. Resolver atau server proxy yang kamu pilih memproses lalu lintasmu sesuai syarat dan kebijakan privasinya sendiri.',
    'privacy.s7Title': 'Privasi Anak',
    'privacy.s7Body':
      'Vela Browser tidak ditujukan untuk anak di bawah 13 tahun, dan kami tidak dengan sengaja mengumpulkan informasi pribadi dari anak-anak. Karena data penjelajahan tetap di perangkatmu, orang tua dan wali tetap mengendalikan apa yang tersimpan secara lokal.',
    'privacy.s8Title': 'Keamanan Datamu',
    'privacy.s8Body':
      'Data penjelajahanmu keluar dari perangkat hanya jika kamu mengekspor cadangan sendiri. Keamanan bergantung pada keamanan fisik dan kontrol akses perangkatmu. Tidak ada metode penyimpanan atau transmisi yang sepenuhnya aman, dan kamu menggunakan aplikasi ini dengan risiko sendiri.',
    'privacy.s9Title': 'Penyimpanan, Pilihanmu & Penghapusan Data',
    'privacy.s9Body':
      'Data yang tersimpan di perangkatmu tetap ada sampai kamu menghapusnya di aplikasi atau menghapus Vela. Untuk meminta penghapusan informasi yang kamu kirim lewat email, hubungi support@ngambeg.com. Kamu juga dapat menghapus riwayat, cookie, cache, dan data situs dari dalam browser kapan saja.',
    'privacy.s10Title': 'Perubahan Kebijakan Privasi Ini',
    'privacy.s10Body':
      'Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Perubahan ditampilkan di halaman ini (https://vela.ngambeg.com/id/p/privacy-policy) dengan tanggal "Terakhir diperbarui" yang baru.',
    'privacy.s11Title': 'Kontak',
    'privacy.s11Body':
      'Ada pertanyaan tentang kebijakan ini? Email support@ngambeg.com atau gunakan halaman developer Google Play kami.',

    'terms.title': 'Syarat & Ketentuan',
    'terms.intro':
      'Syarat ini mengatur penggunaan Vela Browser, browser Android yang diterbitkan Ngambeg Cyber Media.',
    'terms.s1Title': 'Penerimaan Syarat',
    'terms.s1Body':
      'Dengan mengunduh, memasang, atau menggunakan Vela Browser (package com.ngambeg.vela) yang diterbitkan Ngambeg Cyber Media, kamu menyetujui Syarat & Ketentuan ini. Jika tidak setuju, jangan gunakan aplikasi ini.',
    'terms.s2Title': 'Sifat Aplikasi',
    'terms.s2Body':
      'Vela Browser adalah browser web umum. Aplikasi menyediakan pemblokiran konten melalui uBlock Origin, DNS terenkripsi, proxy dalam browser yang opsional, pengelola unduhan, dan klien BitTorrent dengan persetujuan. Fitur-fitur ini adalah alat. Kami tidak menjamin setiap situs memuat dengan benar, pemblokiran berjalan lengkap, atau fitur jaringan bekerja di semua jaringan.',
    'terms.s3Title': 'Lisensi & Pembatasan',
    'terms.s3Body':
      'Kami memberi kamu lisensi pribadi, non-komersial, non-eksklusif, dan tidak dapat dialihkan untuk menggunakan Vela Browser. Kamu tidak boleh membongkar, mendekompilasi, mengubah, mendistribusikan ulang, atau menjual kembali aplikasi kecuali diizinkan hukum. Aplikasi menyertakan komponen pihak ketiga dengan lisensinya masing-masing, termasuk uBlock Origin.',
    'terms.s4Title': 'Penggunaan yang Dapat Diterima',
    'terms.s4Body':
      'Kamu setuju menggunakan Vela Browser secara sah dan mengikuti hukum yang berlaku bagimu. Kamu bertanggung jawab atas situs yang kamu buka, file yang kamu unduh atau bagikan, serta endpoint proxy atau DNS yang kamu atur. Jangan memakai aplikasi untuk melanggar hak cipta, menyebarkan malware, atau mengganggu layanan yang terhubung. Vela tidak menghosting konten torrent, tidak menyediakan pencarian atau indeks, dan tidak memulai transfer sendiri.',
    'terms.s5Title': 'Layanan Pihak Ketiga & Periklanan',
    'terms.s5Body':
      'Vela Browser tidak menampilkan iklan dan tidak memakai analitik pihak ketiga. Aplikasi terhubung ke layanan yang kamu pilih, seperti resolver DNS, penyedia daftar filter, dan server proxy yang kamu atur. Layanan tersebut diatur oleh syarat dan kebijakan privasinya sendiri. Kami tidak bertanggung jawab atas konten, ketersediaan, atau praktik pihak ketiga.',
    'terms.s6Title': 'Fitur Penjelajahan & Jaringan',
    'terms.s6Body':
      'Fitur jaringan disediakan sebagaimana adanya dan dapat diblokir, dibatasi, atau tidak tersedia di sebagian jaringan. Tidak ada alat privasi yang bisa menjanjikan anonimitas penuh. Kamu bertanggung jawab memahami model kepercayaan dari resolver atau endpoint proxy yang kamu pilih, dan mematuhi aturan jaringan yang kamu gunakan.',
    'terms.s7Title': 'Penafian Jaminan',
    'terms.s7Body':
      'Vela Browser disediakan "sebagaimana adanya" dan "sebagaimana tersedia", tanpa jaminan apa pun, baik tersurat maupun tersirat, termasuk kelayakan untuk tujuan tertentu dan non-pelanggaran.',
    'terms.s8Title': 'Batas Tanggung Jawab',
    'terms.s8Body':
      'Sejauh diizinkan hukum, Ngambeg Cyber Media tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau konsekuensial yang timbul dari penggunaan atau ketidakmampuan menggunakan aplikasi, termasuk kehilangan data, masalah perangkat, atau konsekuensi hukum dari aktivitasmu.',
    'terms.s9Title': 'Penghentian & Pembaruan',
    'terms.s9Body':
      'Kami dapat memperbarui, menghentikan sementara, atau menghentikan aplikasi atau syarat ini kapan saja. Penggunaan setelah perubahan berarti kamu menerima syarat yang diperbarui.',
    'terms.s10Title': 'Kontak',
    'terms.s10Body':
      'Ada pertanyaan tentang syarat ini? Email support@ngambeg.com atau gunakan halaman developer Google Play kami.',
  },
}

function detectLang(): Lang {
  // Always 'en' at init: first client render must match prerendered HTML (en).
  // Stored locale is applied after mount via applyStoredLang() in main.ts.
  return 'en'
}

const lang = ref<Lang>(detectLang())

watch(
  lang,
  (value) => {
    if (typeof document !== 'undefined') document.documentElement.lang = value
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, value)
  },
)

export function setLang(next: Lang) {
  lang.value = next === 'id' ? 'id' : 'en'
}

function toggle() {
  lang.value = lang.value === 'id' ? 'en' : 'id'
}

function t(key: string): string {
  return messages[lang.value][key] ?? messages.en[key] ?? key
}

// Skema URL bahasa: URL kanonis selalu berprefix bahasa ('/en/...' untuk EN, '/id/...' untuk ID).
// Path tanpa prefix adalah path dasar ('/', '/p/...'); path lama seperti itu bukan route SPA,
// melainkan stub redirect hasil prerender. Tanpa prefix, locale jatuh ke 'en'.
export function localeFromPath(path: string): Lang {
  if (path === '/id' || path.startsWith('/id/')) return 'id'
  if (path === '/en' || path.startsWith('/en/')) return 'en'
  return 'en'
}

export function stripLocalePrefix(path: string): string {
  if (path === '/en' || path === '/id') return '/'
  if (path.startsWith('/en/') || path.startsWith('/id/')) return path.slice(3)
  return path
}

export function localizedPath(path: string): string {
  // Input path dasar (boleh sudah berprefix bahasa mana pun); hasil selalu berprefix bahasa aktif.
  const base = stripLocalePrefix(path)
  const prefix = lang.value === 'id' ? '/id' : '/en'
  return base === '/' ? prefix : `${prefix}${base}`
}

export function useI18n() {
  return { lang, setLang, toggle, t }
}

function setMetaByName(name: string, content: string) {
  let el = document.head.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setMetaByProperty(property: string, content: string) {
  let el = document.head.querySelector(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const ROUTE_SEO_KEYS: Record<string, string> = {
  '/p/privacy-policy': 'privacy',
  '/p/terms-of-service': 'terms',
}

/**
 * Keeps the document title, description, canonical and social meta tags in sync
 * with the active route and language. The crawler-facing values are produced at
 * build time by scripts/prerender.mjs; this handles client-side navigation and the
 * language toggle.
 */
export function useSeoMeta(path: MaybeRefOrGetter<string>, activeLang: MaybeRefOrGetter<Lang>) {
  watch(
    () => [toValue(path), toValue(activeLang)] as const,
    ([rawPath, currentLang]) => {
      if (typeof document === 'undefined') return
      const normalized = rawPath.replace(/\/+$/, '') || '/'
      // Path dasar tanpa prefix bahasa; canonical dibangun ulang dengan prefix bahasa aktif (/en atau /id).
      const basePath = stripLocalePrefix(normalized)
      const key = ROUTE_SEO_KEYS[basePath] || 'home'
      const title = messages[currentLang][`seo.${key}.title`]
      const description = messages[currentLang][`seo.${key}.desc`]
      const prefix = currentLang === 'id' ? '/id' : '/en'
      const url = basePath === '/' ? prefix : `${prefix}${basePath}`

      document.title = title
      setMetaByName('description', description)
      setMetaByProperty('og:title', title)
      setMetaByProperty('og:description', description)
      setMetaByProperty('og:url', url)
      setMetaByName('twitter:title', title)
      setMetaByName('twitter:description', description)

      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', url)
    },
    { immediate: true },
  )
}
