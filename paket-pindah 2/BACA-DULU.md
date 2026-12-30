# Paket pindah artifact Road Trip (Bintaro → Malang/Batu → Yogyakarta)

## Isi
| Berkas | Fungsi |
|---|---|
| `index.html` | Aplikasi lengkap (jadwal 30 Des–5 Jan, pengeluaran, split bill, catat transfer, scan bon, tanda lunas, kirim dan perbarui status di Sheets). Versi terbaru, 30 Des. |
| `data/expenses.json` | 6 pengeluaran yang sudah tercatat (rincian item, porsi per orang, tanda lunas). |
| `data/payments.json` | 1 transfer manual antar orang (fitur Catat transfer di Split Bill). |
| `data/config-sheet.json` | Link spreadsheet (id) dan nama tab. |
| `data/edits.json` | Edit agenda. Hanya berisi satu edit usang untuk kartu yang sudah dihapus, jadi tidak perlu diimpor. |
| `receipts/` | Foto 6 bon: 2 belanja, bensin, nitrogen, dan 2 Airbnb. Nama berkas `bon-<id pengeluaran>.jpg`. |
| `PROMPT-untuk-Claude-pribadi.txt` | Teks perintah untuk ditempel di Claude akun pribadi. |

Satu foto di artifact lama (gambar tabel perlengkapan acara) tidak terkait bon dan tidak disertakan.

## Langkah
1. Buka Claude di **akun pribadi**. Pakai sesi yang bisa memegang berkas di disk (Claude Code di claude.ai/code, atau Cowork). Chat biasa kurang cocok, karena `index.html` berukuran ±160 KB.
2. Taruh seluruh isi folder ini di folder kerja sesi itu.
3. Tempel isi `PROMPT-untuk-Claude-pribadi.txt`.
4. Setelah URL baru jadi, undang teman dari tombol Share di artifact (peran **Contributor** untuk yang perlu mencatat dan menandai lunas, **Commenter/Viewer** untuk yang hanya melihat).
5. Sambungkan konektor Google Sheets di akun pribadi dengan akun Google yang punya hak edit ke spreadsheet. Artifact meminta izin baca dan ubah nilai (untuk tombol Update paid status).
6. Uji: buka jadwal, catat satu pengeluaran percobaan, lalu hapus.
7. Setelah semua aman, hentikan sharing atau hapus artifact lama di akun kantor.

## Catatan
- Teman tetap perlu akun claude.ai untuk membuka artifact. Pencatatan butuh peran Contributor.
- `index.html` memuat alamat kos titik kumpul (Kost W99, Tegal Rotan), dan folder `receipts/` berisi foto bon (termasuk bukti pemesanan Airbnb dan bon yang mungkin memuat sebagian nomor kartu). Aman dibagikan ke teman satu rombongan, tetapi jangan ditaruh di tempat publik.
- Link lama (`claude.ai/artifact/4asusZah16XDB2KLSESCVR`) tidak ikut berpindah. Bagikan link baru ke teman.
