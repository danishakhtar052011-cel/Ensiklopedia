import { QuizQuestion, Flashcard, Badge } from '../types';

export const SCIENCE_QUESTIONS: QuizQuestion[] = [
  // --- BIOLOGI ---
  {
    id: 'bio_1',
    category: 'biologi',
    difficulty: 'mudah',
    question: 'Proses pengubahan energi cahaya matahari menjadi energi kimia oleh tumbuhan disebut...',
    options: ['Respirasi', 'Fotosintesis', 'Transpirasi', 'Fermentasi'],
    correctAnswer: 1,
    explanation: 'Fotosintesis adalah proses di mana tumbuhan hijau memproduksi makanannya sendiri menggunakan bantuan cahaya matahari, air (H2O), dan karbon dioksida (CO2), menghasilkan glukosa dan oksigen (O2).'
  },
  {
    id: 'bio_2',
    category: 'biologi',
    difficulty: 'sedang',
    question: 'Manakah dari organel sel berikut yang berfungsi sebagai tempat penghasil energi (the powerhouse of cell)?',
    options: ['Nukleus', 'Kloroplas', 'Mitokondria', 'Ribosom'],
    correctAnswer: 2,
    explanation: 'Mitokondria bertanggung jawab untuk menghasilkan energi bagi sel melalui proses respirasi seluler yang mengubah glukosa menjadi ATP (Adenosin Trifosfat).'
  },
  {
    id: 'bio_3',
    category: 'biologi',
    difficulty: 'mudah',
    question: 'Enzim yang terdapat dalam rongga mulut dan berfungsi untuk memecah amilum (zat tepung) menjadi maltosa adalah enzim...',
    options: ['Pepsin', 'Amilase (Ptialin)', 'Lipase', 'Renin'],
    correctAnswer: 1,
    explanation: 'Enzim ptialin atau amilase ludah di sekresikan oleh kelenjar ludah di mulut untuk memulai pencernaan karbohidrat secara kimiawi dari zat tepung menjadi gula yang lebih sederhana.'
  },
  {
    id: 'bio_4',
    category: 'biologi',
    difficulty: 'sedang',
    question: 'Hewan amfibi dewasa, seperti katak, menggunakan organ apa saja untuk melakukan respirasi?',
    options: ['Hanya Paru-paru', 'Paru-paru dan Kulit', 'Hanya Insang', 'Insang dan Trakea'],
    correctAnswer: 1,
    explanation: 'Katak dewasa bernapas menggunakan paru-paru dan kulitnya yang selalu basah/lembap. Kulit katak sangat tipis dan kaya pembuluh darah untuk memfasilitasi pertukaran gas.'
  },
  {
    id: 'bio_5',
    category: 'biologi',
    difficulty: 'sulit',
    question: 'Pembuluh darah yang membawa darah kaya akan oksigen (O2) keluar dari jantung menuju seluruh tubuh adalah...',
    options: ['Aorta (Arteri Besar)', 'Vena Cava', 'Arteri Pulmonalis', 'Vena Pulmonalis'],
    correctAnswer: 0,
    explanation: 'Aorta adalah arteri terbesar dalam tubuh manusia yang bertugas memompa darah kaya oksigen dari bilik (ventrikel) kiri jantung langsung ke seluruh peredaran darah sistemik tubuh.'
  },
  {
    id: 'bio_6',
    category: 'biologi',
    difficulty: 'sedang',
    question: 'Kemampuan bunglon untuk mengubah warna kulitnya agar sesuai dengan lingkungannya sebagai perlindungan disebut...',
    options: ['Autotomi', 'Mimikri', 'Hibernasi', 'Ekolokasi'],
    correctAnswer: 1,
    explanation: 'Mimikri adalah penyesuaian warna kulit bunglon dengan tempat yang disinggahinya untuk melarikan diri dari musuh atau mencari mangsa.'
  },
  {
    id: 'bio_7',
    category: 'biologi',
    difficulty: 'mudah',
    question: 'Makhluk hidup yang berperan menguraikan sisa-sisa organisme mati untuk dikembalikan nutrisinya ke tanah disebut...',
    options: ['Produsen', 'Konsumen I', 'Konsumen II', 'Dekomposer (Pengurai)'],
    correctAnswer: 3,
    explanation: 'Dekomposer seperti bakteri dan jamur bekerja memecah materi organik kompleks dari sisa makhluk hidup yang mati menjadi senyawa kimia sederhana yang bermanfaat menyuburkan kembali tanah.'
  },
  {
    id: 'bio_8',
    category: 'biologi',
    difficulty: 'sulit',
    question: 'Mengapa tumbuhan kaktus memiliki daun yang berbentuk seperti duri?',
    options: [
      'Menyerap lebih banyak cahaya matahari',
      'Mengurangi penguapan air di iklim kering',
      'Melindungi dari hama serangga',
      'Mempercepat proses fotosintesis'
    ],
    correctAnswer: 1,
    explanation: 'Kaktus mengadaptasi daunnya menjadi duri yang tipis untuk meminimalkan luas permukaan daun, yang secara dramatis mengurangi transpirasi (penguapan air) di kondisi gurun pasir yang sangat gersang.'
  },

  // --- FISIKA ---
  {
    id: 'fiz_1',
    category: 'fisika',
    difficulty: 'mudah',
    question: 'Mengapa sebuah apel jatuh selalu ke bawah menuju pusat bumi? Gaya apa yang bekerja padanya?',
    options: ['Gaya Magnet', 'Gaya Gesek', 'Gaya Gravitasi', 'Gaya Pegas'],
    correctAnswer: 2,
    explanation: 'Gaya gravitasi bumi menarik semua benda bermassa di dekat permukaan bumi menuju ke arah pusat bumi. Fenomena ini pertama kali dijelaskan secara ilmiah oleh Sir Isaac Newton.'
  },
  {
    id: 'fiz_2',
    category: 'fisika',
    difficulty: 'sedang',
    question: 'Perambatan energi bunyi paling cepat merambat melalui medium...',
    options: ['Zat Padat', 'Zat Cair', 'Zat Gas (Udara)', 'Ruang Hampa Udara'],
    correctAnswer: 0,
    explanation: 'Bunyi merambat paling cepat melalui zat padat karena partikel-partikel penyusun zat padat tersusun sangat rapat dan berdekatan, sehingga getaran suara dapat ditransmisikan dengan lebih cepat.'
  },
  {
    id: 'fiz_3',
    category: 'fisika',
    difficulty: 'sedang',
    question: 'Pembiasan cahaya terjadi ketika cahaya melewati dua medium yang...',
    options: [
      'Memiliki kerapatan optik berbeda',
      'Sama-sama gelap gulita',
      'Sama-sama memantulkan seluruh sinar',
      'Suaranya mengalir searah'
    ],
    correctAnswer: 0,
    explanation: 'Pembiasan atau refraksi adalah pembelokan arah rambat cahaya saat melewati batas dua medium bening yang memiliki indeks bias atau kerapatan optik yang berbeda (seperti dari udara ke air).'
  },
  {
    id: 'fiz_4',
    category: 'fisika',
    difficulty: 'mudah',
    question: 'Perpindahan panas tanpa memerlukan zat perantara (misalnya hangat matahari yang sampai ke bumi) disebut...',
    options: ['Konduksi', 'Konveksi', 'Radiasi', 'Isolasi'],
    correctAnswer: 2,
    explanation: 'Radiasi adalah perpindahan kalor secara langsung dalam bentuk gelombang elektromagnetik dan tidak memerlukan medium atau perantara sama sekali untuk merambat.'
  },
  {
    id: 'fiz_5',
    category: 'fisika',
    difficulty: 'sedang',
    question: 'Sebuah sendok logam terasa panas ketika dicelupkan ke dalam secangkir kopi panas. Ini contoh perpindahan panas secara...',
    options: ['Konduksi', 'Konveksi', 'Radiasi', 'Kondensasi'],
    correctAnswer: 0,
    explanation: 'Konduksi adalah hantaran kalor melalui zat perantara tanpa disertai perpindahan partikel zat tersebut. Umumnya terjadi pada benda padat berupa logam.'
  },
  {
    id: 'fiz_6',
    category: 'fisika',
    difficulty: 'sulit',
    question: 'Manakah sirkuit listrik yang arusnya akan terputus seluruhnya jika salah satu lampunya padam?',
    options: ['Sirkuit Sentral', 'Sirkuit Seri', 'Sirkuit Paralel', 'Sirkuit Alternatif'],
    correctAnswer: 1,
    explanation: 'Dalam rangkaian Seri, semua komponen terhubung satu demi satu dalam satu jalur aliran tunggal. Jika salah satu komponen (seperti lampu) rusak atau dicabut, maka jalur aliran listrik akan terbukas dan seluruh rangkaian akan padam.'
  },
  {
    id: 'fiz_7',
    category: 'fisika',
    difficulty: 'mudah',
    question: 'Alat yang mengubah energi mekanik (gerak) menjadi energi listrik adalah...',
    options: ['Motor Listrik', 'Generator / Dynamo', 'Transformator', 'Akumulator'],
    correctAnswer: 1,
    explanation: 'Generator atau dinamo mengubah energi kinetik/mekanik (gerak putar) menjadi energi listrik melalui fenomena induksi elektromagnetik.'
  },
  {
    id: 'fiz_8',
    category: 'fisika',
    difficulty: 'sulit',
    question: 'Sebuah benda yang diam kemudian didorong dengan gaya F akan mengalami percepatan. Prinsip ini sesuai dengan Hukum berapa Newton?',
    options: ['Hukum I Newton', 'Hukum II Newton', 'Hukum III Newton', 'Hukum Gravitasi Newton'],
    correctAnswer: 1,
    explanation: 'Hukum II Newton menyatakan bahwa percepatan suatu benda sebanding dengan jumlah gaya total yang bekerja padanya dan berbanding terbalik dengan massanya (Persamaan klasik: F = m x a).'
  },

  // --- KIMIA ---
  {
    id: 'chm_1',
    category: 'kimia',
    difficulty: 'mudah',
    question: 'Zat cair murni yang netral, seperti air suling, memiliki skala derajat keasaman (pH) sebesar...',
    options: ['1', '5', '7', '14'],
    correctAnswer: 2,
    explanation: 'Skala pH berkisar dari 0 sampai 14. pH di bawah 7 menunjukkan sifat asam, pH di atas 7 menunjukkan basa, sedangkan pH tepat 7 menunjukkan kondisi netral (seperti air murni).'
  },
  {
    id: 'chm_2',
    category: 'kimia',
    difficulty: 'sedang',
    question: 'Partikel penyusun inti atom yang memiliki muatan listrik positif disebut...',
    options: ['Elektron', 'Proton', 'Neutron', 'Positron'],
    correctAnswer: 1,
    explanation: 'Di dalam atom, inti atom tersusun dari Proton yang bermuatan positif (+) dan Neutron yang netral. Sedangkan Elektron bermuatan negatif (-) bergerak mengelilingi inti atom.'
  },
  {
    id: 'chm_3',
    category: 'kimia',
    difficulty: 'mudah',
    question: 'Peristiwa berubahnya wujud zat dari padat langsung menjadi gas tanpa melalui fase cair disebut...',
    options: ['Mencair', 'Menyublim', 'Menguap', 'Mengkristal'],
    correctAnswer: 1,
    explanation: 'Menyublim adalah perubahan wujud dari zat padat menjadi gas. Contoh paling populer adalah kapur barus (kamper) yang dibiarkan terbuka lama kelamaan habis menjadi gas.'
  },
  {
    id: 'chm_4',
    category: 'kimia',
    difficulty: 'sedang',
    question: 'Gas manakah yang memiliki kandungan terbanyak penyusun udara di atmosfer Bumi?',
    options: ['Oksigen (O2)', 'Karbon Dioksida (CO2)', 'Nitrogen (N2)', 'Argon (Ar)'],
    correctAnswer: 2,
    explanation: 'Luar biasa sekali, kandungan udara kita sekitar 78% didominasi gas Nitrogen (N2), disusul oleh Oksigen (O2) sekitar 21%, selebihnya adalah argon, karbon dioksida, dan uap air.'
  },
  {
    id: 'chm_5',
    category: 'kimia',
    difficulty: 'sedang',
    question: 'Manakah peristiwa berikut yang dikelompokkan sebagai perubahan kimia?',
    options: ['Lilin meleleh', 'Es batu mencair', 'Kertas dibakar menjadi abu', 'Beras ditumbuk menjadi tepung'],
    correctAnswer: 2,
    explanation: 'Perubahan kimia menghasilkan zat baru yang tidak dapat dikembalikan dengan mudah ke bentuk semula. Pembakaran kertas menghasilkan zat baru berupa gas karbon monoksida, abu, dan jelaga.'
  },
  {
    id: 'chm_6',
    category: 'kimia',
    difficulty: 'mudah',
    question: 'Apakah simbol unsur kimia untuk logam mulia Emas?',
    options: ['Fe', 'Au', 'Ag', 'Cu'],
    correctAnswer: 1,
    explanation: 'Simbol kimia Emas adalah "Au" yang diambil dari kata Latin "Aurum", artinya adalah fajar yang berkilau.'
  },
  {
    id: 'chm_7',
    category: 'kimia',
    difficulty: 'sulit',
    question: 'Cuka dapur yang sering digunakan ibu memasak tergolong cair asam lemah karena mengandung senyawa...',
    options: ['Asam Sulfat', 'Asam Klorida', 'Asam Asetat', 'Asam Sitrat'],
    correctAnswer: 2,
    explanation: 'Cuka dapur merupakan larutan Asam Asetat (atau asam cuka / CH3COOH) yang memiliki rasa asam khas dan berbau tajam.'
  },
  {
    id: 'chm_8',
    category: 'kimia',
    difficulty: 'sulit',
    question: 'Dua buah zat atau lebih yang bercampur secara merata sehingga komposisi partikelnya sama di setiap bagian disebut...',
    options: ['Campuran Heterogen', 'Larutan Homogen', 'Suspensi kasar', 'Koloid kental'],
    correctAnswer: 1,
    explanation: 'Larutan homogen adalah campuran serba sama di mana partikel zat terlarut menyatu sempurna secara mikroskopis dengan pelarutnya sehingga tidak bisa dibedakan lagi batasnya.'
  },

  // --- ASTRONOMI ---
  {
    id: 'ast_1',
    category: 'astronomi',
    difficulty: 'mudah',
    question: 'Planet apa yang dinobatkan sebagai planet terpanas di tata surya kita meskipun bukan yang terdekat dengan matahari?',
    options: ['Merkurius', 'Venus', 'Mars', 'Jupiter'],
    correctAnswer: 1,
    explanation: 'Venus adalah planet terpanas (mencapai ~460°C) karena atmosfernya sangat tebal dipenuhi gas karbon dioksida (CO2) yang merangkap panas matahari, menciptakan efek rumah kaca yang parah.'
  },
  {
    id: 'ast_2',
    category: 'astronomi',
    difficulty: 'sedang',
    question: 'Rotasi bumi pada porosnya mengakibatkan terjadinya peristiwa alam berupa...',
    options: [
      'Perbedaan musim di belahan bumi',
      'Pergantian siang dan malam',
      'Terjadinya pasang surut neap',
      'Pergeseran rasi bintang tahunan'
    ],
    correctAnswer: 1,
    explanation: 'Rotasi bumi adalah perputaran bumi pada porosnya dari barat ke timur yang memakan waktu ~24 jam, menyebabkan wilayah bumi bergantian menghadap matahari (siang) dan membelakangi matahari (malam).'
  },
  {
    id: 'ast_3',
    category: 'astronomi',
    difficulty: 'sedang',
    question: 'Pada peristiwa Gerhana Matahari, bagaimanakah posisi relatif antara Matahari, Bumi, dan Bulan?',
    options: [
      'Bumi berada di tengah antara Matahari dan Bulan',
      'Bulan berada di tengah antara Matahari dan Bumi',
      'Matahari berada di tengah antara Bumi dan Bulan',
      'Ketiganya membentuk sudut siku-siku 90 derajat'
    ],
    correctAnswer: 1,
    explanation: 'Gerhana matahari terjadi saat Bulan melintas tepat di tengah-tengah antara Matahari dan Bumi, sehingga piringan bulan menutupi sebagian atau keseluruhan cahaya matahari ke bumi.'
  },
  {
    id: 'ast_4',
    category: 'astronomi',
    difficulty: 'mudah',
    question: 'Mengapa planet Mars mendapat julukan populer sebagai "Planet Merah"?',
    options: [
      'Karena dilapisi vegetasi warna merah',
      'Kandungan gas metana merah di atmosfer',
      'Melimpahnya debu besi oksida (karat) di permukaannya',
      'Suhunya membara sangat tinggi seperti lava'
    ],
    correctAnswer: 2,
    explanation: 'Mars tampak kemerahan karena tanah dan debunya kaya akan zat karat besi oksida hematit (Fe2O3). Atmosfernya yang tipis tidak menutupi warna debu kemerahan yang mencolok ini.'
  },
  {
    id: 'ast_5',
    category: 'astronomi',
    difficulty: 'sedang',
    question: 'Di manakah letak sabuk asteroid utama (asteroid belt) di dalam tata surya kita?',
    options: [
      'Antara Venus dan Bumi',
      'Antara Mars dan Jupiter',
      'Antara Jupiter dan Saturnus',
      'Di luar lintasan planet Neptunus'
    ],
    correctAnswer: 1,
    explanation: 'Sabuk asteroid utama terletak di antara orbit planet Mars dan Jupiter. Wilayah ini dipenuhi oleh jutaan batuan luar angkasa sisa pembentukan tata surya.'
  },
  {
    id: 'ast_6',
    category: 'astronomi',
    difficulty: 'sulit',
    question: 'Gaya gravitasi di permukaan Bulan lebih kecil daripada di permukaan Bumi. Berapakah perkiraan perbandingannya?',
    options: ['Sekitar 1/2 dari bumi', 'Sekitar 1/4 dari bumi', 'Sekitar 1/6 dari bumi', 'Sekitar 1/10 dari bumi'],
    correctAnswer: 2,
    explanation: 'Gravitasi bulan hanya sekitar 1/6 (atau sekitar 16.5%) dari gravitasi Bumi karena massa Bulan jauh lebih kecil. Oleh sebab itu, para astronot dapat melompat sangat tinggi dan jauh di atas permukaan Bulan!'
  },
  {
    id: 'ast_7',
    category: 'astronomi',
    difficulty: 'sulit',
    question: 'Komet Halley adalah salah satu komet paling terkenal yang mengorbit matahari secara berkala. Berapa tahunkah periode orbitnya?',
    options: ['Sekitar 35 tahun', 'Sekitar 75-76 tahun', 'Sekitar 150 tahun', 'Sekitar 300 tahun'],
    correctAnswer: 1,
    explanation: 'Komet Halley mengorbit matahari dengan siklus periodik rata-rata sekitar 75 hingga 76 tahun sekali. Terakhir kali terlihat dari bumi pada tahun 1986 dan diprediksi akan kembali terlihat di tahun 2061!'
  },
  {
    id: 'ast_8',
    category: 'astronomi',
    difficulty: 'sedang',
    question: 'Galaksi tempat bernaungnya tata surya tempat kita tinggal dikenal dengan nama...',
    options: ['Galaksi Andromeda', 'Galaksi Bima Sakti (Milky Way)', 'Galaksi Sombrero', 'Galaksi Magellan'],
    correctAnswer: 1,
    explanation: 'Tata surya kita berada di salah satu lengan spiral galaksi Bima Sakti (atau Milky Way Galaxy), sebuah galaksi berbentuk spiral raksasa yang menampung ratusan miliar bintang.'
  }
];

