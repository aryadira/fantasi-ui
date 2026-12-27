# Fantasi UI

Komponen React bergaya fantasi dengan empat tema, dibangun dengan Tailwind CSS 4 dan Radix. Dipasang lewat shadcn CLI, jadi kodenya disalin ke proyekmu dan bebas kamu ubah.

**[Lihat semua komponen](https://aryadira.github.io/fantasi-ui/)**

## Pasang

Butuh proyek React dengan Tailwind CSS 4 dan shadcn yang sudah di-init.

1. Daftarkan registry di `components.json`:

   ```json
   {
     "registries": {
       "@fantasi": "https://raw.githubusercontent.com/aryadira/fantasi-ui/main/public/r/{name}.json"
     }
   }
   ```

2. Tambahkan komponen:

   ```bash
   npx shadcn@latest add @fantasi/potion
   ```

## Tema

Tema mengubah warna, huruf, bentuk sudut, hiasan, suara, dan tempo gerak. Kode komponennya tetap sama. Semua tema punya mode terang dan gelap (class `.dark`).

| Tema | Perintah | `data-realm` |
| --- | --- | --- |
| Manuskrip | bawaan | tidak perlu |
| Epic | `npx shadcn@latest add @fantasi/realm-epic` | `epic` |
| Celestial | `npx shadcn@latest add @fantasi/realm-celestial` | `celestial` |
| Dark | `npx shadcn@latest add @fantasi/realm-grim` | `grim` |

Aktifkan untuk seluruh halaman, atau hanya sebagian:

```html
<html data-realm="celestial">

<section data-realm="grim">...</section>
```

Id tema Dark adalah `grim` supaya tidak tertukar dengan mode gelap.

Tema Manuskrip hanya menambah warna yang dibutuhkan komponen. Untuk mengganti warna dasar shadcn milikmu juga, jalankan `npx shadcn@latest add @fantasi/realm`.

## Suara

Komponen yang bisa disentuh punya efek suara, dan karakternya mengikuti tema. Suaranya dibuat dengan Web Audio, jadi tidak ada file audio. Suara menyala secara bawaan.

```tsx
import { SoundToggle } from "@/components/fantasi/sound-toggle"
import { playSfx, setSfxEnabled, setSfxVolume } from "@/lib/fantasi-sfx"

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
import { Potion } from "@/components/fantasi/potion"

<Potion label="Progres unggahan" value={65} tone="mana" />
```

## Komponen

| Nama | Kegunaan |
| --- | --- |
| `button` | Tombol bersudut lekuk dengan lima pigmen. |
| `rarity-badge` | Label kelangkaan dari biasa sampai legendaris. Jumlah permata ikut menandai tingkatnya, jadi tidak bergantung pada warna. |
| `frame` | Kartu berbingkai ganda dengan permata di tiap sudut. |
| `divider` | Pemisah bagian berbentuk permata atau pedang. |
| `sound-toggle` | Terompet untuk menyalakan dan membisukan semua efek suara. Pilihannya diingat browser. |
| `inscription-input` | Input dengan garis tinta yang tergores saat difokuskan. |
| `torch-switch` | Saklar yang menyalakan dan memadamkan obor. |
| `grimoire-tabs` | Tab berupa pita pembatas buku. Pita yang aktif menjulur lebih panjang. |
| `scroll` | Gulungan perkamen yang terbuka dan tertutup. |
| `illuminated` | Paragraf dengan huruf awal berhias seperti naskah kuno. |
| `wax-seal` | Konfirmasi dengan tekan-tahan. Lilin meleleh, lalu stempel tercetak. |
| `potion` | Indikator progres berupa botol ramuan dengan cairan bergelombang. |
| `resource-bar` | Bar HP, mana, stamina, dan XP. Nilai yang hilang meninggalkan jejak sesaat. |
| `spell-slots` | Slot mantra yang bisa dipakai dan dipulihkan. |
| `spell-button` | Tombol kemampuan dengan cooldown melingkar dan hotkey. |
| `d20` | Dadu dua puluh sisi. Angka 20 berkilau emas, angka 1 memerah. |
| `item-card` | Kartu detail barang: kelangkaan, atribut, dan kisahnya. |
| `inventory` | Tas barang yang bisa ditata dengan seret, ketuk, atau keyboard. |
| `quest-log` | Daftar misi dengan tujuan yang bisa dicoret. |
| `dialogue-box` | Kotak percakapan NPC dengan teks mengetik dan pilihan jawaban. |

## Pengembangan

```bash
npm install
npm run dev
```

| Lokasi | Isi |
| --- | --- |
| `src/components/fantasi` | Kode komponen |
| `src/lib/fantasi-sfx.ts` | Resep dan mesin suara |
| `src/demos` | Contoh yang tampil di docs |
| `scripts/theme.mjs` | Warna, bentuk, hiasan, dan animasi tiap tema |
| `scripts/realms.json` | Daftar tema untuk docs dan registry |
| `scripts/components.json` | Daftar komponen untuk docs dan registry |
| `public/r` | Registry hasil generate. Jalankan `npm run registry` setelah mengubah komponen, lalu ikut di-commit |

`npm run build` gagal kalau ada teks di tema mana pun yang kontrasnya di bawah WCAG AA.

Setiap push ke `main` membangun ulang docs dan menerbitkannya ke branch `gh-pages`.

## Lisensi

MIT
