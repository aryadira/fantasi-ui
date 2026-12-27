# Fantasi UI

Komponen React bergaya manuskrip dan RPG, dibangun dengan Tailwind CSS 4 dan Radix. Dipasang lewat shadcn CLI, jadi kodenya disalin ke proyekmu dan bebas kamu ubah.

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

3. Opsional, pakai seluruh palet Fantasi. Ini mengganti warna dasar shadcn milikmu:

   ```bash
   npx shadcn@latest add @fantasi/realm
   ```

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
| `src/demos` | Contoh yang tampil di docs |
| `scripts/theme.mjs` | Warna, utility, dan animasi |
| `scripts/components.json` | Daftar komponen untuk docs dan registry |
| `public/r` | Registry hasil generate. Jalankan `npm run registry` setelah mengubah komponen, lalu ikut di-commit |

Setiap push ke `main` membangun ulang docs dan menerbitkannya ke branch `gh-pages`.

## Lisensi

MIT