export const FLASHCARDS: Flashcard[] = [
  // Biologi
  {
    id: 'flash_bio_1',
    category: 'biologi',
    title: 'Fotosintesis',
    front: 'Bagaimana rumus dasar kimia di balik proses fotosintesis tumbuhan?',
    back: 'Tumbuhan menyerap 6 Molekul Air (H2O) + 6 Karbon Dioksida (CO2) dengan bantuan sinar matahari (klorofil) untuk menghasilkan 1 molekul Glukosa (C6H12O6) + 6 gas Oksigen (O2) yang bernilai buat sistem pernapasan kita.',
    scienceFact: 'Kloroplas yang berisi klorofil (pigmen hijau) menangkap foton sinar matahari untuk memicu reaksi kimia ini.'
  },
  {
    id: 'flash_bio_2',
    category: 'biologi',
    title: 'Simbiosis Mutualisme',
    front: 'Apa pengertian simbiosis mutualisme? Berikan sebutkan contohnya.',
    back: 'Simbiosis yang saling menguntungkan kedua belah pihak tanpa ada yang dirugikan. Contoh klasik: Hubungan bunga terpikat lebah (lebah mendapat madu/nektar gula, bunga dibantu penyerbukannya agar berkembang biak).',
    scienceFact: 'Liken (kerak lumut) merupakan mutualisme mutlak antara jamur untuk suplai air mineral dan ganggang hijau untuk fotosintesis.'
  },
  // Fisika
  {
    id: 'flash_fiz_1',
    category: 'fisika',
    title: 'Kecepatan Cahaya vs Bunyi',
    front: 'Mengapa kita selalu melihat kilatan petir terlebih dahulu sebelum mendengar gemuruh gunturnya?',
    back: 'Karena kecepatan rambat cahaya sangat fantastis (300.000 km/detik), jauh lebih cepat jika dibandingkan dengan kecepatan rambat bunyi di udara bebas yang hanya bernilai sekitar 340 meter/detik.',
    scienceFact: 'Cahaya dapat merambat di ruang hampa, sedangkan gelombang bunyi mutlak memerlukan medium materi untuk merambat.'
  },
  {
    id: 'flash_fiz_2',
    category: 'fisika',
    title: 'Hukum III Newton (Aksi-Reaksi)',
    front: 'Sebutkan contoh penerapan nyata Hukum III Newton di kehidupan sehari-hari.',
    back: 'Saat roket menyemburkan gas ke bawah dengan gaya besar (Aksi), roket terdorong ke atas dengan gaya yang sama besar (Reaksi). Begitu juga ketika kita mendayung perahu ke belakang, perahu meluncur ke depan.',
    scienceFact: 'Hukum III Newton menegaskan bahwa gaya mekanis selalu muncul berpasangan dengan besar gaya sama namun arah berlawanan.'
  },
  // Kimia
  {
    id: 'flash_chm_1',
    category: 'kimia',
    title: 'Mengapa Air Laut Asin?',
    front: 'Dari mana asal muasal rasa asin air laut bumi kita?',
    back: 'Rasa asin berasal dari batuan di darat yang tererosi hujan asam lambat laun mengalirkan ion mineral terlarut (terutama Natrium dan Klorida membentuk garam meja NaCl) ke laut, mengendap jutaan tahun.',
    scienceFact: 'Rata-rata kadar keasinan (salinitas) air laut global berkisar sekitar 3.5%.'
  },
  {
    id: 'flash_chm_2',
    category: 'kimia',
    title: 'Kondensasi (Pengembunan)',
    front: 'Mengapa di luar permukaan gelas berisi es batu muncul bintik-bintik air?',
    back: 'Bintik-bintik air itu bukan bocor dari dalam gelas! Melainkan uap air di udara sekitar gelas kehilangan panas (mendingin) karena mendekati permukaan dingin gelas, lalu mengubah wujudnya kembali menjadi zat cair.',
    scienceFact: 'Penguapan (evaporasi) adalah kebalikan dari penyerapan kalor, sedangkan pengembunan (kondensasi) adalah pelepasan kalor.'
  },
  // Astronomi
  {
    id: 'flash_ast_1',
    category: 'astronomi',
    title: 'Satu Tahun di Planet Lain',
    front: 'Semakin jauh sebuah planet dari matahari, apakah periode revolusinya lebih lama?',
    back: 'Ya tentu! Lintasan orbit yang melingkar membentang luas dan tarikan gravitasi matahari melemah. Merkurius selesai meng orbit hanya 88 hari bumi, sedangkan Neptunus memerlukan waktu sekitar 165 tahun bumi!',
    scienceFact: 'Hukum Kepler III menjelaskan hubungan kuadrat periode revolusi sebanding dengan pangkat tiga jarak rata-rata ke matahari.'
  },
  {
    id: 'flash_ast_2',
    category: 'astronomi',
    title: 'Mengapa Bulan Berlubang-lubang?',
    front: 'Apa alasan wajah bulan dipenuhi banyak kawah cekungan?',
    back: 'Bulan tidak memiliki lapisan perlindungan atmosfer tebal untuk menangkis gesekan batuan komet atau asteroid luar angkasa. Alhasil, batuan menabrak langsung permukaannya tanpa meleleh terkikis terlebih dahulu.',
    scienceFact: 'Atmosfer bumi bertindak sebagai tameng pembakar meteoroid (menjadi bintang jatuh) berkat gaya gesek udara.'
  }
];

