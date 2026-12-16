// data-materi.js — Database Lengkap NihonGaskeun (By. Leon Ganteng)

window.NIHON_DATA = {
  // 1. TABEL HURUF HIRAGANA & KATAKANA
  kana: [
    { h: 'あ', k: 'ア', r: 'a', row: 'a' }, { h: 'い', k: 'イ', r: 'i', row: 'a' }, { h: 'う', k: 'ウ', r: 'u', row: 'a' }, { h: 'え', k: 'エ', r: 'e', row: 'a' }, { h: 'お', k: 'オ', r: 'o', row: 'a' },
    { h: 'か', k: 'カ', r: 'ka', row: 'ka' }, { h: 'き', k: 'キ', r: 'ki', row: 'ka' }, { h: 'く', k: 'ク', r: 'ku', row: 'ka' }, { h: 'け', k: 'ケ', r: 'ke', row: 'ka' }, { h: 'こ', k: 'コ', r: 'ko', row: 'ka' },
    { h: 'さ', k: 'サ', r: 'sa', row: 'sa' }, { h: 'し', k: 'シ', r: 'shi', row: 'sa' }, { h: 'す', k: 'ス', r: 'su', row: 'sa' }, { h: 'せ', k: 'セ', r: 'se', row: 'sa' }, { h: 'そ', k: 'ソ', r: 'so', row: 'sa' },
    { h: 'た', k: 'タ', r: 'ta', row: 'ta' }, { h: 'ち', k: 'チ', r: 'chi', row: 'ta' }, { h: 'つ', k: 'ツ', r: 'tsu', row: 'ta' }, { h: 'て', k: 'テ', r: 'te', row: 'ta' }, { h: 'と', k: 'ト', r: 'to', row: 'ta' },
    { h: 'な', k: 'ナ', r: 'na', row: 'na' }, { h: 'に', k: 'ニ', r: 'ni', row: 'na' }, { h: 'ぬ', k: 'ヌ', r: 'nu', row: 'na' }, { h: 'ね', k: 'ネ', r: 'ne', row: 'na' }, { h: 'の', k: 'ノ', r: 'no', row: 'na' },
    { h: 'は', k: 'ハ', r: 'ha', row: 'ha' }, { h: 'ひ', k: 'ヒ', r: 'hi', row: 'ha' }, { h: 'ふ', k: 'フ', r: 'fu', row: 'ha' }, { h: 'へ', k: 'ヘ', r: 'he', row: 'ha' }, { h: 'ほ', k: 'ホ', r: 'ho', row: 'ha' },
    { h: 'ま', k: 'マ', r: 'ma', row: 'ma' }, { h: 'み', k: 'ミ', r: 'mi', row: 'ma' }, { h: 'む', k: 'ム', r: 'mu', row: 'ma' }, { h: 'め', k: 'メ', r: 'me', row: 'ma' }, { h: 'も', k: 'モ', r: 'mo', row: 'ma' },
    { h: 'や', k: 'ヤ', r: 'ya', row: 'ya' }, { h: 'ゆ', k: 'ユ', r: 'yu', row: 'ya' }, { h: 'よ', k: 'ヨ', r: 'yo', row: 'ya' },
    { h: 'ら', k: 'ラ', r: 'ra', row: 'ra' }, { h: 'り', k: 'リ', r: 'ri', row: 'ra' }, { h: 'る', k: 'ル', r: 'ru', row: 'ra' }, { h: 'れ', k: 'レ', r: 're', row: 'ra' }, { h: 'ろ', k: 'ロ', r: 'ro', row: 'ra' },
    { h: 'わ', k: 'ワ', r: 'wa', row: 'wa' }, { h: 'を', k: 'ヲ', r: 'wo', row: 'wa' }, { h: 'ん', k: 'ン', r: 'n', row: 'wa' }
  ],

  // 2. KANJI (N5, N4, N3)
  kanji: [
    // N5
    { char: '日', level: 'N5', on: 'ニチ / ジツ', kun: 'ひ / -び', arti: 'Hari / Matahari', contoh: '日本 (Nihon - Jepang)' },
    { char: '月', level: 'N5', on: 'ゲツ / ガツ', kun: 'つき', arti: 'Bulan', contoh: '月曜日 (Getsuyoubi - Senin)' },
    { char: '水', level: 'N5', on: 'スイ', kun: 'みず', arti: 'Air', contoh: 'お水 (Omizu - Air minum)' },
    { char: '火', level: 'N5', on: 'カ', kun: 'ひ', arti: 'Api', contoh: '火曜日 (Kayoubi - Selasa)' },
    { char: '木', level: 'N5', on: 'モク / ボク', kun: 'き', arti: 'Pohon / Kayu', contoh: '木曜日 (Mokuyoubi - Kamis)' },
    { char: '金', level: 'N5', on: 'キン / コン', kun: 'かね', arti: 'Emas / Uang', contoh: 'お金 (Okane - Uang)' },
    { char: '土', level: 'N5', on: 'ド / ト', kun: 'つち', arti: 'Tanah', contoh: '土曜日 (Doyoubi - Sabtu)' },
    { char: '人', level: 'N5', on: 'ジン / ニン', kun: 'ひと', arti: 'Orang', contoh: '日本人 (Nihonjin - Orang Jepang)' },
    { char: '今', level: 'N5', on: 'コン', kun: 'いま', arti: 'Sekarang', contoh: '今日 (Kyou - Hari ini)' },
    { char: '何', level: 'N5', on: 'カ', kun: 'なに / なん', arti: 'Apa', contoh: '何時 (Nanji - Jam berapa)' },
    { char: '行', level: 'N5', on: 'コウ / ギョウ', kun: 'い-く', arti: 'Pergi', contoh: '行く (Iku - Pergi)' },
    { char: '来', level: 'N5', on: 'ライ', kun: 'く-る', arti: 'Datang', contoh: '来年 (Rainen - Tahun depan)' },
    { char: '食', level: 'N5', on: 'ショク', kun: 'た-べる', arti: 'Makan', contoh: '食べる (Taberu - Makan)' },
    { char: '飲', level: 'N5', on: 'イン', kun: 'の-む', arti: 'Minum', contoh: '飲む (Nomu - Minum)' },
    { char: '見', level: 'N5', on: 'ケン', kun: 'み-る', arti: 'Melihat', contoh: '見る (Miru - Melihat)' },
    { char: '聞', level: 'N5', on: 'ブン / モン', kun: 'き-く', arti: 'Mendengar / Bertanya', contoh: '聞く (Kiku - Mendengar)' },
    { char: '話', level: 'N5', on: 'ワ', kun: 'はな-す / はなし', arti: 'Bicara / Cerita', contoh: '話す (Hanasu - Berbicara)' },
    { char: '買', level: 'N5', on: 'バイ', kun: 'か-う', arti: 'Membeli', contoh: '買う (Kau - Membeli)' },
    { char: '時間', level: 'N5', on: 'ジカン', kun: 'とき / あいだ', arti: 'Waktu / Durasi', contoh: '一時間 (Ichijikan - 1 jam)' },
    { char: '元気', level: 'N5', on: 'ゲンキ', kun: 'もと / き', arti: 'Sehat / Semangat', contoh: 'お元気ですか (Apa kabar?)' },
    // N4
    { char: '仕', level: 'N4', on: 'シ', kun: 'つか-える', arti: 'Melayani / Kerja', contoh: '仕事 (Shigoto - Pekerjaan)' },
    { char: '事', level: 'N4', on: 'ジ', kun: 'こと', arti: 'Hal / Urusan', contoh: '食事 (Shokuji - Makan bersama)' },
    { char: '働', level: 'N4', on: 'ドウ', kun: 'はたら-く', arti: 'Bekerja', contoh: '働く (Hataraku - Bekerja)' },
    { char: '勉', level: 'N4', on: 'ベン', kun: 'つと-める', arti: 'Berusaha', contoh: '勉強 (Benkyou - Belajar)' },
    { char: '強', level: 'N4', on: 'キョウ / ゴウ', kun: 'つよ-い', arti: 'Kuat', contoh: '強い (Tsuyoi - Kuat)' },
    { char: '朝', level: 'N4', on: 'チョウ', kun: 'あさ', arti: 'Pagi', contoh: '今朝 (Kesa - Tadi pagi)' },
    { char: '昼', level: 'N4', on: 'チュウ', kun: 'ひる', arti: 'Siang', contoh: '昼ごはん (Hirugohan - Makan siang)' },
    { char: '夜', level: 'N4', on: 'ヤ', kun: 'よる', arti: 'Malam', contoh: '今夜 (Konya - Malam ini)' },
    { char: '眠', level: 'N4', on: 'ミン', kun: 'ねむ-い / ねむ-る', arti: 'Mengantuk / Tidur', contoh: '眠い (Nemui - Mengantuk)' },
    { char: '起', level: 'N4', on: 'キ', kun: 'お-きる', arti: 'Bangun', contoh: '起きる (Okiru - Bangun tidur)' },
    { char: '急', level: 'N4', on: 'キュウ', kun: 'いそ-ぐ', arti: 'Buru-buru', contoh: '急ぐ (Isogu - Terburu-buru)' },
    { char: '楽', level: 'N4', on: 'ラク / ガク', kun: 'たの-しい', arti: 'Menyenangkan / Nyaman', contoh: '楽しい (Tanoshii - Seru)' },
    // N3
    { char: '合', level: 'N3', on: 'ゴウ / ガッ', kun: 'あ-う', arti: 'Cocok / Lulus', contoh: '合格 (Goukaku - Lulus ujian)' },
    { char: '格', level: 'N3', on: 'カク', kun: '-', arti: 'Status / Standar', contoh: '性格 (Seikaku - Kepribadian)' },
    { char: '努力', level: 'N3', on: 'ドリョク', kun: 'つと-める / ちから', arti: 'Usaha Keras', contoh: '努力する (Berusaha keras)' },
    { char: '経験', level: 'N3', on: 'ケイケン', kun: '-', arti: 'Pengalaman', contoh: 'いい経験 (Pengalaman bagus)' },
    { char: '約束', level: 'N3', on: 'ヤクソク', kun: '-', arti: 'Janji', contoh: '約束を守る (Menepati janji)' },
    { char: '相談', level: 'N3', on: 'ソウダン', kun: '-', arti: 'Konsultasi / Curhat', contoh: '相談する (Berdiskusi/curhat)' },
    { char: '応援', level: 'N3', on: 'オウエン', kun: '-', arti: 'Dukungan / Semangat', contoh: '応援してるよ (Aku mendukungmu!)' },
    { char: '疲', level: 'N3', on: 'ヒ', kun: 'つか-れる', arti: 'Lelah / Capek', contoh: '疲れた (Tsukareta - Capek)' }
  ],

  // 3. KOTOBA (PERCAKAPAN HARIAN, N5, N4, N3)
  kotoba: [
    // Harian (Nichijou Kaiwa)
    { jp: 'おはよう！よく眠れた？', romaji: 'Ohayou! Yoku nemureta?', id: 'Pagi! Tidurnya nyenyak?', cat: 'Harian' },
    { jp: 'もう起きた？', romaji: 'Mou okita?', id: 'Sudah bangun belum?', cat: 'Harian' },
    { jp: '今日も一日がんばろうね！', romaji: 'Kyou mo ichinichi ganbarou ne!', id: 'Hari ini juga ayo semangat ya!', cat: 'Harian' },
    { jp: 'お仕事お疲れ様！', romaji: 'Oshigoto otsukaresama!', id: 'Terima kasih atas kerja kerasnya!', cat: 'Harian' },
    { jp: '今日どうだった？忙しかった？', romaji: 'Kyou dou datta? Isogashikatta?', id: 'Hari ini gimana? Sibuk nggak?', cat: 'Harian' },
    { jp: '夜ごはんもう食べた？', romaji: 'Yorugohan mou tabeta?', id: 'Makan malam sudah belum?', cat: 'Harian' },
    { jp: 'ゆっくり休んでね', romaji: 'Yukkuri yasunde ne', id: 'Istirahat yang tenang ya', cat: 'Harian' },
    { jp: 'そろそろ寝る時間だよ', romaji: 'Sorosoro neru jikan da yo', id: 'Sudah hampir waktunya tidur lho', cat: 'Harian' },
    { jp: 'おやすみなさい、また明日ね！', romaji: 'Oyasuminasai, mata ashita ne!', id: 'Selamat tidur, sampai ketemu besok ya!', cat: 'Harian' },
    { jp: 'ちょっと眠いかも…', romaji: 'Chotto nemui kamo...', id: 'Agak ngantuk nih kayaknya...', cat: 'Harian' },
    { jp: 'お腹すいた！何か食べたいな', romaji: 'Onaka suita! Nanika tabetai na', id: 'Laper nih! Pengen makan sesuatu', cat: 'Harian' },
    { jp: 'コーヒー飲みたい', romaji: 'Koohii nomitai', id: 'Pengen minum kopi', cat: 'Harian' },
    { jp: 'マジで？すごいじゃん！', romaji: 'Maji de? Sugoi jan!', id: 'Seriusan? Keren banget!', cat: 'Harian' },
    { jp: 'わかるわかる、大変だったね', romaji: 'Wakaru wakaru, taihen datta ne', id: 'Paham banget, pasti berat ya', cat: 'Harian' },
    { jp: '無理しないでね', romaji: 'Muri shinaide ne', id: 'Jangan memaksakan diri ya', cat: 'Harian' },

    // N5
    { jp: '毎日 (まいにち)', romaji: 'Mainichi', id: 'Setiap hari', cat: 'N5' },
    { jp: '朝ごはん (あさごはん)', romaji: 'Asagohan', id: 'Sarapan pagi', cat: 'N5' },
    { jp: '会社 (かいしゃ)', romaji: 'Kaisha', id: 'Perusahaan / Kantor', cat: 'N5' },
    { jp: '電車 (でんしゃ)', romaji: 'Densha', id: 'Kereta listrik', cat: 'N5' },
    { jp: '時間 (じかん)', romaji: 'Jikan', id: 'Waktu', cat: 'N5' },
    { jp: '友達 (ともだち)', romaji: 'Tomodachi', id: 'Teman', cat: 'N5' },
    { jp: '映画 (えいが)', romaji: 'Eiga', id: 'Film', cat: 'N5' },
    { jp: '音楽 (おんがく)', romaji: 'Ongaku', id: 'Musik', cat: 'N5' },
    { jp: '天気 (てんき)', romaji: 'Tenki', id: 'Cuaca', cat: 'N5' },
    { jp: '新しい (あたらしい)', romaji: 'Atarashii', id: 'Baru', cat: 'N5' },
    { jp: '忙しい (いそがしい)', romaji: 'Isogashii', id: 'Sibuk', cat: 'N5' },
    { jp: '楽しい (たのしい)', romaji: 'Tanoshii', id: 'Menyenangkan', cat: 'N5' },
    { jp: '難しい (むずかしい)', romaji: 'Muzukashii', id: 'Sulit', cat: 'N5' },
    { jp: '美味しい (おいしい)', romaji: 'Oishii', id: 'Enak', cat: 'N5' },
    { jp: '電話する (でんわする)', romaji: 'Denwa suru', id: 'Menelepon', cat: 'N5' },

    // N4
    { jp: '習慣 (しゅうかん)', romaji: 'Shuukan', id: 'Kebiasaan', cat: 'N4' },
    { jp: '準備 (じゅんび)', romaji: 'Junbi', id: 'Persiapan', cat: 'N4' },
    { jp: '予定 (よてい)', romaji: 'Yotei', id: 'Rencana / Jadwal', cat: 'N4' },
    { jp: '約束 (やくそく)', romaji: 'Yakusoku', id: 'Janji', cat: 'N4' },
    { jp: '気持ち (きもち)', romaji: 'Kimochi', id: 'Perasaan', cat: 'N4' },
    { jp: '最近 (さいきん)', romaji: 'Saikin', id: 'Akhir-akhir ini', cat: 'N4' },
    { jp: '絶対 (ぜったい)', romaji: 'Zettai', id: 'Pasti / Mutlak', cat: 'N4' },
    { jp: '急ぐ (いそぐ)', romaji: 'Isogu', id: 'Buru-buru', cat: 'N4' },
    { jp: '間に合う (まにあう)', romaji: 'Maniau', id: 'Tepat waktu / Keburu', cat: 'N4' },
    { jp: '遅れる (おくれる)', romaji: 'Okureru', id: 'Terlambat', cat: 'N4' },
    { jp: '片付ける (かたづける)', romaji: 'Katazukeru', id: 'Membereskan', cat: 'N4' },
    { jp: '応援する (おうえんする)', romaji: 'Ouen suru', id: 'Mendukung / Menyemangati', cat: 'N4' },

    // N3
    { jp: '目標 (もくひょう)', romaji: 'Mokuhyou', id: 'Target / Tujuan', cat: 'N3' },
    { jp: '達成する (たっせいする)', romaji: 'Tassei suru', id: 'Mencapai (target)', cat: 'N3' },
    { jp: '継続する (けいぞくする)', romaji: 'Keizoku suru', id: 'Melanjutkan / Konsisten', cat: 'N3' },
    { jp: '集中する (しゅうちゅうする)', romaji: 'Shuuchuu suru', id: 'Berkonsentrasi', cat: 'N3' },
    { jp: '気分転換 (きぶんてんかん)', romaji: 'Kibun tenkan', id: 'Penyegaran suasana hati / Healing', cat: 'N3' },
    { jp: 'くつろぐ', romaji: 'Kutsurogu', id: 'Bersantai / Rileks', cat: 'N3' },
    { jp: '夜更かし (よふかし)', romaji: 'Yofukashi', id: 'Begadang', cat: 'N3' },
    { jp: '寝坊する (ねぼうする)', romaji: 'Nebou suru', id: 'Kesiangan', cat: 'N3' },
    { jp: '成長 (せいちょう)', romaji: 'Seichou', id: 'Pertumbuhan / Perkembangan', cat: 'N3' },
    { jp: '自信 (じしん)', romaji: 'Jishin', id: 'Percaya diri', cat: 'N3' }
  ],

  // 4. BANK SOAL KUIS (PILIHAN GANDA & SUSUN KALIMAT)
  quizzes: [
    { level: 'N5', q: 'Apa arti ungkapan "お仕事お疲れ様" (Oshigoto otsukaresama)?', opts: ['Selamat pagi', 'Terima kasih atas kerja kerasnya', 'Sampai jumpa minggu depan', 'Hati-hati di jalan'], ans: 1 },
    { level: 'N5', q: 'Kanji "時間" dibaca...', opts: ['Jikan', 'Ima', 'Nichiyoubi', 'Nanji'], ans: 0 },
    { level: 'N5', q: 'Jika teman berkata "よく眠れた？" (Yoku nemureta?), artinya dia bertanya...', opts: ['Sudah makan?', 'Tidurnya nyenyak?', 'Mau pergi ke mana?', 'Jam berapa sekarang?'], ans: 1 },
    { level: 'N5', q: 'Bahasa Jepang dari "Setiap hari" adalah...', opts: ['毎年 (Mainen)', '毎月 (Maitsuki)', '毎日 (Mainichi)', '毎週 (Maishuu)'], ans: 2 },
    { level: 'N5', q: 'Bagaimana cara bilang "Jangan memaksakan diri ya" dalam percakapan santai?', opts: ['無理しないでね (Muri shinaide ne)', '早く寝てね (Hayaku nete ne)', 'お腹すいた (Onaka suita)', 'すごいじゃん (Sugoi jan)'], ans: 0 },
    { level: 'N4', q: 'Apa arti kata "間に合う" (Maniau)?', opts: ['Terlambat', 'Tepat waktu / Keburu', 'Lupa janji', 'Batal berangkat'], ans: 1 },
    { level: 'N4', q: 'Kanji "勉強" (Benkyou) memiliki arti...', opts: ['Bekerja', 'Berolahraga', 'Belajar', 'Istirahat'], ans: 2 },
    { level: 'N4', q: 'Kata "最近" (Saikin) digunakan untuk menyatakan...', opts: ['Besok lusa', 'Akhir-akhir ini', 'Tahun lalu', 'Selamanya'], ans: 1 },
    { level: 'N4', q: 'Jika kamu ingin mendukung teman yang ujian, kamu bilang...', opts: ['応援してるよ (Ouen shiteru yo)', '遅れるよ (Okureru yo)', '片付けるよ (Katazukeru yo)', '急ぐよ (Isogu yo)'], ans: 0 },
    { level: 'N3', q: 'Apa arti "夜更かし" (Yofukashi)?', opts: ['Bangun pagi sekali', 'Begadang', 'Tidur siang', 'Mimpi buruk'], ans: 1 },
    { level: 'N3', q: 'Kata "気分転換" (Kibun tenkan) paling pas diartikan sebagai...', opts: ['Kerja lembur', 'Healing / penyegaran pikiran', 'Rapat penting', 'Belajar kelompok'], ans: 1 },
    { level: 'N3', q: 'Kanji "合格" (Goukaku) seperti di ikat kepala logo NihonGaskeun berarti...', opts: ['Semangat', 'Lulus (ujian/target)', 'Juara satu', 'Peringkat atas'], ans: 1 },
    { level: 'N3', q: 'Bahasa Jepang dari "Mencapai target" adalah...', opts: ['目標を達成する (Mokuhyou wo tassei suru)', '寝坊する (Nebou suru)', '相談する (Soudan suru)', '約束を守る (Yakusoku wo mamoru)'], ans: 0 }
  ],

  // 5. SUSUN KALIMAT (SENTENCE BUILDER)
  sentences: [
    { level: 'N5', indo: 'Hari ini juga ayo semangat ya!', words: ['今日も', '一日', 'がんばろうね！'], answer: '今日も 一日 がんばろうね！' },
    { level: 'N5', indo: 'Sudah hampir waktunya tidur lho.', words: ['そろそろ', '寝る', '時間だよ'], answer: 'そろそろ 寝る 時間だよ' },
    { level: 'N4', indo: 'Akhir-akhir ini belajar bahasa Jepang seru.', words: ['最近', '日本語の勉強が', '楽しいです'], answer: '最近 日本語の勉強が 楽しいです' },
    { level: 'N3', indo: 'Ayo konsisten demi mencapai target!', words: ['目標達成のために', '毎日', '継続しよう！'], answer: '目標達成のために 毎日 継続しよう！' }
  ]
};
