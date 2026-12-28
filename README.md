# Fantasy UI

Komponen React dan layar game bergaya fantasi dengan empat tema, dibangun dengan Tailwind CSS 4 dan Radix. Dipasang lewat shadcn CLI, jadi kodenya disalin ke proyekmu dan bebas kamu ubah.

**[Lihat semua komponen](https://aryadira.github.io/fantasy-ui/)**

## Pasang

Butuh proyek React dengan Tailwind CSS 4 dan shadcn yang sudah di-init.

1. Daftarkan registry di `components.json`:

   ```json
   {
     "registries": {
       "@fantasy": "https://raw.githubusercontent.com/aryadira/fantasy-ui/main/public/r/{name}.json"
     }
   }
   ```

2. Tambahkan komponen:

   ```bash
   npx shadcn@latest add @fantasy/potion
   ```

## Tema

Tema mengubah warna, huruf, bentuk sudut, hiasan, suara, dan tempo gerak. Kode komponennya tetap sama. Semua tema punya mode terang dan gelap (class `.dark`).

| Tema | Perintah | `data-realm` |
| --- | --- | --- |
| Celestial | bawaan | tidak perlu |
| Manuskrip | `npx shadcn@latest add @fantasy/realm-manuscript` | `manuscript` |
| Epic | `npx shadcn@latest add @fantasy/realm-epic` | `epic` |
| Dark | `npx shadcn@latest add @fantasy/realm-grim` | `grim` |

Aktifkan untuk seluruh halaman, atau hanya sebagian:

```html
<html data-realm="epic">

<section data-realm="grim">...</section>
```

Id tema Dark adalah `grim` supaya tidak tertukar dengan mode gelap.

Tema Celestial hanya menambah warna yang dibutuhkan komponen. Untuk mengganti warna dasar shadcn milikmu juga, jalankan `npx shadcn@latest add @fantasy/realm`.

## Suara

Komponen yang bisa disentuh punya efek suara, dan karakternya mengikuti tema. Suaranya dibuat dengan Web Audio, jadi tidak ada file audio. Suara menyala secara bawaan.

```tsx
import { SoundToggle } from "@/components/fantasy/sound-toggle"
import { playSfx, setSfxEnabled, setSfxVolume } from "@/lib/fantasy-sfx"

<SoundToggle />                          // tombol bisu untuk pengguna
<Button sfx="cast">Rapal</Button>        // ganti suara tombol
<Button sfx={false}>Diam</Button>        // tombol tanpa suara
<ResourceBar label="HP" value={hp} sound /> // bunyi saat nilainya berubah

setSfxEnabled(false)                     // matikan semua suara
setSfxVolume(0.3)                        // 0 sampai 1
playSfx("complete", element)             // putar sendiri, dengan suara tema di sekitar element
```

`Potion` dan `ResourceBar` diam kecuali diberi `sound`, karena nilainya sering berubah tanpa aksi pengguna.

## Pakai

```tsx
import { Potion } from "@/components/fantasy/potion"

<Potion label="Progres unggahan" value={65} tone="mana" />
```

## Efek dan ikon

```tsx
import { Glyph } from "@/components/fantasy/glyph"
import { playFx, shake } from "@/lib/fantasy-fx"

<Button seal={<Glyph name="star" />}>Mulai</Button> // tombol dengan segel bulat
<Button fx="burst">Rayakan</Button>                 // partikel saat ditekan

playFx("coins", element)                 // burst, sparks, motes, puff, coins, crumble, fanfare, ring
shake(element, 8)
```

Bentuk partikel mengikuti tema. Semua efek berhenti kalau pengguna memilih gerak minimal.

## Layar game

Layar utuh yang dirakit dari komponen satuan dan benar-benar jalan. Memasang satu layar ikut memasang semua komponennya, misalnya `npx shadcn@latest add @fantasy/battle-screen`.

| Nama | Isi |
| --- | --- |
| `title-screen` | Layar judul dengan simpanan di sekitar api unggun, lalu pembuka babak. |
| `battle-screen` | Pertarungan yang bisa dimainkan: jurus, ganti karakter, bar bos, combo, dan jarahan. |
| `hero-screen` | Ganti karakter, lihat atribut, atur perlengkapan, dan nyalakan rasi bintang. |
| `bag-screen` | Tas dengan kategori, kisi barang bergradasi kelangkaan, dan kartu detail. |
| `shop-screen` | Lapak dengan penjual yang mengomentari belanjaanmu. |
| `map-screen` | Peta, kompas, dan misi. Pilih tujuan lalu berangkat. |
| `story-screen` | Percakapan sinematik dengan pilihan jawaban bercabang. |
| `summon-screen` | Ritual memanggil hadiah dengan mata uang pura-pura: bintang jatuh, kartu terbuka. |

### Pakai gambarmu sendiri

Semua layar game memakai ilustrasi dari [`public/art`](public/art), dimuat dari situs docs. Untuk aplikasi sungguhan, salin gambarnya ke proyekmu lalu ganti alamat di `lib/fantasy-art.ts`. Tiap gambar juga bisa diganti satu per satu:

```tsx
<Scene image="/art/pantai.webp">…</Scene>
<HeroFigure name="kirana" src="/art/tokohku.webp" className="h-96" />
<StoneGuardian health={0.4} src="/art/bos.webp" brokenSrc="/art/bos-retak.webp" className="h-80" />
<WorldMap image="/art/petaku.webp" places={places} label="Peta" />
<CampfireSaves image="/art/kemah.webp" saves={saves} label="Simpanan" />
```

Atur bagian gambar latar yang tetap terlihat dengan `--scene-focus`, misalnya `className="[--scene-focus:50%_20%]"`.

Latar ikut berubah suasana mengikuti tema. Untuk tokoh dan bos, pakai gambar berlatar transparan.

## Komponen

101 komponen satuan.

### Dasar

| Nama | Kegunaan |
| --- | --- |
| `button` | Tombol bersudut lekuk dengan lima pigmen. |
| `glyph` | 46 ikon fantasi dua warna, dari pedang sampai jejak kaki, yang mengikuti pigmen tema. |
| `rarity-badge` | Label kelangkaan dari biasa sampai legendaris. Jumlah permata ikut menandai tingkatnya, jadi tidak bergantung pada warna. |
| `frame` | Kartu berbingkai ganda dengan permata di tiap sudut. |
| `divider` | Pemisah bagian berbentuk permata atau pedang. |
| `inscription-input` | Input dengan garis tinta yang tergores saat difokuskan. |
| `torch-switch` | Saklar yang menyalakan dan memadamkan obor. |
| `sound-toggle` | Terompet untuk menyalakan dan membisukan semua efek suara. Pilihannya diingat browser. |

### Naskah

| Nama | Kegunaan |
| --- | --- |
| `grimoire-tabs` | Tab berupa pita pembatas buku. Pita yang aktif menjulur lebih panjang. |
| `scroll` | Gulungan perkamen yang terbuka dan tertutup. |
| `illuminated` | Paragraf dengan huruf awal berhias seperti naskah kuno. |
| `wax-seal` | Konfirmasi dengan tekan-tahan. Lilin meleleh, lalu stempel tercetak. |

### Petualangan

| Nama | Kegunaan |
| --- | --- |
| `potion` | Indikator progres berupa botol ramuan dengan cairan bergelombang. |
| `resource-bar` | Bar HP, mana, stamina, dan XP. Nilai yang hilang meninggalkan jejak sesaat. |
| `spell-slots` | Slot mantra yang bisa dipakai dan dipulihkan. |
| `spell-button` | Tombol kemampuan dengan cooldown melingkar dan hotkey. |
| `d20` | Dadu dua puluh sisi. Angka 20 berkilau emas, angka 1 memerah. |

### Cerita

| Nama | Kegunaan |
| --- | --- |
| `item-card` | Kartu detail barang: kelangkaan, atribut, dan kisahnya. |
| `inventory` | Tas barang yang bisa ditata dengan seret, ketuk, atau keyboard. |
| `quest-log` | Daftar misi dengan tujuan yang bisa dicoret. |
| `dialogue-box` | Kotak percakapan NPC dengan teks mengetik dan pilihan jawaban. |

### Kontrol

| Nama | Kegunaan |
| --- | --- |
| `rune-checkbox` | Kotak centang berupa batu rune. Ukirannya menyala saat dipilih. |
| `gem-radio` | Pilihan tunggal berupa permata. Yang dipilih bangun di dudukannya. |
| `sword-slider` | Slider berupa pedang. Tarik gagangnya untuk menghunus bilah. |
| `crystal-rating` | Penilaian dengan gugus kristal yang menyala satu per satu. |
| `lever` | Tuas dua posisi untuk keputusan besar, lengkap dengan hentakannya. |
| `lock-dial` | Gembok kombinasi. Putar rodanya dengan seret, ketuk, atau keyboard. |
| `rune-code` | Input kode sekali pakai yang terukir di pecahan batu. Bisa ditempel sekaligus. |
| `scroll-select` | Menu pilihan yang terbuka seperti gulungan. |
| `quill-textarea` | Lembar surat dengan botol tinta yang berkurang selama kamu menulis. |
| `coin-stepper` | Input angka dengan tumpukan koin yang naik dan turun. |
| `pull-chain` | Tombol berupa lonceng dengan tali sutra. |
| `sigil-lock` | Kunci pola: hubungkan bintang dengan seret, ketuk, atau keyboard. |
| `compass-dial` | Kenop putar berupa kompas saku, dari 0 sampai 359 derajat. |
| `charge-button` | Tahan untuk mengumpulkan tenaga, lepas untuk merapal. |
| `radial-menu` | Roda perlengkapan untuk memilih satu dari beberapa alat. |
| `command-tome` | Pencarian perintah dalam buku terbuka, dengan rincian di halaman kiri. |
| `key-lock` | Geser anak kunci ke lubangnya untuk mengonfirmasi. |
| `banner-toggle` | Pilihan bersegmen dari panji. Panji yang aktif terjulur penuh. |
| `cauldron` | Lempar bahan ke kuali. Warna ramuannya mencampur semua bahan. |
| `spell-combo` | Rapal mantra dengan urutan tombol arah. |

### Panel

| Nama | Kegunaan |
| --- | --- |
| `portal-dialog` | Dialog yang muncul dari pusaran portal, lengkap dengan lingkaran rune yang berputar. |
| `raven-toast` | Notifikasi yang diantar gagak. Suratnya jatuh dan gagaknya terbang pergi saat ditutup. |
| `parchment-tooltip` | Secarik perkamen berpin bintang untuk penjelasan singkat. |
| `tavern-menu` | Menu dropdown berupa papan yang turun dan berayun dari dua rantai. |
| `portcullis-accordion` | Akordeon bergerbang jeruji. Roda kereknya berputar saat jeruji naik. |
| `treasure-chest` | Peti yang memancarkan cahaya dan mengangkat isinya saat dibuka. Bisa juga dikunci. |
| `castle-door` | Pintu ganda melengkung yang terbuka ke dalam untuk memperlihatkan isinya. |
| `spellbook` | Buku terbuka dengan halaman yang benar-benar terbalik. Menjadi satu halaman di layar sempit. |
| `letter` | Amplop bersegel lilin. Pecahkan segelnya dan suratnya meluncur keluar. |
| `banner-drawer` | Panel samping berupa panji yang terurai dari tiangnya. |
| `path-steps` | Tahapan di sepanjang jalan berkelok. Garis emas menandai yang sudah dilewati. |
| `milestone-pagination` | Nomor halaman di deretan batu penanda jalan. Batu yang aktif berdiri lebih tinggi. |
| `signpost` | Navigasi berupa papan panah di satu tiang, yang berayun saat disentuh. |
| `notice-board` | Papan pengumuman dengan catatan berpin yang agak miring dan bisa diambil. |
| `tarot-card` | Kartu arcana bergambar yang miring mengikuti kursor dan terbalik saat diklik. |
| `card-fan` | Kipas kartu di tangan. Klik pertama mengangkat kartu, klik kedua memainkannya. |
| `portrait` | Potret bundar dengan cincin kemajuan, tingkat, dan status. |
| `ribbon-banner` | Judul di atas pita terlipat yang terbentang saat muncul. |
| `crystal-ball` | Bola kristal berkabut yang berputar lalu menampilkan jawaban. |
| `bookshelf` | Navigasi berupa punggung buku. Buku yang dipilih menonjol dari barisan. |

### Status

| Nama | Kegunaan |
| --- | --- |
| `life-orb` | Bola kaca berisi darah atau mana, diapit sepasang sayap ramping. Cairannya berombak, naik turun, dan berdenyut saat hampir habis. |
| `heart-row` | Deretan hati permata yang bisa penuh atau separuh. Retak saat terluka, menyatu lagi saat sembuh. |
| `hourglass` | Penghitung waktu dengan pasir yang benar-benar jatuh. Klik untuk membaliknya, dan waktu ikut berbalik. |
| `candle` | Lilin yang memendek seiring nilainya, atau terbakar sendiri selama durasi tertentu, lalu padam berasap. |
| `boss-bar` | Bilah darah bos yang ramping dengan nama, julukan, dan bintang untuk tiap fase. |
| `damage-number` | Angka yang terlempar dari elemen mana pun: serangan, kritis, racun, meleset, atau penyembuhan. |
| `buff-row` | Efek status sebagai liontin di seutas rantai, dengan sisa waktu melingkar dan penjelasan saat disentuh. |
| `combo-counter` | Hitungan pukulan beruntun di atas sabetan pedang. Sumbunya terbakar, jadi jangan berhenti memukul. |
| `turn-order` | Urutan giliran bertarung sebagai panji sutra. Yang sedang bergerak menggantung paling panjang. |
| `skill-tree` | Pohon keahlian berbentuk rasi bintang, lengkap dengan syarat, biaya poin, dan cahaya yang merambat. |
| `attribute-radar` | Atribut tokoh sebagai kristal yang berubah bentuk mengikuti angkanya. |
| `attribute-points` | Pembagi poin atribut. Tiap poin menggeser satu manik permata di kawatnya. |
| `level-up` | Bintang bersayap yang meledak saat naik level, sebagai lencana atau perayaan sepenuh layar. |
| `hotbar` | Bilah aksi berisi jurus bundar dengan tombol angka, jumlah, jeda melingkar, dan jurus pamungkas. |
| `loot-drop` | Jarahan yang jatuh, memantul, lalu memancarkan cahaya sesuai kelangkaannya. Klik untuk mengambil. |
| `coin-purse` | Kantong beludru yang menggembung seiring isinya, dengan angka emas, perak, dan tembaga yang bergulir. |
| `moon-phase` | Kemajuan yang dibaca dari bulan, dari gelap sampai purnama atau satu siklus penuh. |
| `compass-bar` | Kompas melengkung di tepi layar dengan penanda tempat. Bisa digeser untuk menoleh. |
| `party-frame` | Rombongan di sisi layar: potret bundar, darah, tenaga, dan tanda saat ada yang tumbang. |
| `dice-tray` | Nampan beludru untuk melempar beberapa dadu sekaligus, dari d4 sampai d20, lengkap dengan jumlahnya. |

### Dunia

| Nama | Kegunaan |
| --- | --- |
| `world-map` | Peta dunia bergambar gunung, hutan, dan jalan. Pilih tempat, bintang penunjuk pindah ke sana. |
| `mini-map` | Peta bundar yang berputar mengikuti arah hadap pahlawan. Klik untuk memberi tanda. |
| `fog-reveal` | Kabut yang bisa diusap sampai isinya terlihat, atau disingkirkan lewat tombol. |
| `crafting-grid` | Lingkaran tempa sembilan lubang. Susunan bahan yang cocok memunculkan hasilnya. |
| `merchant-stall` | Lapak pedagang dengan tenda bergaris, barang di rak, harga, dan kantong koin. |
| `equipment-doll` | Sosok pahlawan yang benar-benar memakai isi delapan slot perlengkapannya. |
| `bestiary-entry` | Halaman buku monster lengkap dengan gambar, tingkat bahaya, dan kelemahan. Sentuh monsternya, ia mengaum. |
| `hall-of-heroes` | Papan peringkat dengan tiga patung di podium. Klik patung untuk memberi hormat. |
| `campfire-saves` | Pilihan simpanan permainan di sekitar api unggun yang menyala saat slot dipilih. |
| `chapter-title` | Judul babak sinematik: bintang terbuka, garis emas memanjang, lalu huruf naik satu per satu. |
| `constellation` | Peta bintang yang dinyalakan satu per satu sampai membentuk rasi utuh. |
| `rune-text` | Aksara kuno di batu yang berubah menjadi tulisan biasa saat dibaca. |
| `ink-reveal` | Isi yang muncul seperti tinta merembes di kertas begitu terlihat di layar. |
| `ember-field` | Latar partikel hidup: bintang, daun, bara, atau serpih emas sesuai dunia. Berhenti saat di luar layar. |
| `magic-circle` | Lingkaran sihir berputar untuk pemuat, atau pengisi daya kalau diberi nilai. |
| `heraldic-flag` | Panji kain yang berkibar. Lewatkan kursor untuk memanggil angin kencang. |
| `coat-of-arms` | Lambang keluarga yang dirakit dari pembagian perisai, warna, simbol, dan semboyan. |
| `faction-standing` | Timbangan reputasi yang miring dari dibenci sampai dihormati. |
| `chronicle` | Garis waktu dari untaian medali. Buka satu medali untuk membaca kisahnya. |
| `scene` | Latar lukisan untuk layar game: puncak, hutan, gua, balai, atau gambarmu sendiri lewat `image`. Lapisannya bergeser mengikuti kursor. |

## Pengembangan

```bash
npm install
npm run dev
```

| Lokasi | Isi |
| --- | --- |
| `src/components/fantasy` | Kode komponen |
| `src/lib/fantasy-sfx.ts` | Resep dan mesin suara |
| `src/lib/fantasy-fx.ts` | Partikel, getaran, dan cahaya kursor |
| `src/lib/fantasy-art.ts` | Alamat ilustrasi |
| `public/art` | Ilustrasi tokoh, bos, dan latar |
| `src/demos` | Contoh yang tampil di docs |
| `scripts/theme.mjs` | Warna, bentuk, hiasan, dan animasi tiap tema |
| `scripts/realms.json` | Daftar tema untuk docs dan registry |
| `scripts/components/*.json` | Daftar komponen dan layar untuk docs dan registry |
| `public/r` | Registry hasil generate. Jalankan `npm run registry` setelah mengubah komponen, lalu ikut di-commit |

`npm run build` gagal kalau ada teks di tema mana pun yang kontrasnya di bawah WCAG AA.

Setiap push ke `main` membangun ulang docs dan menerbitkannya ke branch `gh-pages`.

## Lisensi

MIT