export const BADGES: Badge[] = [
  {
    id: 'badge_first_quiz',
    title: 'Penjelajah Pemula',
    description: 'Menyelesaikan kuis pertama kali',
    icon: 'Compass',
    color: 'from-blue-500 to-indigo-500',
    condition: 'Selesaikan satu kuis dalam mode latihan'
  },
  {
    id: 'badge_perfect_score',
    title: 'Otak Brilian',
    description: 'Mendapat nilai sempurna (100) di salah satu kuis',
    icon: 'Award',
    color: 'from-amber-400 to-orange-500',
    condition: 'Kumpulkan skor 100% pada kuis apa saja'
  },
  {
    id: 'badge_biology_master',
    title: 'Ahli Botani & Medis',
    description: 'Mendapat skor tertinggi di kategori Biologi',
    icon: 'Leaf',
    color: 'from-emerald-400 to-teal-600',
    condition: 'Mendapat skor 100% di kuis Biologi'
  },
  {
    id: 'badge_physics_master',
    title: 'Fisikawan Masa Depan',
    description: 'Mendapat skor tertinggi di kategori Fisika',
    icon: 'Zap',
    color: 'from-purple-500 to-indigo-600',
    condition: 'Mendapat skor 100% di kuis Fisika'
  },
  {
    id: 'badge_chemistry_master',
    title: 'ilmuwan Reaksi',
    description: 'Mendapat skor tertinggi di kategori Kimia',
    icon: 'FlaskConical',
    color: 'from-pink-500 to-rose-600',
    condition: 'Mendapat skor 100% di kuis Kimia'
  },
  {
    id: 'badge_astronomy_master',
    title: 'Komandan Antariksa',
    description: 'Mendapat skor tertinggi di kategori Astronomi',
    icon: 'Globe',
    color: 'from-sky-500 to-indigo-700',
    condition: 'Mendapat skor 100% di kuis Astronomi'
  },
  {
    id: 'badge_custom_creator',
    title: 'Asisten Laboratorium',
    description: 'Berhasil merancang kuis buatan sendiri',
    icon: 'PenTool',
    color: 'from-cyan-400 to-blue-500',
    condition: 'Buat 1 kuis buatan sendiri lewat Kreasi Kuis'
  },
  {
    id: 'badge_sandbox_explorer',
    title: 'Penemu Laboratorium',
    description: 'Eksplorasi simulasi sains di miniatur lab',
    icon: 'Atom',
    color: 'from-red-400 to-orange-500',
    condition: 'Buka dan mainkan salah satu simulasi sains interaktif'
  }
];
