(() => {
  "use strict";

  const STORAGE_KEY = "jejak_cahaya_ski_v1";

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
    { min: 220, lv: 3, title: "Pelajar Teladan" },
    { min: 360, lv: 4, title: "Penjelajah Sejarah" },
    { min: 520, lv: 5, title: "Sahabat Cilik SKI" },
    { min: 720, lv: 6, title: "Juara Jejak Cahaya" },
  ];

  const BADGES = [
    { id: "first_step", emoji: "🌱", name: "Langkah Pertama", desc: "Selesaikan 1 mode permainan" },
    { id: "timeline_master", emoji: "⏳", name: "Ahli Waktu", desc: "Selesaikan 1 babak Garis Waktu" },
    { id: "match_sharp", emoji: "🃏", name: "Ingatan Tajam", desc: "Selesaikan 1 set Pasangkan" },
    { id: "quiz_star", emoji: "🌟", name: "Bintang Kuis", desc: "Raih skor minimal 80 di Kuis" },
    { id: "map_explorer", emoji: "🗺️", name: "Penjelajah Peta", desc: "Kunjungi semua 10 titik peta" },
    { id: "xp_collector", emoji: "🏆", name: "Kolektor Cahaya", desc: "Kumpulkan 500 XP" },
  ];

  const TIMELINE_STAGES = [
    {
      id: "nabi",
      label: "Babak 1: Masa Kenabian",
      hint: "Mulai dari peristiwa kelahiran Nabi Muhammad SAW di Makkah hingga hijrah ke Madinah.",
      summary: "Dari Tahun Gajah hingga Hijrah (622 M), Rasulullah berdakwah dengan sabar, jujur, dan penuh kasih sayang.",
      events: [
        { id: "n1", title: "Kelahiran di Tahun Gajah", hint: "± 570 M · Makkah" },
        { id: "n2", title: "Wafatnya Ibunda Aminah", hint: "Usia Nabi 6 tahun" },
        { id: "n3", title: "Wahyu Pertama di Gua Hira", hint: "Usia Nabi 40 tahun" },
        { id: "n4", title: "Dakwah Terang-terangan", hint: "Bukit Shafa, Makkah" },
        { id: "n5", title: "Hijrah ke Madinah", hint: "Tahun 622 M" },
      ],
    },
    {
      id: "madinah",
      label: "Babak 2: Madinah & Khulafaur Rasyidin",
      hint: "Urutkan mulai dari pembangunan Masjid Nabawi hingga kepemimpinan Khalifah Umar bin Khattab.",
      summary: "Di Madinah, umat Islam membangun persaudaraan kuat, lalu dilanjutkan kepemimpinan adil Khulafaur Rasyidin.",
      events: [
        { id: "m1", title: "Membangun Masjid Nabawi", hint: "Pusat ibadah di Madinah" },
        { id: "m2", title: "Perjanjian Hudaibiyah", hint: "Perjanjian damai (6 H)" },
        { id: "m3", title: "Fathu Makkah", hint: "Pembebasan kota Makkah (8 H)" },
        { id: "m4", title: "Khilafah Abu Bakar Ash-Shiddiq", hint: "Khalifah pertama" },
        { id: "m5", title: "Khilafah Umar bin Khattab", hint: "Menetapkan kalender Hijriah" },
      ],
    },
    {
      id: "wali",
      label: "Babak 3: Wali Songo di Nusantara",
      hint: "Urutkan dari generasi paling awal (Sunan Gresik) hingga penyebar Islam di Jawa Barat (Sunan Gunung Jati).",
      summary: "Wali Songo menyebarkan Islam di tanah Jawa secara damai melalui pendidikan, budaya, dan keteladanan akhlak.",
      events: [
        { id: "w1", title: "Sunan Gresik (Maulana Malik Ibrahim)", hint: "Pelopor awal di Jawa Timur" },
        { id: "w2", title: "Sunan Ampel (Raden Rahmat)", hint: "Pesantren Ampel Denta" },
        { id: "w3", title: "Sunan Bonang", hint: "Dakwah lewat gamelan" },
        { id: "w4", title: "Sunan Kalijaga", hint: "Dakwah lewat wayang kulit" },
        { id: "w5", title: "Sunan Gunung Jati", hint: "Dakwah di wilayah Cirebon" },
      ],
    },
  ];

  const MATCH_SETS = [
    {
      id: "sahabat",
      label: "Sahabat & Khalifah",
      pairs: [
        { id: "s1", left: "Abu Bakar Ash-Shiddiq", right: "Khalifah pertama yang selalu membenarkan Nabi", fact: "Beliau bergelar Ash-Shiddiq karena menjadi orang pertama yang mempercayai peristiwa Isra Mi'raj." },
        { id: "s2", left: "Umar bin Khattab", right: "Bergelar Al-Faruq & penetap kalender Hijriah", fact: "Al-Faruq artinya pembeda antara yang benar (haq) dan yang salah (batil)." },
        { id: "s3", left: "Utsman bin Affan", right: "Bergelar Dzunnurain & penyempurna mushaf Al-Qur'an", fact: "Dzunnurain berarti pemilik dua cahaya karena menikahi dua putri Rasulullah." },
        { id: "s4", left: "Ali bin Abi Thalib", right: "Sepupu Nabi & dijuluki Gerbang Ilmu", fact: "Ali termasuk golongan anak-anak pertama yang masuk Islam dan sangat pemberani." },
        { id: "s5", left: "Bilal bin Rabah", right: "Muazin pertama dalam sejarah Islam", fact: "Suara merdu Bilal mengumandangkan azan pertama kali di Masjid Nabawi." },
        { id: "s6", left: "Khadijah binti Khuwailid", right: "Istri pertama & pendukung utama dakwah awal", fact: "Beliau menenangkan hati Rasulullah saat pertama kali menerima wahyu di Gua Hira." },
      ],
    },
    {
      id: "walisongo",
      label: "Wali Songo",
      pairs: [
        { id: "ws1", left: "Sunan Gresik", right: "Berdakwah pertama di Gresik & ahli pengobatan", fact: "Nama aslinya Maulana Malik Ibrahim dan dikenal sebagai bapak para Wali Songo." },
        { id: "ws2", left: "Sunan Ampel", right: "Mendirikan Pesantren Ampel Denta & ajaran Moh Limo", fact: "Moh Limo mengajak masyarakat menjauhi lima kebiasaan buruk agar hidup mulia." },
        { id: "ws3", left: "Sunan Kalijaga", right: "Menyebarkan Islam melalui seni wayang kulit", fact: "Sunan Kalijaga memasukkan nilai budi pekerti Islam ke dalam cerita rakyat." },
        { id: "ws4", left: "Sunan Kudus", right: "Membangun Menara Kudus yang berarsitektur unik", fact: "Beliau sangat menghormati tradisi dan toleransi masyarakat sekitar." },
        { id: "ws5", left: "Sunan Bonang", right: "Berdakwah lewat musik gamelan & syair Tombo Ati", fact: "Seni musik digunakan agar pesan kebaikan mudah diingat oleh masyarakat." },
        { id: "ws6", left: "Sunan Muria", right: "Berdakwah di daerah pedesaan lereng Gunung Muria", fact: "Sunan Muria dekat dengan petani, pedagang, dan masyarakat kecil." },
      ],
    },
    {
      id: "tempat",
      label: "Tempat Bersejarah",
      pairs: [
        { id: "t1", left: "Gua Hira", right: "Tempat turunnya wahyu pertama QS. Al-Alaq 1–5", fact: "Gua Hira terletak di lereng Jabal Nur tidak jauh dari kota Makkah." },
        { id: "t2", left: "Gua Tsur", right: "Tempat berlindung Nabi & Abu Bakar saat hijrah", fact: "Di sini Allah melindungi mereka ketika kaum Quraisy mengejar ke Madinah." },
        { id: "t3", left: "Masjid Quba", right: "Masjid pertama yang dibangun saat tiba di Madinah", fact: "Masjid Quba didirikan sebelum Rasulullah memasuki pusat kota Madinah." },
        { id: "t4", left: "Masjid Nabawi", right: "Masjid utama & pusat kegiatan umat Islam di Madinah", fact: "Selain tempat ibadah, Masjid Nabawi juga menjadi tempat belajar dan musyawarah." },
        { id: "t5", left: "Masjidil Haram", right: "Tempat berdirinya Ka'bah sebagai kiblat umat Islam", fact: "Setiap hari umat Islam di seluruh dunia menghadap ke arah Ka'bah saat salat." },
        { id: "t6", left: "Yatsrib", right: "Nama lama kota Madinah sebelum hijrah Nabi", fact: "Setelah hijrah, Yatsrib berubah nama menjadi Madinatul Munawwarah (kota bercahaya)." },
      ],
    },
  ];

  const QUIZ_BANK = [
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Nabi Muhammad SAW lahir di kota Makkah pada tahun yang disebut...", opts: ["Tahun Gajah", "Tahun Unta", "Tahun Hijriah", "Tahun Damai"], ans: 0, hint: "Saat itu pasukan bergajah Abrahah datang menuju Ka'bah.", exp: "Nabi Muhammad SAW lahir pada Tahun Gajah (sekitar 570 M), bertepatan dengan gagalnya serangan pasukan bergajah pimpinan Abrahah." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Siapakah nama ibu kandung Nabi Muhammad SAW?", opts: ["Khadijah", "Aminah binti Wahb", "Halimah Sa'diyah", "Fatimah"], ans: 1, hint: "Beliau wafat saat Nabi berusia 6 tahun.", exp: "Ibunda Nabi adalah Aminah binti Wahb, sedangkan Halimah Sa'diyah adalah ibu susunya." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Sebelum diangkat menjadi rasul, penduduk Makkah memberi gelar 'Al-Amin' kepada Nabi karena beliau...", opts: ["Sangat kaya raya", "Pandai berdagang", "Dapat dipercaya dan jujur", "Paling kuat berlari"], ans: 2, hint: "Gelar ini berhubungan dengan sifat jujur.", exp: "Al-Amin berarti 'orang yang dapat dipercaya'. Kejujuran Nabi menjadi teladan sejak muda." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Di manakah Nabi Muhammad SAW menerima wahyu pertama?", opts: ["Gua Tsur", "Gua Hira", "Masjid Quba", "Bukit Uhud"], ans: 1, hint: "Terletak di atas Jabal Nur, Makkah.", exp: "Wahyu pertama turun di Gua Hira melalui Malaikat Jibril ketika Rasulullah berusia 40 tahun." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Surah apa yang pertama kali diturunkan kepada Nabi Muhammad SAW?", opts: ["QS. Al-Fatihah 1–7", "QS. Al-Ikhlas 1–4", "QS. Al-Alaq 1–5", "QS. Al-Falaq 1–5"], ans: 2, hint: "Ayat pertamanya berbunyi 'Iqra' (bacalah!).", exp: "Wahyu pertama adalah QS. Al-Alaq ayat 1–5 yang dimulai dengan perintah membaca." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Perintah salat lima waktu diterima Rasulullah SAW pada peristiwa...", opts: ["Fathu Makkah", "Isra Mi'raj", "Hijrah ke Habasyah", "Perjanjian Hudaibiyah"], ans: 1, hint: "Perjalanan malam dari Masjidil Haram ke Masjidil Aqsa lalu ke Sidratul Muntaha.", exp: "Dalam peristiwa Isra Mi'raj, Allah SWT menurunkan perintah salat lima waktu sehari semalam." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Kota tujuan hijrah Nabi Muhammad SAW pada tahun 622 M sebelum bernama Madinah disebut...", opts: ["Thaif", "Yatsrib", "Kairo", "Damaskus"], ans: 1, hint: "Namanya diawali huruf Y.", exp: "Sebelum hijrah, kota Madinah bernama Yatsrib. Penduduknya menyambut Rasulullah dengan penuh suka cita." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Siapakah sahabat yang menemani Nabi Muhammad SAW bersembunyi di Gua Tsur saat hijrah?", opts: ["Umar bin Khattab", "Ali bin Abi Thalib", "Abu Bakar Ash-Shiddiq", "Zaid bin Tsabit"], ans: 2, hint: "Beliau kelak menjadi khalifah pertama.", exp: "Abu Bakar Ash-Shiddiq dengan setia menemani Rasulullah dalam perjalanan hijrah ke Madinah." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Penduduk asli Madinah yang menolong kaum pendatang (Muhajirin) disebut kaum...", opts: ["Quraisy", "Anshar", "Khazraj saja", "Badui"], ans: 1, hint: "Artinya adalah 'para penolong'.", exp: "Rasulullah mempersaudarakan kaum Muhajirin (pendatang dari Makkah) dan kaum Anshar (penolong di Madinah)." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Masjid pertama yang dibangun Rasulullah SAW ketika baru tiba di pinggiran kota Madinah adalah...", opts: ["Masjidil Aqsa", "Masjid Quba", "Masjid Istiqlal", "Masjid Al-Haram"], ans: 1, hint: "Namanya terdiri dari 4 huruf, diawali huruf Q.", exp: "Masjid Quba adalah masjid pertama yang dibangun oleh Rasulullah SAW dalam sejarah Islam." },
    { topic: "nabi", tag: "Kisah Nabi Muhammad", q: "Saat peristiwa Fathu Makkah (pembebasan Makkah), sikap Rasulullah terhadap penduduk yang dulu memusuhinya adalah...", opts: ["Membalas dengan marah", "Mengusir semuanya", "Memaafkan mereka", "Memberi denda besar"], ans: 2, hint: "Beliau menunjukkan akhlak yang sangat mulia.", exp: "Rasulullah SAW memaafkan penduduk Makkah dan melarang tindakan balas dendam." },
    { topic: "khalifah", tag: "Khulafaur Rasyidin", q: "Siapakah urutan pertama dari Khulafaur Rasyidin?", opts: ["Umar bin Khattab", "Abu Bakar Ash-Shiddiq", "Utsman bin Affan", "Ali bin Abi Thalib"], ans: 1, hint: "Sahabat terdekat Nabi saat hijrah.", exp: "Urutan Khulafaur Rasyidin: Abu Bakar, Umar, Utsman, dan Ali." },
    { topic: "khalifah", tag: "Khulafaur Rasyidin", q: "Khalifah yang menetapkan tahun Hijriah sebagai penanggalan umat Islam adalah...", opts: ["Abu Bakar Ash-Shiddiq", "Umar bin Khattab", "Utsman bin Affan", "Ali bin Abi Thalib"], ans: 1, hint: "Khalifah kedua yang bergelar Al-Faruq.", exp: "Umar bin Khattab menetapkan awal kalender Hijriah dimulai dari peristiwa hijrah Nabi ke Madinah." },
    { topic: "khalifah", tag: "Khulafaur Rasyidin", q: "Khalifah ketiga yang berjasa menyalin dan menyeragamkan mushaf Al-Qur'an adalah...", opts: ["Utsman bin Affan", "Abu Bakar Ash-Shiddiq", "Bilal bin Rabah", "Ali bin Abi Thalib"], ans: 0, hint: "Bergelar Dzunnurain (pemilik dua cahaya).", exp: "Mushaf yang diseragamkan pada masa beliau dikenal sebagai Mushaf Utsmani." },
    { topic: "khalifah", tag: "Khulafaur Rasyidin", q: "Siapakah khalifah keempat sekaligus sepupu dan menantu Nabi Muhammad SAW?", opts: ["Umar bin Khattab", "Muawiyah", "Ali bin Abi Thalib", "Khalid bin Walid"], ans: 2, hint: "Beliau dijuluki 'Gerbang Ilmu'.", exp: "Ali bin Abi Thalib terkenal cerdas, sederhana, dan sangat berani membela kebenaran." },
    { topic: "wali", tag: "Wali Songo", q: "Siapakah wali yang dijuluki Bapak Wali Songo dan berdakwah pertama kali di Gresik?", opts: ["Sunan Muria", "Sunan Gresik (Maulana Malik Ibrahim)", "Sunan Kudus", "Sunan Kalijaga"], ans: 1, hint: "Namanya sama dengan nama kabupaten di Jawa Timur.", exp: "Maulana Malik Ibrahim (Sunan Gresik) dikenal sebagai pelopor awal penyebaran Islam di tanah Jawa." },
    { topic: "wali", tag: "Wali Songo", q: "Wali Songo yang terkenal berdakwah menggunakan kesenian wayang kulit adalah...", opts: ["Sunan Kalijaga", "Sunan Ampel", "Sunan Gresik", "Sunan Gunung Jati"], ans: 0, hint: "Nama aslinya Raden Said.", exp: "Sunan Kalijaga menyisipkan pesan moral dan ajaran Islam melalui pertunjukan wayang kulit agar mudah diterima." },
    { topic: "wali", tag: "Wali Songo", q: "Sunan Ampel mendirikan pesantren terkenal di Surabaya yang bernama Pesantren...", opts: ["Tebuireng", "Ampel Denta", "Gontor", "Lirboyo"], ans: 1, hint: "Diawali kata 'Ampel'.", exp: "Pesantren Ampel Denta melahirkan banyak tokoh pendakwah Islam hebat di Nusantara." },
    { topic: "wali", tag: "Wali Songo", q: "Ajaran Sunan Kudus yang paling patut kita contoh saat hidup bersama teman berbeda keyakinan adalah...", opts: ["Saling mengejek", "Sikap toleransi dan saling menghormati", "Tidak mau bergaul", "Memaksakan kehendak"], ans: 1, hint: "Menghargai tradisi dan kerukunan bersama.", exp: "Sunan Kudus mengajarkan toleransi yang tinggi sehingga dakwah Islam berjalan damai." },
    { topic: "wali", tag: "Wali Songo", q: "Salah satu tembang nasihat yang sering dikaitkan dengan dakwah Sunan Bonang adalah...", opts: ["Tombo Ati", "Gundul Pacul", "Apuse", "Yamko Rambe"], ans: 0, hint: "Artinya 'obat hati'.", exp: "Sunan Bonang banyak menggunakan gamelan dan tembang berisi nasihat kebaikan dalam berdakwah." },
  ];

  const MAPS = {
    hijrah: {
      title: "Jejak Hijrah & Dakwah Nabi",
      bg: "#f5e3be",
      pins: [
        { id: "h_makkah", x: 350, y: 270, label: "Makkah", emoji: "🕋", era: "570–622 M", story: "Di kota Makkah berdiri Ka'bah dan menjadi tempat kelahiran Nabi Muhammad SAW. Di sinilah beliau menerima tugas kenabian dan memulai dakwah dengan penuh kesabaran.", value: "Hikmah: Tetap jujur dan sabar walau menghadapi kesulitan." },
        { id: "h_hira", x: 425, y: 218, label: "Gua Hira", emoji: "⛰️", era: "610 M", story: "Gua Hira terletak di Jabal Nur. Pada usia 40 tahun, Malaikat Jibril datang membawa wahyu pertama (QS. Al-Alaq 1–5) yang memerintahkan umat manusia untuk membaca dan belajar.", value: "Hikmah: Rajin membaca dan gemar menuntut ilmu." },
        { id: "h_habasyah", x: 145, y: 315, label: "Habasyah", emoji: "⛵", era: "615 M", story: "Saat kaum muslimin awal mengalami tekanan di Makkah, Rasulullah mengizinkan sebagian sahabat hijrah ke Habasyah (sekarang Ethiopia) yang dipimpin Raja Najasyi yang adil.", value: "Hikmah: Pemimpin yang adil melindungi semua rakyatnya." },
        { id: "h_tsur", x: 322, y: 336, label: "Gua Tsur", emoji: "🕊️", era: "622 M", story: "Dalam perjalanan hijrah ke Madinah, Nabi Muhammad SAW dan Abu Bakar Ash-Shiddiq bersembunyi di Gua Tsur selama tiga hari untuk menyelamatkan diri dari kejaran musuh.", value: "Hikmah: Berusaha maksimal lalu bertawakal kepada Allah." },
        { id: "h_madinah", x: 295, y: 120, label: "Madinah", emoji: "🕌", era: "622–632 M", story: "Dahulu bernama Yatsrib. Di sini Rasulullah membangun Masjid Quba, Masjid Nabawi, dan mempersaudarakan kaum Muhajirin dengan Anshar hingga masyarakat hidup rukun dan maju.", value: "Hikmah: Persaudaraan dan saling tolong-menolong membuat kita kuat." },
      ],
    },
    wali: {
      title: "Jejak Dakwah Wali Songo",
      bg: "#d7ecc8",
      pins: [
        { id: "w_cirebon", x: 132, y: 215, label: "Cirebon", emoji: "👑", era: "Sunan Gunung Jati", story: "Sunan Gunung Jati (Syarif Hidayatullah) menyebarkan Islam di wilayah Jawa Barat, terutama Cirebon dan Banten, sambil memajukan perdagangan dan kesejahteraan rakyat.", value: "Hikmah: Pemimpin yang baik mengutamakan kesejahteraan rakyat." },
        { id: "w_demak", x: 256, y: 192, label: "Demak", emoji: "🎭", era: "Sunan Kalijaga", story: "Sunan Kalijaga dikenal berdakwah di wilayah Demak dan sekitarnya melalui kesenian wayang kulit, tembang, dan pembangunan Masjid Agung Demak.", value: "Hikmah: Sampaikan kebaikan dengan cara yang ramah dan kreatif." },
        { id: "w_kudus", x: 318, y: 162, label: "Kudus", emoji: "🗼", era: "Sunan Kudus", story: "Sunan Kudus membangun Menara Kudus yang memadukan arsitektur Islam dan budaya lokal. Beliau sangat menjaga toleransi antarwarga.", value: "Hikmah: Hormati perbedaan agar tercipta kerukunan." },
        { id: "w_gresik", x: 432, y: 175, label: "Gresik", emoji: "🌿", era: "Sunan Gresik", story: "Maulana Malik Ibrahim (Sunan Gresik) adalah pelopor awal dakwah Islam di Jawa Timur. Beliau dikenal ramah, membantu pertanian, dan mengobati warga yang sakit.", value: "Hikmah: Ilmu dan kebaikan harus bermanfaat bagi sesama." },
        { id: "w_ampel", x: 486, y: 224, label: "Surabaya (Ampel)", emoji: "📚", era: "Sunan Ampel", story: "Sunan Ampel (Raden Rahmat) mendirikan Pesantren Ampel Denta di Surabaya dan mengajarkan 'Moh Limo' agar masyarakat menjauhi kebiasaan buruk.", value: "Hikmah: Menjaga akhlak mulia dimulai dari kebiasaan sehari-hari." },
      ],
    },
  };

  let state = loadState();
  let audioCtx = null;

  // Timeline runtime state
  let currentTimelineIdx = 0;
  let tlPlaced = [null, null, null, null, null];
  let tlPool = [];
  let tlSelectedCardId = null;

  // Match runtime state
  let currentMatchIdx = 0;
  let matchSelectedLeft = null;
  let matchSelectedRight = null;
  let matchMatchedIds = new Set();
  let matchMoves = 0;
  let matchSeconds = 0;
  let matchTimerRef = null;

  // Quiz runtime state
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

  // Map runtime state
  let currentMapKey = "hijrah";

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
      // ignore quota errors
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
    const target = $(map[name] || "viewHome");
    target.classList.add("active");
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
      const doneMark = state.timelineDone[stage.id] ? " ✅" : "";
      btn.textContent = stage.label + doneMark;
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

    if (fromPoolIdx !== -1) {
      card = tlPool.splice(fromPoolIdx, 1)[0];
    } else if (fromSlotIdx !== -1) {
      card = tlPlaced[fromSlotIdx];
      tlPlaced[fromSlotIdx] = null;
    }
    if (!card) return;

    if (tlPlaced[slotIndex]) {
      tlPool.push(tlPlaced[slotIndex]);
    }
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
        slot.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", card.id);
        });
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
        if (tlSelectedCardId) {
          placeCardInSlot(tlSelectedCardId, i);
        } else if (card) {
          returnSlotToPool(i);
        }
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
      btn.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", card.id);
      });
      btn.addEventListener("click", () => {
        playSound("click");
        if (tlSelectedCardId === card.id) {
          // auto-place into first empty slot for quick play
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

    const leftOrder = shuffle(set.pairs);
    const rightOrder = shuffle(set.pairs);

    const leftEl = $("matchLeft");
    const rightEl = $("matchRight");
    leftEl.innerHTML = "";
    rightEl.innerHTML = "";

    leftOrder.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-card";
      btn.dataset.id = p.id;
      btn.textContent = p.left;
      btn.addEventListener("click", () => selectMatch("left", p.id, btn));
      leftEl.appendChild(btn);
    });

    rightOrder.forEach((p) => {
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
    const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
    quizQuestions = chosen;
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
        ? "MasyaAllah, pengetahuan SKI kamu hebat sekali!"
        : finalScore >= 60
        ? "Bagus! Sedikit lagi bisa meraih Bintang Kuis!"
        : "Tetap semangat belajar sejarah Islam, coba lagi yuk!";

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
    addXP(30 + quizCorrectCount * 8, `Menyelesaikan Kuis Cerdas SKI`);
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

    // Background water / land
    const bgRect = document.createElementNS(svgNS, "rect");
    bgRect.setAttribute("width", "600");
    bgRect.setAttribute("height", "400");
    bgRect.setAttribute("fill", mapKey === "hijrah" ? "#b7dce7" : "#9ed2e3");
    svg.appendChild(bgRect);

    // Stylized landmass
    const land = document.createElementNS(svgNS, "path");
    if (mapKey === "hijrah") {
      land.setAttribute("d", "M0,0 L215,0 L265,180 L235,400 L0,400 Z");
      land.setAttribute("fill", "#eed7a7");
      svg.appendChild(land);

      const arab = document.createElementNS(svgNS, "path");
      arab.setAttribute("d", "M280,0 L600,0 L600,400 L300,400 L250,240 L270,90 Z");
      arab.setAttribute("fill", data.bg);
      svg.appendChild(arab);

      // Route dashed line
      const route = document.createElementNS(svgNS, "path");
      route.setAttribute("d", "M350,270 Q340,320 322,336 Q268,260 295,120");
      route.setAttribute("fill", "none");
      route.setAttribute("stroke", "#0f6b56");
      route.setAttribute("stroke-width", "3.5");
      route.setAttribute("stroke-dasharray", "8 6");
      svg.appendChild(route);

      const seaLbl = document.createElementNS(svgNS, "text");
      seaLbl.setAttribute("x", "225");
      seaLbl.setAttribute("y", "265");
      seaLbl.setAttribute("fill", "#357087");
      seaLbl.setAttribute("font-size", "13");
      seaLbl.setAttribute("font-weight", "700");
      seaLbl.setAttribute("transform", "rotate(-75 225 265)");
      seaLbl.textContent = "Laut Merah";
      svg.appendChild(seaLbl);
    } else {
      const java = document.createElementNS(svgNS, "path");
      java.setAttribute("d", "M30,225 Q110,170 230,176 Q340,140 465,168 Q545,190 578,242 Q550,285 450,275 Q330,285 215,268 Q95,280 30,245 Z");
      java.setAttribute("fill", data.bg);
      java.setAttribute("stroke", "#8eb87b");
      java.setAttribute("stroke-width", "3");
      svg.appendChild(java);

      const sea = document.createElementNS(svgNS, "text");
      sea.setAttribute("x", "260");
      sea.setAttribute("y", "105");
      sea.setAttribute("fill", "#2c6d82");
      sea.setAttribute("font-size", "15");
      sea.setAttribute("font-weight", "700");
      sea.textContent = "Laut Jawa";
      svg.appendChild(sea);

      const route = document.createElementNS(svgNS, "path");
      route.setAttribute("d", "M486,224 Q462,190 432,175 Q375,155 318,162 Q280,178 256,192 Q195,205 132,215");
      route.setAttribute("fill", "none");
      route.setAttribute("stroke", "#0f6b56");
      route.setAttribute("stroke-width", "3.5");
      route.setAttribute("stroke-dasharray", "8 6");
      svg.appendChild(route);
    }

    // Pins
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

      const lblBg = document.createElementNS(svgNS, "rect");
      const w = Math.max(66, pin.label.length * 7.5 + 14);
      lblBg.setAttribute("x", String(pin.x - w / 2));
      lblBg.setAttribute("y", String(pin.y + 21));
      lblBg.setAttribute("width", String(w));
      lblBg.setAttribute("height", "22");
      lblBg.setAttribute("rx", "11");
      lblBg.setAttribute("fill", "rgba(23, 52, 89, 0.88)");
      g.appendChild(lblBg);

      const lbl = document.createElementNS(svgNS, "text");
      lbl.setAttribute("x", String(pin.x));
      lbl.setAttribute("y", String(pin.y + 36));
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("fill", "#ffffff");
      lbl.setAttribute("font-size", "11.5");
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
    const panel = $("mapStoryPanel");
    panel.innerHTML = `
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

    // Timeline controls
    $("btnTimelineHint").addEventListener("click", giveTimelineHint);
    $("btnTimelineReset").addEventListener("click", () => {
      playSound("click");
      initTimeline(currentTimelineIdx);
    });
    $("btnTimelineCheck").addEventListener("click", checkTimeline);

    // Match controls
    $("btnMatchReset").addEventListener("click", () => {
      playSound("click");
      initMatch(currentMatchIdx);
    });

    // Quiz controls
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

    // Map tabs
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
