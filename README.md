
# TaskFlow - Full-Stack Todo List

TaskFlow adalah aplikasi manajemen tugas berbasis web yang dikembangkan menggunakan Express.js, MySQL, HTML, CSS, dan JavaScript.

## Fitur
- Menambahkan tugas.
- Menampilkan daftar tugas.
- Mengedit tugas.
- Menghapus tugas.
- Mengubah status tugas.
- Pencarian dan filter tugas.
- Ringkasan jumlah tugas.

## Teknologi
- Node.js
- Express.js
- MySQL
- HTML5
- CSS3
- JavaScript
- mysql2
- dotenv

## Instalasi

1. Clone repository:
   ```bash
   git clone https://github.com/madepasekdarmaputra-hue/pemweb-lab14-todo-42530012.git
   ```

2. Masuk ke folder proyek:
   ```bash
   cd pemweb-lab14-todo-42530012
   ```

3. Instal dependensi:
   ```bash
   npm install
   ```

4. Buat database MySQL menggunakan file `database.sql`.

5. Salin `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi database.

6. Jalankan aplikasi:
   ```bash
   npm run dev
   ```

7. Buka aplikasi melalui:
   `http://localhost:3000`

## API Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/tasks | Menampilkan tugas |
| GET | /api/tasks/:id | Detail tugas |
| POST | /api/tasks | Menambah tugas |
| PUT | /api/tasks/:id | Mengubah tugas |
| DELETE | /api/tasks/:id | Menghapus tugas |

## Repository
https://github.com/madepasekdarmaputra-hue/pemweb-lab14-todo-42530012
