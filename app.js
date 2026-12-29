(() => {
  "use strict";

  const STORAGE_KEY = "jejak_sunan_gunung_jati_v1";

  const DEFAULT_STATE = {
    playerName: "Santri Cilik",
    xp: 0,
    soundOn: true,
    timelineDone: {},
    matchDone: {},
    quizBest: null,
    quizPlayed: 0,
    mapVisited: {},
    badges: {},
  };

  const RANKS = [
    { min: 0, lv: 1, title: "Santri Pemula" },
    { min: 100, lv: 2, title: "Pencari Ilmu" },
    { min: 220, lv: 3, title: "Pejuang Kebaikan" },
    { min: 360, lv: 4, title: "Penjelajah Cirebon" },
    { min: 520, lv: 5, title: "Sahabat Teladan" },
    { min: 720, lv: 6, title: "Juara Kisah Wali" },
  ];

  const BADGES = [
    { id: "first_step", emoji: "🌱", name: "Langkah Pertama", desc: "Selesaikan 1 mode permainan" },
    { id: "timeline_master", emoji: "⏳", name: "Ahli Waktu", desc: "Selesaikan 1 babak Garis Waktu" },
    { id: "match_sharp", emoji: "🃏", name: "Ingatan Tajam", desc: "Selesaikan 1 set Pasangkan" },
    { id: "quiz_star", emoji: "🌟", name: "Bintang Kuis", desc: "Raih skor minimal 80 di Kuis" },
    { id: "map_explorer", emoji: "🗺️", name: "Penjelajah Dakwah", desc: "Kunjungi semua 10 titik peta" },
    { id: "xp_collector", emoji: "🏆", name: "Pejuang Tajug", desc: "Kumpulkan 500 XP" },
  ];

  const TIMELINE_STAGES = [
    {
      id: "ilmu",
      label: "Babak 1: Masa Muda & Menuntut Ilmu",
      hint: "Mulai dari kelahiran Syarif Hidayatullah di Mesir hingga pertemuannya dengan paman di Cirebon.",
      summary: "Sejak muda, Syarif Hidayatullah rajin menuntut ilmu agama hingga ke negeri jauh sebelum mengabdi di tanah leluhurnya.",
      events: [
        { id: "i1", title: "Lahirnya Syarif Hidayatullah", hint: "± 1448 M · Mesir" },
        { id: "i2", title: "Dididik oleh Syarif Abdullah & Nyai Rara Santang", hint: "Masa kecil berakhlak mulia" },
        { id: "i3", title: "Menuntut Ilmu di Mesir & Makkah", hint: "Belajar tafsir, fikih & akhlak" },
        { id: "i4", title: "Tiba di Jawa & Berguru ke Sunan Ampel", hint: "Pesantren Ampel Denta, Surabaya" },
        { id: "i5", title: "Menuju Cirebon Menemui Pangeran Walangsungsang", hint: "Awal dakwah di Jawa Barat" },
      ],
    },
    {
      id: "cirebon",
      label: "Babak 2: Dakwah & Kesultanan Cirebon",
      hint: "Urutkan dari awal dakwah di Cirebon hingga pembebasan Sunda Kelapa menjadi Jayakarta.",
      summary: "Sunan Gunung Jati berhasil memadukan peran sebagai ulama (pendakwah) dan umara (pemimpin adil) di Jawa Barat.",
      events: [
        { id: "c1", title: "Berdakwah di Cirebon & Dikenal Sunan Gunung Jati", hint: "Pendekatan damai & santun" },
        { id: "c2", title: "Memimpin Kesultanan Cirebon", hint: "Menggantikan sang paman" },
        { id: "c3", title: "Membangun Masjid Agung Sang Cipta Rasa", hint: "Gotong royong bersama para wali" },
        { id: "c4", title: "Menyebarkan Islam ke Wilayah Banten", hint: "Memperluas dakwah Jawa Barat" },
        { id: "c5", title: "Pembebasan Sunda Kelapa (Jayakarta)", hint: "Tahun 1527 M bersama Fatahillah" },
      ],
    },
    {
      id: "warisan",
      label: "Babak 3: Warisan & Teladan Abadi",
      hint: "Urutkan mulai dari estafet kepemimpinan di Banten hingga kenangan sejarah sepanjang masa.",
      summary: "Pesan mulia Sunan Gunung Jati 'Ingsun titip tajug lan fakir miskin' selalu mengingatkan kita untuk rajin beribadah dan peduli sesama.",
      events: [
        { id: "w1", title: "Maulana Hasanuddin Memimpin Banten", hint: "Putra Sunan Gunung Jati" },
        { id: "w2", title: "Wasiat 'Ingsun titip tajug lan fakir miskin'", hint: "Pesan ibadah & kepedulian sosial" },
        { id: "w3", title: "Wafat pada Tahun 1568 M", hint: "Mengakhiri pengabdian panjang" },
        { id: "w4", title: "Dimakamkan di Astana Gunung Jati", hint: "Cirebon, Jawa Barat" },
        { id: "w5", title: "Dikenang sebagai Wali Songo Jawa Barat", hint: "Teladan ulama & pemimpin adil" },
      ],
    },
  ];

  const MATCH_SETS = [
    {
      id: "keluarga",
      label: "Keluarga & Tokoh",
      pairs: [
        { id: "k1", left: "Syarif Hidayatullah", right: "Nama asli Sunan Gunung Jati", fact: "Beliau lahir sekitar tahun 1448 M dan menjadi satu-satunya anggota Wali Songo yang berdakwah utama di Jawa Barat." },
        { id: "k2", left: "Syarif Abdullah", right: "Ayah Sunan Gunung Jati yang berasal dari Mesir", fact: "Ayah beliau dikenal sebagai bangsawan yang taat beragama dan mendidik anaknya dengan disiplin." },
        { id: "k3", left: "Nyai Rara Santang", right: "Ibunda Sunan Gunung Jati, putri Prabu Siliwangi", fact: "Setelah memeluk Islam, beliau berganti nama menjadi Syarifah Mudaim." },
        { id: "k4", left: "Pangeran Walangsungsang", right: "Paman sekaligus pendiri awal Cirebon", fact: "Juga dikenal dengan nama Pangeran Cakrabuana; beliau mendukung Syarif Hidayatullah memimpin Cirebon." },
        { id: "k5", left: "Maulana Hasanuddin", right: "Putra Sunan Gunung Jati & pendiri Kesultanan Banten", fact: "Ia meneruskan dakwah Islam secara damai di wilayah Banten dan sekitarnya." },
        { id: "k6", left: "Sunan Ampel", right: "Guru Syarif Hidayatullah di Surabaya", fact: "Sebelum menetap di Cirebon, Sunan Gunung Jati menimba ilmu di Pesantren Ampel Denta." },
      ],
    },
    {
      id: "karya",
      label: "Karya, Tempat & Wasiat",
      pairs: [
        { id: "r1", left: "Ingsun titip tajug lan fakir miskin", right: "Wasiat agar menjaga masjid dan menyantuni kaum miskin", fact: "Pesan singkat berbahasa Jawa Cirebon ini memadukan ketakwaan kepada Allah dengan kepedulian sosial." },
        { id: "r2", left: "Masjid Agung Sang Cipta Rasa", right: "Masjid bersejarah di dekat Keraton Kasepuhan Cirebon", fact: "Masjid ini memiliki atap tajug bertingkat khas Nusantara dan dibangun secara gotong royong." },
        { id: "r3", left: "Keraton Pakungwati", right: "Pusat pemerintahan Kesultanan Cirebon pada masanya", fact: "Dari sinilah Sunan Gunung Jati mengatur keamanan, perdagangan, dan kesejahteraan rakyat." },
        { id: "r4", left: "Astana Gunung Jati", right: "Kompleks pemakaman Sunan Gunung Jati di Cirebon", fact: "Terletak di wilayah Gunung Jati, Cirebon, dan menjadi tempat ziarah sejarah Islam." },
        { id: "r5", left: "Jayakarta", right: "Nama baru Sunda Kelapa setelah direbut tahun 1527 M", fact: "Nama Jayakarta berarti 'kemenangan yang sempurna' dan menjadi cikal bakal kota Jakarta." },
        { id: "r6", left: "Fatahillah", right: "Panglima perjuangan pembebasan Sunda Kelapa", fact: "Atas arahan Sunan Gunung Jati dan dukungan Demak, pasukan Fatahillah berhasil mengusir Portugis." },
      ],
    },
    {
      id: "teladan",
      label: "Nilai Teladan & Dakwah",
      pairs: [
        { id: "t1", left: "Belajar ke Mesir & Makkah", right: "Semangat tinggi dalam menuntut ilmu", fact: "Siswa SD dapat meneladani dengan rajin belajar dan tidak mudah menyerah saat menghadapi pelajaran sulit." },
        { id: "t2", left: "Merawat fakir miskin", right: "Peduli, dermawan, dan suka berbagi", fact: "Berbagi makanan, sedekah, dan membantu teman yang kesusahan adalah wujud nyata ajaran ini." },
        { id: "t3", left: "Ulama sekaligus Sultan", right: "Memimpin dengan adil dan amanah", fact: "Sunan Gunung Jati tidak hanya pandai berceramah, tetapi juga membangun jalan, pelabuhan, dan irigasi." },
        { id: "t4", left: "Menghormati budaya lokal", right: "Dakwah yang ramah, santun, dan damai", fact: "Beliau merangkul seni dan tradisi masyarakat agar Islam mudah dipahami tanpa paksaan." },
        { id: "t5", left: "Melawan pasukan Portugis", right: "Berani membela tanah air dan rakyat", fact: "Membela kedaulatan negeri dilakukan demi melindungi kebebasan dan keamanan warga." },
        { id: "t6", left: "Gotong royong membangun masjid", right: "Suka bekerja sama dan menjaga persatuan", fact: "Pembangunan Masjid Agung Sang Cipta Rasa menunjukkan kekompakan para wali dan masyarakat." },
      ],
    },
  ];

  const QUIZ_BANK = [
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Siapakah nama asli Sunan Gunung Jati?", opts: ["Raden Patah", "Syarif Hidayatullah", "Raden Said", "Maulana Malik Ibrahim"], ans: 1, hint: "Nama ini diawali kata 'Syarif'.", exp: "Nama asli Sunan Gunung Jati adalah Syarif Hidayatullah." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Sunan Gunung Jati lahir sekitar tahun 1448 M di negara...", opts: ["Mesir", "Jepang", "Spanyol", "Tiongkok"], ans: 0, hint: "Negara ini terkenal dengan Sungai Nil dan ilmu pengetahuan Islam.", exp: "Menurut catatan sejarah yang umum dipelajari di SD/MI, Syarif Hidayatullah lahir di Mesir sekitar tahun 1448 M." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Siapakah nama ayah dari Sunan Gunung Jati?", opts: ["Prabu Siliwangi", "Syarif Abdullah", "Raden Rahmat", "Raden Qasim"], ans: 1, hint: "Sama-sama memiliki gelar 'Syarif'.", exp: "Ayah Sunan Gunung Jati bernama Syarif Abdullah, seorang tokoh bangsawan yang taat beragama." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Ibunda Sunan Gunung Jati, Nyai Rara Santang, adalah putri dari raja Pajajaran yang bernama...", opts: ["Raja Airlangga", "Prabu Siliwangi", "Sultan Agung", "Hayam Wuruk"], ans: 1, hint: "Raja terkenal dari tanah Sunda (Jawa Barat).", exp: "Nyai Rara Santang (Syarifah Mudaim) adalah putri Prabu Siliwangi dari Kerajaan Pajajaran." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Paman Sunan Gunung Jati yang merupakan tokoh pendiri awal Cirebon adalah...", opts: ["Pangeran Walangsungsang", "Pangeran Diponegoro", "Patih Gajah Mada", "Ki Hajar Dewantara"], ans: 0, hint: "Beliau juga dikenal sebagai Pangeran Cakrabuana.", exp: "Pangeran Walangsungsang (Cakrabuana) membuka wilayah Cirebon dan kemudian mendukung keponakannya memimpin." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Saat tiba di tanah Jawa, Sunan Gunung Jati sempat berguru di Pesantren Ampel Denta kepada...", opts: ["Sunan Muria", "Sunan Ampel", "Sunan Giri", "Sunan Kudus"], ans: 1, hint: "Pesantrennya terletak di kota Surabaya.", exp: "Sunan Ampel adalah salah satu guru penting bagi para wali generasi berikutnya, termasuk Sunan Gunung Jati." },
    { topic: "biografi", tag: "Biografi & Keluarga", q: "Di wilayah provinsi manakah Sunan Gunung Jati terutama menyebarkan agama Islam?", opts: ["Jawa Barat (Cirebon & Banten)", "Bali", "Sulawesi Selatan", "Maluku"], ans: 0, hint: "Kota utamanya adalah Cirebon.", exp: "Sunan Gunung Jati dikenal sebagai satu-satunya anggota Wali Songo yang berdakwah utama di wilayah Jawa Barat." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Apa nama kesultanan yang dipimpin oleh Sunan Gunung Jati?", opts: ["Kesultanan Ternate", "Kesultanan Cirebon", "Kesultanan Aceh", "Kesultanan Banjar"], ans: 1, hint: "Sama dengan nama kotanya di pesisir utara Jawa Barat.", exp: "Sunan Gunung Jati memimpin Kesultanan Cirebon dengan memadukan ajaran Islam dan kesejahteraan rakyat." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Masjid bersejarah peninggalan Sunan Gunung Jati dan para wali di Cirebon bernama...", opts: ["Masjid Agung Sang Cipta Rasa", "Masjid Istiqlal", "Masjid Menara Kudus", "Masjid Baiturrahman"], ans: 0, hint: "Mengandung kata 'Cipta Rasa'.", exp: "Masjid Agung Sang Cipta Rasa terletak di dekat Keraton Kasepuhan Cirebon dan dibangun secara gotong royong." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Siapakah putra Sunan Gunung Jati yang melanjutkan dakwah dan mendirikan Kesultanan Banten?", opts: ["Fatahillah", "Maulana Hasanuddin", "Syarif Abdullah", "Raden Patah"], ans: 1, hint: "Namanya diawali 'Maulana'.", exp: "Maulana Hasanuddin adalah putra Sunan Gunung Jati yang menjadi sultan pertama di Banten." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Pada tahun 1527 M, pasukan Cirebon dan Demak berhasil membebaskan Sunda Kelapa lalu mengganti namanya menjadi...", opts: ["Surabaya", "Jayakarta", "Bandung", "Bogor"], ans: 1, hint: "Artinya 'kemenangan yang sempurna' (cikal bakal Jakarta).", exp: "Sunda Kelapa diganti menjadi Jayakarta pada tahun 1527 M setelah Portugis berhasil diusir." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Siapakah panglima yang diutus memimpin pembebasan Sunda Kelapa dari Portugis?", opts: ["Fatahillah", "Hasanuddin dari Gowa", "Sultan Baabullah", "Pattimura"], ans: 0, hint: "Namanya diabadikan menjadi nama museum terkenal di Jakarta Kota.", exp: "Fatahillah memimpin pasukan mengusir Portugis dari Sunda Kelapa atas dukungan Demak dan Cirebon." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Bagaimana cara Sunan Gunung Jati berdakwah kepada masyarakat Cirebon dan sekitarnya?", opts: ["Dengan marah dan memaksa", "Secara damai, santun, dan menghormati budaya lokal", "Dengan menutup pelabuhan", "Hanya berbicara kepada bangsawan"], ans: 1, hint: "Ciri khas dakwah seluruh Wali Songo.", exp: "Dakwah Sunan Gunung Jati dilakukan dengan lemah lembut, teladan akhlak, serta merangkul budaya setempat." },
    { topic: "dakwah", tag: "Dakwah & Kepemimpinan", q: "Selain membangun masjid, fasilitas umum apa yang juga dikembangkan Sunan Gunung Jati untuk rakyatnya?", opts: ["Jalan, pelabuhan perdagangan, dan pengairan", "Arena judi", "Istana di atas awan", "Benteng di kutub utara"], ans: 0, hint: "Berhubungan dengan ekonomi dan pertanian warga.", exp: "Sebagai pemimpin yang amanah, beliau memajukan perdagangan pelabuhan, jalan, dan kesejahteraan petani." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Wasiat terkenal Sunan Gunung Jati berbunyi...", opts: ["Ingsun titip tajug lan fakir miskin", "Bhinneka Tunggal Ika", "Tut Wuri Handayani", "Sumpah Palapa"], ans: 0, hint: "Mengingatkan kita tentang masjid/surau (tajug) dan kaum miskin.", exp: "Wasiat 'Ingsun titip tajug lan fakir miskin' berarti aku titip surau/masjid dan kaum fakir miskin." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Kata 'tajug' dalam wasiat Sunan Gunung Jati memiliki arti...", opts: ["Pasar malam", "Surau / masjid tempat ibadah dan belajar", "Istana raja", "Kapal layar"], ans: 1, hint: "Tempat umat Islam salat berjamaah dan mengaji.", exp: "Tajug adalah sebutan tradisional di Cirebon untuk surau atau masjid tempat beribadah dan menuntut ilmu." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Sikap siswa SD yang sesuai dengan pesan 'titip fakir miskin' adalah...", opts: ["Menyembunyikan bekal saat teman lapar", "Suka berbagi dan menyantuni orang yang membutuhkan", "Mengejek teman yang sederhana", "Boros membeli mainan"], ans: 1, hint: "Berkaitan dengan sikap dermawan dan peduli sesama.", exp: "Peduli terhadap orang yang membutuhkan adalah wujud nyata mengamalkan ajaran Sunan Gunung Jati." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Sunan Gunung Jati rela belajar jauh hingga ke Timur Tengah. Sikap yang patut kita teladani adalah...", opts: ["Malas membaca buku", "Rajin dan bersemangat menuntut ilmu", "Mudah putus asa", "Suka bermain seharian"], ans: 1, hint: "Semangat saat belajar di sekolah.", exp: "Menuntut ilmu membutuhkan kesungguhan, kesabaran, dan rasa ingin tahu yang tinggi." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Di manakah Sunan Gunung Jati dimakamkan setelah wafat pada tahun 1568 M?", opts: ["Astana Gunung Jati, Cirebon", "Gunung Bromo", "Lombok Timur", "Pulau Sumatra"], ans: 0, hint: "Namanya sama dengan gelar beliau.", exp: "Makam Sunan Gunung Jati terletak di kompleks Astana Gunung Jati, Kabupaten Cirebon, Jawa Barat." },
    { topic: "teladan", tag: "Teladan & Warisan", q: "Mengapa Sunan Gunung Jati disebut sekaligus sebagai 'ulama' dan 'umara'?", opts: ["Karena hanya pandai melukis", "Karena berperan sebagai pendakwah agama sekaligus pemimpin pemerintahan", "Karena suka berlayar saja", "Karena tidak pernah tinggal di Cirebon"], ans: 1, hint: "Ulama = ahli agama, Umara = pemimpin.", exp: "Sunan Gunung Jati adalah guru agama (ulama) sekaligus sultan/pemimpin pemerintahan (umara) yang adil." },
  ];

  const MAPS = {
    ilmu: {
      title: "Perjalanan Menuntut Ilmu Syarif Hidayatullah",
      bg: "#f5e3be",
      pins: [
        { id: "i_mesir", x: 96, y: 185, label: "Mesir", emoji: "📜", era: "± 1448 M", story: "Syarif Hidayatullah lahir di Mesir dari pasangan Syarif Abdullah dan Nyai Rara Santang. Sejak kecil beliau tumbuh di lingkungan keluarga yang sangat mencintai ilmu dan ibadah.", value: "Hikmah: Pembiasaan baik sejak kecil membentuk akhlak mulia." },
        { id: "i_makkah", x: 186, y: 215, label: "Makkah", emoji: "🕋", era: "Masa Muda", story: "Beliau menimba ilmu agama ke negeri pusat Islam, termasuk belajar Al-Qur'an, hadis, fikih, dan akhlak dari para ulama besar agar ilmunya luas dan bermanfaat.", value: "Hikmah: Rajin bertanya dan belajar dari guru yang baik." },
        { id: "i_malaka", x: 325, y: 255, label: "Jalur Laut Nusantara", emoji: "⛵", era: "± 1470 M", story: "Dengan kapal dagang, Syarif Hidayatullah berlayar menuju tanah Jawa untuk menyebarkan cahaya Islam dengan cara yang damai melalui pergaulan dan perdagangan.", value: "Hikmah: Jangan takut berusaha keras demi kebaikan." },
        { id: "i_ampel", x: 472, y: 280, label: "Ampel Denta", emoji: "📚", era: "Surabaya", story: "Di Pesantren Ampel Denta, Surabaya, beliau berguru kepada Sunan Ampel dan bertemu para wali lainnya untuk mematangkan rencana dakwah di tanah Jawa.", value: "Hikmah: Musyawarah dan belajar bersama membuat dakwah makin kuat." },
        { id: "i_cirebon", x: 405, y: 195, label: "Cirebon", emoji: "🕌", era: "Tanah Leluhur", story: "Dari Surabaya beliau menuju Cirebon menemui sang paman, Pangeran Walangsungsang. Di sinilah pengabdian besarnya sebagai Sunan Gunung Jati dimulai.", value: "Hikmah: Kembali mengabdi dan berbakti kepada tanah leluhur." },
      ],
    },
    jabar: {
      title: "Dakwah & Perjuangan di Jawa Barat",
      bg: "#d7ecc8",
      pins: [
        { id: "j_banten", x: 112, y: 175, label: "Banten", emoji: "👑", era: "Maulana Hasanuddin", story: "Sunan Gunung Jati memperluas dakwah hingga ke Banten. Putranya, Maulana Hasanuddin, kemudian menjadi sultan pertama yang memimpin Banten dengan adil.", value: "Hikmah: Mendidik generasi muda agar siap meneruskan kebaikan." },
        { id: "j_jayakarta", x: 205, y: 190, label: "Jayakarta", emoji: "🛡️", era: "1527 M", story: "Dahulu bernama Sunda Kelapa. Atas arahan Sunan Gunung Jati dan bantuan Demak, Fatahillah membebaskan pelabuhan ini dari Portugis lalu menamainya Jayakarta.", value: "Hikmah: Persatuan membuat bangsa kuat menjaga kemerdekaan." },
        { id: "j_pakungwati", x: 382, y: 215, label: "Keraton Pakungwati", emoji: "🏛️", era: "Pusat Pemerintahan", story: "Di Keraton Pakungwati Cirebon, Sunan Gunung Jati berperan sebagai sultan yang membangun jalan, memajukan perdagangan, serta mensejahterakan rakyat.", value: "Hikmah: Pemimpin sejati selalu mendahulukan kepentingan rakyat." },
        { id: "j_masjid", x: 446, y: 256, label: "Sang Cipta Rasa", emoji: "🕌", era: "Masjid Agung", story: "Masjid Agung Sang Cipta Rasa dibangun secara gotong royong bersama para wali. Di sinilah masyarakat berkumpul untuk salat, mengaji, dan belajar agama.", value: "Hikmah: Menjaga masjid adalah wujud cinta kepada ilmu dan ibadah." },
        { id: "j_astana", x: 492, y: 162, label: "Astana Gunung Jati", emoji: "🌙", era: "Wafat 1568 M", story: "Setelah berdakwah panjang dan meninggalkan wasiat 'Ingsun titip tajug lan fakir miskin', Sunan Gunung Jati wafat tahun 1568 M dan dimakamkan di Astana Gunung Jati.", value: "Hikmah: Nama harum dikenang dari amal baik yang kita tinggalkan." },
      ],
    },
  };

  let state = loadState();
  let audioCtx = null;

  let currentTimelineIdx = 0;
  let tlPlaced = [null, null, null, null, null];
  let tlPool = [];
  let tlSelectedCardId = null;

  let currentMatchIdx = 0;
  let matchSelectedLeft = null;
  let matchSelectedRight = null;
  let matchMatchedIds = new Set();
  let matchMoves = 0;
  let matchSeconds = 0;
  let matchTimerRef = null;

  let quizTopic = "semua";
  let quizMode = "timed";
  let quizQuestions = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizStreak = 0;
  let quizCorrectCount = 0;
  let quizTimerRef = null;
  let quizTimeLeft = 25;
  let quizAnswered = false;
  let fiftyLeft = 1;
  let hintLeft = 2;

  let currentMapKey = "ilmu";

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        timelineDone: parsed.timelineDone || {},
        matchDone: parsed.matchDone || {},
        mapVisited: parsed.mapVisited || {},
        badges: parsed.badges || {},
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function playSound(type) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const playTone = (freq, start, dur, wave = "sine", vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(vol, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };
      if (type === "click") playTone(520, 0, 0.07, "sine", 0.05);
      if (type === "good") {
        playTone(523.25, 0, 0.14);
        playTone(659.25, 0.09, 0.16);
        playTone(783.99, 0.18, 0.22);
      }
      if (type === "bad") {
        playTone(260, 0, 0.16, "triangle", 0.07);
        playTone(210, 0.12, 0.22, "triangle", 0.07);
      }
      if (type === "win") {
        playTone(523.25, 0, 0.14);
        playTone(659.25, 0.12, 0.14);
        playTone(783.99, 0.24, 0.16);
        playTone(1046.5, 0.36, 0.35);
      }
    } catch {
      // audio unavailable
    }
  }

  function showToast(msg, variant = "") {
    const el = document.createElement("div");
    el.className = `toast ${variant}`;
    el.textContent = msg;
    $("toastContainer").appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function getRank(xp) {
    let current = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { current, next };
  }

  function addXP(amount, reason) {
    const prevLv = getRank(state.xp).current.lv;
    state.xp += amount;
    const newLv = getRank(state.xp).current.lv;
    showToast(`+${amount} XP · ${reason}`, "success");
    if (newLv > prevLv) {
      playSound("win");
      showToast(`🎉 Naik ke Lv. ${newLv}: ${getRank(state.xp).current.title}!`, "gold");
    }
    checkBadges();
    saveState();
    renderGlobalStats();
  }

  function unlockBadge(id) {
    if (state.badges[id]) return;
    state.badges[id] = true;
    const badge = BADGES.find((b) => b.id === id);
    if (badge) {
      playSound("win");
      showToast(`🏅 Lencana Terbuka: ${badge.name}!`, "gold");
    }
    saveState();
    renderBadges();
  }

  function checkBadges() {
    const anyTimeline = Object.keys(state.timelineDone).length > 0;
    const anyMatch = Object.keys(state.matchDone).length > 0;
    const anyQuiz = state.quizPlayed > 0;
    const visitedCount = Object.keys(state.mapVisited).length;

    if (anyTimeline || anyMatch || anyQuiz) unlockBadge("first_step");
    if (anyTimeline) unlockBadge("timeline_master");
    if (anyMatch) unlockBadge("match_sharp");
    if (state.quizBest !== null && state.quizBest >= 80) unlockBadge("quiz_star");
    if (visitedCount >= 10) unlockBadge("map_explorer");
    if (state.xp >= 500) unlockBadge("xp_collector");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderGlobalStats() {
    $("playerNameLabel").textContent = state.playerName;
    $("xpLabel").textContent = `${state.xp} XP`;
    const { current, next } = getRank(state.xp);
    $("levelLabel").textContent = `Lv. ${current.lv}`;
    $("rankTitle").textContent = `Lv. ${current.lv} · ${current.title}`;

    if (next) {
      const span = next.min - current.min;
      const done = state.xp - current.min;
      const pct = Math.min(100, Math.round((done / span) * 100));
      $("xpNextText").textContent = `${done} / ${span} XP menuju ${next.title}`;
      $("xpProgressFill").style.width = `${pct}%`;
      $("xpProgressBar").setAttribute("aria-valuenow", String(pct));
    } else {
      $("xpNextText").textContent = "Tingkat tertinggi tercapai! 🌟";
      $("xpProgressFill").style.width = "100%";
      $("xpProgressBar").setAttribute("aria-valuenow", "100");
    }

    $("btnSound").textContent = state.soundOn ? "🔊" : "🔇";
    $("btnSound").setAttribute("aria-label", state.soundOn ? "Suara Aktif" : "Suara Mati");

    const tlCount = Object.keys(state.timelineDone).length;
    const mCount = Object.keys(state.matchDone).length;
    const mapCount = Object.keys(state.mapVisited).length;

    $("metaTimeline").textContent = tlCount === 0 ? "Belum selesai" : `${tlCount}/3 babak`;
    $("metaMatch").textContent = mCount === 0 ? "Belum selesai" : `${mCount}/3 set`;
    $("metaQuiz").textContent = state.quizBest === null ? "Skor terbaik: -" : `Terbaik: ${state.quizBest}`;
    $("metaMap").textContent = `${mapCount}/10 lokasi`;

    renderBadges();
  }

  function renderBadges() {
    const grid = $("homeBadgeGrid");
    grid.innerHTML = "";
    let count = 0;
    BADGES.forEach((b) => {
      const unlocked = Boolean(state.badges[b.id]);
      if (unlocked) count++;
      const card = document.createElement("div");
      card.className = `badge-item${unlocked ? " unlocked" : ""}`;
      card.innerHTML = `<div class="badge-emoji">${b.emoji}</div><strong>${b.name}</strong><small>${b.desc}</small>`;
      grid.appendChild(card);
    });
    $("badgeCount").textContent = `${count} / ${BADGES.length} terbuka`;
  }

  function showView(name) {
    stopMatchTimer();
    stopQuizTimer();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const map = {
      home: "viewHome",
      timeline: "viewTimeline",
      match: "viewMatch",
      quiz: "viewQuiz",
      map: "viewMap",
    };
    $(map[name] || "viewHome").classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (name === "timeline") initTimeline(currentTimelineIdx);
    if (name === "match") initMatch(currentMatchIdx);
    if (name === "map") renderMap(currentMapKey);
    if (name === "home") renderGlobalStats();
  }

  /* ================= TIMELINE ================= */
  function renderTimelineTabs() {
    const row = $("timelineTabs");
    row.innerHTML = "";
    TIMELINE_STAGES.forEach((stage, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn${i === currentTimelineIdx ? " active" : ""}`;
      btn.textContent = stage.label + (state.timelineDone[stage.id] ? " ✅" : "");
      btn.addEventListener("click", () => {
        playSound("click");
        initTimeline(i);
      });
      row.appendChild(btn);
    });
  }

  function initTimeline(idx) {
    currentTimelineIdx = idx;
    const stage = TIMELINE_STAGES[idx];
    tlPlaced = [null, null, null, null, null];
    tlPool = shuffle(stage.events);
    tlSelectedCardId = null;
    $("timelineHintText").textContent = stage.hint;
    $("timelineResult").classList.add("hidden");
    renderTimelineTabs();
    renderTimelineBoard();
  }

  function placeCardInSlot(cardId, slotIndex) {
    const fromPoolIdx = tlPool.findIndex((c) => c.id === cardId);
    const fromSlotIdx = tlPlaced.findIndex((c) => c && c.id === cardId);
    let card = null;

    if (fromPoolIdx !== -1) card = tlPool.splice(fromPoolIdx, 1)[0];
    else if (fromSlotIdx !== -1) {
      card = tlPlaced[fromSlotIdx];
      tlPlaced[fromSlotIdx] = null;
    }
    if (!card) return;

    if (tlPlaced[slotIndex]) tlPool.push(tlPlaced[slotIndex]);
    tlPlaced[slotIndex] = card;
    tlSelectedCardId = null;
    playSound("click");
    renderTimelineBoard();
  }

  function returnSlotToPool(slotIndex) {
    const card = tlPlaced[slotIndex];
    if (!card) return;
    tlPlaced[slotIndex] = null;
    tlPool.push(card);
    tlSelectedCardId = null;
    playSound("click");
    renderTimelineBoard();
  }

  function renderTimelineBoard(marks = null) {
    const slotsEl = $("timelineSlots");
    const poolEl = $("timelinePool");
    slotsEl.innerHTML = "";
    poolEl.innerHTML = "";

    tlPlaced.forEach((card, i) => {
      const slot = document.createElement("div");
      let cls = "timeline-slot";
      if (card) cls += " filled";
      if (marks) cls += marks[i] ? " correct" : " wrong";
      slot.className = cls;

      const num = document.createElement("span");
      num.className = "slot-num";
      num.textContent = String(i + 1);
      slot.appendChild(num);

      if (card) {
        const t = document.createElement("div");
        t.className = "slot-card-title";
        t.textContent = card.title;
        const h = document.createElement("div");
        h.className = "slot-card-hint";
        h.textContent = "Klik untuk kembalikan";
        slot.appendChild(t);
        slot.appendChild(h);
        slot.draggable = true;
        slot.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", card.id));
      } else {
        const empty = document.createElement("div");
        empty.className = "slot-empty-text";
        empty.textContent = tlSelectedCardId ? "Klik untuk pasang di sini" : "Kosong";
        slot.appendChild(empty);
      }

      slot.addEventListener("dragover", (e) => {
        e.preventDefault();
        slot.classList.add("drag-over");
      });
      slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("drag-over");
        const id = e.dataTransfer.getData("text/plain");
        if (id) placeCardInSlot(id, i);
      });
      slot.addEventListener("click", () => {
        if (tlSelectedCardId) placeCardInSlot(tlSelectedCardId, i);
        else if (card) returnSlotToPool(i);
      });

      slotsEl.appendChild(slot);
    });

    if (tlPool.length === 0) {
      const doneNote = document.createElement("div");
      doneNote.style.color = "var(--emerald-dark)";
      doneNote.style.fontWeight = "700";
      doneNote.style.fontSize = "0.9rem";
      doneNote.textContent = "Semua kartu sudah terpasang! Tekan 'Periksa Urutan'.";
      poolEl.appendChild(doneNote);
    }

    tlPool.forEach((card) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `event-card${tlSelectedCardId === card.id ? " selected" : ""}`;
      btn.draggable = true;
      btn.innerHTML = `<strong>${card.title}</strong><small>${card.hint}</small>`;
      btn.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", card.id));
      btn.addEventListener("click", () => {
        playSound("click");
        if (tlSelectedCardId === card.id) {
          const firstEmpty = tlPlaced.findIndex((x) => x === null);
          if (firstEmpty !== -1) placeCardInSlot(card.id, firstEmpty);
          else tlSelectedCardId = null;
        } else {
          tlSelectedCardId = card.id;
          renderTimelineBoard();
        }
      });
      poolEl.appendChild(btn);
    });
  }

  function giveTimelineHint() {
    const stage = TIMELINE_STAGES[currentTimelineIdx];
    const targetIdx = tlPlaced.findIndex((card, i) => !card || card.id !== stage.events[i].id);
    if (targetIdx === -1) {
      showToast("Semua urutan sudah benar! Tekan Periksa Urutan.");
      return;
    }
    const rightCard = stage.events[targetIdx];
    placeCardInSlot(rightCard.id, targetIdx);
    showToast(`💡 Posisi ${targetIdx + 1}: ${rightCard.title}`, "gold");
  }

  function checkTimeline() {
    if (tlPlaced.some((c) => c === null)) {
      playSound("bad");
      showToast("Pasang semua 5 kartu terlebih dahulu ya!");
      return;
    }
    const stage = TIMELINE_STAGES[currentTimelineIdx];
    const marks = tlPlaced.map((c, i) => c.id === stage.events[i].id);
    const correctCount = marks.filter(Boolean).length;
    renderTimelineBoard(marks);

    const banner = $("timelineResult");
    banner.classList.remove("hidden", "success");

    if (correctCount === 5) {
      banner.classList.add("success");
      playSound("win");
      const firstClear = !state.timelineDone[stage.id];
      state.timelineDone[stage.id] = true;
      banner.innerHTML = `<h3>🎉 Hebat! Semua Urutan Benar (5/5)</h3><p>${stage.summary}</p>`;
      addXP(firstClear ? 70 : 25, firstClear ? `Menyelesaikan ${stage.label}` : "Mengulang Garis Waktu");
      renderTimelineTabs();
    } else {
      playSound("bad");
      banner.innerHTML = `<h3>Hampir tepat! (${correctCount}/5 benar)</h3><p>Kotak merah belum di posisi yang pas. Klik kotak merah untuk mengembalikannya, lalu coba urutkan lagi atau tekan Petunjuk!</p>`;
    }
  }

  /* ================= MATCH ================= */
  function stopMatchTimer() {
    if (matchTimerRef) {
      clearInterval(matchTimerRef);
      matchTimerRef = null;
    }
  }

  function renderMatchTabs() {
    const row = $("matchTabs");
    row.innerHTML = "";
    MATCH_SETS.forEach((set, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn${i === currentMatchIdx ? " active" : ""}`;
      btn.textContent = set.label + (state.matchDone[set.id] ? " ✅" : "");
      btn.addEventListener("click", () => {
        playSound("click");
        initMatch(i);
      });
      row.appendChild(btn);
    });
  }

  function initMatch(idx) {
    stopMatchTimer();
    currentMatchIdx = idx;
    const set = MATCH_SETS[idx];
    matchSelectedLeft = null;
    matchSelectedRight = null;
    matchMatchedIds = new Set();
    matchMoves = 0;
    matchSeconds = 0;

    $("matchPairsDone").textContent = `0/${set.pairs.length}`;
    $("matchMoves").textContent = "0";
    $("matchTimer").textContent = "0 dtk";
    $("matchFactBox").classList.add("hidden");
    $("matchResult").classList.add("hidden");
    renderMatchTabs();

    const leftEl = $("matchLeft");
    const rightEl = $("matchRight");
    leftEl.innerHTML = "";
    rightEl.innerHTML = "";

    shuffle(set.pairs).forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-card";
      btn.dataset.id = p.id;
      btn.textContent = p.left;
      btn.addEventListener("click", () => selectMatch("left", p.id, btn));
      leftEl.appendChild(btn);
    });

    shuffle(set.pairs).forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-card";
      btn.dataset.id = p.id;
      btn.textContent = p.right;
      btn.addEventListener("click", () => selectMatch("right", p.id, btn));
      rightEl.appendChild(btn);
    });

    matchTimerRef = setInterval(() => {
      matchSeconds++;
      $("matchTimer").textContent = `${matchSeconds} dtk`;
    }, 1000);
  }

  function selectMatch(side, id, el) {
    if (matchMatchedIds.has(id)) return;
    playSound("click");
    const listId = side === "left" ? "matchLeft" : "matchRight";
    document.querySelectorAll(`#${listId} .match-card`).forEach((c) => c.classList.remove("selected"));
    el.classList.add("selected");

    if (side === "left") matchSelectedLeft = { id, el };
    else matchSelectedRight = { id, el };

    if (matchSelectedLeft && matchSelectedRight) {
      matchMoves++;
      $("matchMoves").textContent = String(matchMoves);
      const set = MATCH_SETS[currentMatchIdx];

      if (matchSelectedLeft.id === matchSelectedRight.id) {
        const pair = set.pairs.find((p) => p.id === id);
        matchMatchedIds.add(pair.id);
        matchSelectedLeft.el.classList.remove("selected");
        matchSelectedRight.el.classList.remove("selected");
        matchSelectedLeft.el.classList.add("matched");
        matchSelectedRight.el.classList.add("matched");
        matchSelectedLeft.el.disabled = true;
        matchSelectedRight.el.disabled = true;
        playSound("good");

        const factBox = $("matchFactBox");
        factBox.classList.remove("hidden");
        factBox.innerHTML = `<strong>✅ Cocok! Tahukah kamu?</strong> ${pair.fact}`;

        $("matchPairsDone").textContent = `${matchMatchedIds.size}/${set.pairs.length}`;
        matchSelectedLeft = null;
        matchSelectedRight = null;

        if (matchMatchedIds.size === set.pairs.length) {
          stopMatchTimer();
          playSound("win");
          const firstClear = !state.matchDone[set.id];
          state.matchDone[set.id] = true;
          const res = $("matchResult");
          res.classList.remove("hidden");
          res.classList.add("success");
          res.innerHTML = `<h3>🎉 Luar Biasa! Semua Pasangan Cocok</h3><p>Diselesaikan dalam <strong>${matchMoves} percobaan</strong> dan <strong>${matchSeconds} detik</strong>.</p>`;
          addXP(firstClear ? 70 : 25, firstClear ? `Menyelesaikan set ${set.label}` : "Mengulang Pasangkan Tokoh");
          renderMatchTabs();
        }
      } else {
        const lEl = matchSelectedLeft.el;
        const rEl = matchSelectedRight.el;
        playSound("bad");
        lEl.classList.add("shake");
        rEl.classList.add("shake");
        matchSelectedLeft = null;
        matchSelectedRight = null;
        setTimeout(() => {
          lEl.classList.remove("selected", "shake");
          rEl.classList.remove("selected", "shake");
        }, 420);
      }
    }
  }

  /* ================= QUIZ ================= */
  function stopQuizTimer() {
    if (quizTimerRef) {
      clearInterval(quizTimerRef);
      quizTimerRef = null;
    }
  }

  function startQuiz() {
    playSound("click");
    const pool = quizTopic === "semua" ? QUIZ_BANK : QUIZ_BANK.filter((q) => q.topic === quizTopic);
    quizQuestions = shuffle(pool).slice(0, Math.min(10, pool.length));
    quizIdx = 0;
    quizScore = 0;
    quizStreak = 0;
    quizCorrectCount = 0;
    fiftyLeft = 1;
    hintLeft = 2;

    $("quizSetup").classList.add("hidden");
    $("quizSummary").classList.add("hidden");
    $("quizPlay").classList.remove("hidden");
    $("quizTimerChip").classList.toggle("hidden", quizMode !== "timed");

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    stopQuizTimer();
    quizAnswered = false;
    const item = quizQuestions[quizIdx];
    const total = quizQuestions.length;

    $("quizCounter").textContent = `Soal ${quizIdx + 1} / ${total}`;
    $("quizProgressFill").style.width = `${Math.round((quizIdx / total) * 100)}%`;
    $("quizScore").textContent = String(quizScore);
    $("quizStreak").textContent = String(quizStreak);
    $("quizTopicTag").textContent = item.tag;
    $("quizQuestion").textContent = item.q;
    $("fiftyLeft").textContent = String(fiftyLeft);
    $("hintLeft").textContent = String(hintLeft);
    $("btnFifty").disabled = fiftyLeft <= 0;
    $("btnQuizHint").disabled = hintLeft <= 0;
    $("quizHintBubble").classList.add("hidden");
    $("quizExplainBox").classList.add("hidden");
    $("btnQuizNext").classList.add("hidden");

    const optsEl = $("quizOptions");
    optsEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    item.opts.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.dataset.idx = String(i);
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${text}</span>`;
      btn.addEventListener("click", () => answerQuiz(i));
      optsEl.appendChild(btn);
    });

    if (quizMode === "timed") {
      quizTimeLeft = 25;
      $("quizTimer").textContent = String(quizTimeLeft);
      quizTimerRef = setInterval(() => {
        quizTimeLeft--;
        $("quizTimer").textContent = String(Math.max(0, quizTimeLeft));
        if (quizTimeLeft <= 0) {
          stopQuizTimer();
          answerQuiz(-1);
        }
      }, 1000);
    }
  }

  function useFiftyFifty() {
    if (quizAnswered || fiftyLeft <= 0) return;
    const item = quizQuestions[quizIdx];
    const wrongIndices = shuffle([0, 1, 2, 3].filter((i) => i !== item.ans)).slice(0, 2);
    document.querySelectorAll("#quizOptions .quiz-opt").forEach((btn) => {
      if (wrongIndices.includes(Number(btn.dataset.idx))) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }
    });
    fiftyLeft--;
    $("fiftyLeft").textContent = String(fiftyLeft);
    $("btnFifty").disabled = true;
    playSound("click");
  }

  function useQuizHint() {
    if (quizAnswered || hintLeft <= 0) return;
    const item = quizQuestions[quizIdx];
    $("quizHintBubble").textContent = `💡 Petunjuk: ${item.hint}`;
    $("quizHintBubble").classList.remove("hidden");
    hintLeft--;
    $("hintLeft").textContent = String(hintLeft);
    $("btnQuizHint").disabled = true;
    playSound("click");
  }

  function answerQuiz(chosenIdx) {
    if (quizAnswered) return;
    quizAnswered = true;
    stopQuizTimer();
    const item = quizQuestions[quizIdx];
    const isCorrect = chosenIdx === item.ans;

    document.querySelectorAll("#quizOptions .quiz-opt").forEach((btn) => {
      const idx = Number(btn.dataset.idx);
      btn.disabled = true;
      if (idx === item.ans) btn.classList.add("correct");
      else if (idx === chosenIdx) btn.classList.add("wrong");
    });

    $("btnFifty").disabled = true;
    $("btnQuizHint").disabled = true;

    const perQ = Math.round(100 / quizQuestions.length);
    if (isCorrect) {
      quizStreak++;
      quizCorrectCount++;
      const bonus = quizStreak >= 3 ? 2 : 0;
      quizScore += perQ + bonus;
      playSound("good");
    } else {
      quizStreak = 0;
      playSound("bad");
    }

    $("quizScore").textContent = String(quizScore);
    $("quizStreak").textContent = String(quizStreak);

    const exp = $("quizExplainBox");
    exp.classList.remove("hidden");
    const statusText = chosenIdx === -1 ? "⏰ Waktu habis!" : isCorrect ? "✅ Jawaban Benar!" : "💡 Belum tepat, yuk pelajari!";
    exp.innerHTML = `<strong>${statusText}</strong> ${item.exp}`;

    const nextBtn = $("btnQuizNext");
    nextBtn.textContent = quizIdx + 1 < quizQuestions.length ? "Soal Berikutnya →" : "Lihat Hasil Kuis 🏆";
    nextBtn.classList.remove("hidden");
  }

  function finishQuiz() {
    stopQuizTimer();
    $("quizPlay").classList.add("hidden");
    const finalScore = Math.min(100, quizScore);
    state.quizPlayed++;
    const isNewBest = state.quizBest === null || finalScore > state.quizBest;
    if (isNewBest) state.quizBest = finalScore;

    const trophy = finalScore >= 80 ? "🏆" : finalScore >= 60 ? "🌟" : "💪";
    const msg =
      finalScore >= 80
        ? "MasyaAllah, kamu menguasai kisah Sunan Gunung Jati!"
        : finalScore >= 60
        ? "Bagus! Sedikit lagi bisa meraih Bintang Kuis!"
        : "Tetap semangat belajar kisah Sunan Gunung Jati, coba lagi yuk!";

    const summary = $("quizSummary");
    summary.classList.remove("hidden");
    summary.innerHTML = `
      <div class="summary-trophy">${trophy}</div>
      <h3>${msg}</h3>
      <p>${isNewBest ? "🎉 Skor terbaik baru tersimpan!" : `Skor terbaikmu saat ini: ${state.quizBest}`}</p>
      <div class="summary-stats">
        <div class="summary-stat"><strong>${finalScore}</strong><span>Skor Akhir</span></div>
        <div class="summary-stat"><strong>${quizCorrectCount}/${quizQuestions.length}</strong><span>Benar</span></div>
        <div class="summary-stat"><strong>+${30 + quizCorrectCount * 8}</strong><span>XP Didapat</span></div>
      </div>
      <div class="action-bar">
        <button class="btn btn-primary" id="btnQuizRetry" type="button">↻ Main Kuis Lagi</button>
        <button class="btn btn-secondary" id="btnQuizToSetup" type="button">⚙️ Ganti Topik</button>
      </div>
    `;
    $("btnQuizRetry").addEventListener("click", startQuiz);
    $("btnQuizToSetup").addEventListener("click", () => {
      summary.classList.add("hidden");
      $("quizSetup").classList.remove("hidden");
    });

    playSound("win");
    addXP(30 + quizCorrectCount * 8, "Menyelesaikan Kuis Sunan Gunung Jati");
  }

  /* ================= MAP ================= */
  function renderMap(mapKey) {
    currentMapKey = mapKey;
    document.querySelectorAll("[data-map]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.map === mapKey);
    });

    const data = MAPS[mapKey];
    const visitedInMap = data.pins.filter((p) => state.mapVisited[p.id]).length;
    $("mapProgressText").textContent = `${data.title} — Dijelajahi: ${visitedInMap} / ${data.pins.length}`;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 600 400");

    const bgRect = document.createElementNS(svgNS, "rect");
    bgRect.setAttribute("width", "600");
    bgRect.setAttribute("height", "400");
    bgRect.setAttribute("fill", mapKey === "ilmu" ? "#a9d6e5" : "#9ed2e3");
    svg.appendChild(bgRect);

    if (mapKey === "ilmu") {
      // Stylized Africa/Arabia on left, Java on right
      const west = document.createElementNS(svgNS, "path");
      west.setAttribute("d", "M0,90 L130,85 L235,160 L220,310 L0,330 Z");
      west.setAttribute("fill", data.bg);
      west.setAttribute("stroke", "#d3b57c");
      west.setAttribute("stroke-width", "3");
      svg.appendChild(west);

      const java = document.createElementNS(svgNS, "path");
      java.setAttribute("d", "M355,215 Q420,175 510,205 Q575,245 565,295 Q490,320 390,295 Q340,265 355,215 Z");
      java.setAttribute("fill", "#cfe8bc");
      java.setAttribute("stroke", "#8eb87b");
      java.setAttribute("stroke-width", "3");
      svg.appendChild(java);

      const route = document.createElementNS(svgNS, "path");
      route.setAttribute("d", "M96,185 Q140,180 186,215 Q260,265 325,255 Q410,305 472,280 Q445,220 405,195");
      route.setAttribute("fill", "none");
      route.setAttribute("stroke", "#0f6b56");
      route.setAttribute("stroke-width", "3.5");
      route.setAttribute("stroke-dasharray", "8 6");
      svg.appendChild(route);

      const lbl = document.createElementNS(svgNS, "text");
      lbl.setAttribute("x", "285");
      lbl.setAttribute("y", "110");
      lbl.setAttribute("fill", "#2c6d82");
      lbl.setAttribute("font-size", "14");
      lbl.setAttribute("font-weight", "700");
      lbl.textContent = "Samudra Hindia";
      svg.appendChild(lbl);
    } else {
      // Stylized West Java coastline
      const jabar = document.createElementNS(svgNS, "path");
      jabar.setAttribute("d", "M45,215 Q95,145 190,172 Q295,190 395,155 Q505,130 570,210 Q560,315 435,320 Q275,335 125,300 Q35,280 45,215 Z");
      jabar.setAttribute("fill", data.bg);
      jabar.setAttribute("stroke", "#8eb87b");
      jabar.setAttribute("stroke-width", "3");
      svg.appendChild(jabar);

      const sea = document.createElementNS(svgNS, "text");
      sea.setAttribute("x", "245");
      sea.setAttribute("y", "95");
      sea.setAttribute("fill", "#2c6d82");
      sea.setAttribute("font-size", "15");
      sea.setAttribute("font-weight", "700");
      sea.textContent = "Laut Jawa";
      svg.appendChild(sea);

      const route = document.createElementNS(svgNS, "path");
      route.setAttribute("d", "M492,162 Q435,190 382,215 Q420,248 446,256 M382,215 Q295,195 205,190 Q155,175 112,175");
      route.setAttribute("fill", "none");
      route.setAttribute("stroke", "#0f6b56");
      route.setAttribute("stroke-width", "3.5");
      route.setAttribute("stroke-dasharray", "8 6");
      svg.appendChild(route);
    }

    data.pins.forEach((pin) => {
      const visited = Boolean(state.mapVisited[pin.id]);
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("class", "map-pin");

      const pulse = document.createElementNS(svgNS, "circle");
      pulse.setAttribute("cx", String(pin.x));
      pulse.setAttribute("cy", String(pin.y));
      pulse.setAttribute("r", "18");
      pulse.setAttribute("fill", visited ? "#16986b" : "#e06447");
      pulse.setAttribute("opacity", "0.35");
      if (!visited) pulse.setAttribute("class", "pin-pulse");
      g.appendChild(pulse);

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", String(pin.x));
      dot.setAttribute("cy", String(pin.y));
      dot.setAttribute("r", "15");
      dot.setAttribute("fill", visited ? "#0f6b56" : "#d99b26");
      dot.setAttribute("stroke", "#ffffff");
      dot.setAttribute("stroke-width", "3");
      g.appendChild(dot);

      const ico = document.createElementNS(svgNS, "text");
      ico.setAttribute("x", String(pin.x));
      ico.setAttribute("y", String(pin.y + 5));
      ico.setAttribute("text-anchor", "middle");
      ico.setAttribute("font-size", "14");
      ico.textContent = pin.emoji;
      g.appendChild(ico);

      const w = Math.max(70, pin.label.length * 6.8 + 16);
      const lblBg = document.createElementNS(svgNS, "rect");
      lblBg.setAttribute("x", String(pin.x - w / 2));
      lblBg.setAttribute("y", String(pin.y + 21));
      lblBg.setAttribute("width", String(w));
      lblBg.setAttribute("height", "22");
      lblBg.setAttribute("rx", "11");
      lblBg.setAttribute("fill", "rgba(23, 52, 89, 0.9)");
      g.appendChild(lblBg);

      const lbl = document.createElementNS(svgNS, "text");
      lbl.setAttribute("x", String(pin.x));
      lbl.setAttribute("y", String(pin.y + 36));
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("fill", "#ffffff");
      lbl.setAttribute("font-size", "11");
      lbl.setAttribute("font-weight", "700");
      lbl.textContent = pin.label;
      g.appendChild(lbl);

      g.addEventListener("click", () => openMapStory(pin));
      svg.appendChild(g);
    });

    const wrap = $("mapSvgWrap");
    wrap.innerHTML = "";
    wrap.appendChild(svg);
  }

  function openMapStory(pin) {
    playSound("good");
    const firstVisit = !state.mapVisited[pin.id];
    if (firstVisit) {
      state.mapVisited[pin.id] = true;
      addXP(20, `Menjelajahi ${pin.label}`);
      renderMap(currentMapKey);
    }
    $("mapStoryPanel").innerHTML = `
      <div class="story-card-head">
        <div class="story-emoji">${pin.emoji}</div>
        <div>
          <h3>${pin.label}</h3>
          <small>${pin.era}</small>
        </div>
      </div>
      <p class="story-body">${pin.story}</p>
      <div class="story-value">✨ ${pin.value}</div>
    `;
  }

  /* ================= MODALS ================= */
  function openNameModal() {
    $("nameInput").value = state.playerName;
    $("nameModal").classList.remove("hidden");
    setTimeout(() => $("nameInput").focus(), 40);
  }

  function saveName() {
    const val = $("nameInput").value.trim();
    if (val) {
      state.playerName = val.slice(0, 28);
      saveState();
      renderGlobalStats();
      showToast(`Nama disimpan: ${state.playerName}`);
    }
    $("nameModal").classList.add("hidden");
  }

  function openCertModal() {
    const { current } = getRank(state.xp);
    $("certName").textContent = state.playerName;
    $("certLevel").textContent = `Lv. ${current.lv}`;
    $("certXp").textContent = `${state.xp} XP`;
    $("certQuizBest").textContent = state.quizBest === null ? "-" : `${state.quizBest}`;
    const earned = BADGES.filter((b) => state.badges[b.id]);
    $("certBadges").textContent = `${earned.length}/${BADGES.length}`;

    const list = $("certBadgeList");
    list.innerHTML = "";
    if (earned.length === 0) {
      const chip = document.createElement("span");
      chip.className = "cert-badge-chip";
      chip.textContent = "Ayo main untuk mengumpulkan lencana pertamamu!";
      list.appendChild(chip);
    } else {
      earned.forEach((b) => {
        const chip = document.createElement("span");
        chip.className = "cert-badge-chip";
        chip.textContent = `${b.emoji} ${b.name}`;
        list.appendChild(chip);
      });
    }

    const today = new Date();
    $("certDate").textContent = `Tanggal cetak: ${today.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}`;
    $("certModal").classList.remove("hidden");
  }

  /* ================= EVENTS ================= */
  function bindEvents() {
    $("btnHome").addEventListener("click", () => {
      playSound("click");
      showView("home");
    });

    document.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSound("click");
        showView(btn.dataset.go);
      });
    });

    $("btnSound").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState();
      renderGlobalStats();
      if (state.soundOn) playSound("click");
    });

    $("btnEditName").addEventListener("click", openNameModal);
    $("btnNameCancel").addEventListener("click", () => $("nameModal").classList.add("hidden"));
    $("btnNameSave").addEventListener("click", saveName);
    $("nameInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveName();
    });

    $("btnCert").addEventListener("click", openCertModal);
    $("btnCertClose").addEventListener("click", () => $("certModal").classList.add("hidden"));
    $("btnCertPrint").addEventListener("click", () => window.print());
    $("btnResetProgress").addEventListener("click", () => {
      if (confirm("Yakin ingin mengulang semua progres, XP, dan lencana dari awal?")) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        renderGlobalStats();
        $("certModal").classList.add("hidden");
        showToast("Progres berhasil direset.");
      }
    });

    $("btnTimelineHint").addEventListener("click", giveTimelineHint);
    $("btnTimelineReset").addEventListener("click", () => {
      playSound("click");
      initTimeline(currentTimelineIdx);
    });
    $("btnTimelineCheck").addEventListener("click", checkTimeline);

    $("btnMatchReset").addEventListener("click", () => {
      playSound("click");
      initMatch(currentMatchIdx);
    });

    document.querySelectorAll("#quizTopicGroup .pill-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#quizTopicGroup .pill-choice").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        quizTopic = btn.dataset.topic;
        playSound("click");
      });
    });
    document.querySelectorAll("#quizTimerGroup .pill-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#quizTimerGroup .pill-choice").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        quizMode = btn.dataset.mode;
        playSound("click");
      });
    });
    $("btnQuizStart").addEventListener("click", startQuiz);
    $("btnFifty").addEventListener("click", useFiftyFifty);
    $("btnQuizHint").addEventListener("click", useQuizHint);
    $("btnQuizNext").addEventListener("click", () => {
      playSound("click");
      if (quizIdx + 1 < quizQuestions.length) {
        quizIdx++;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });

    document.querySelectorAll("[data-map]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSound("click");
        renderMap(btn.dataset.map);
      });
    });
  }

  bindEvents();
  checkBadges();
  renderGlobalStats();
})();
