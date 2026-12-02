const pool = require("./db");
const cors = require("cors");
const express = require("express");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("Selamat datang di server backend peminjaman alat")
});
// read
app.get("/api/alat", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM alat");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

app.get("/api/peminjaman", async (req, res)=>{
    try{
        const result = await pool.query("SELECT * FROM peminjaman");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

app.get("/api/kategori_alat", async (req, res)=>{
    try{
        const result = await pool.query("SELECT * FROM kategori_alat");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});
//delete
app.delete("/api/alat/:id", async (req, res)=>{
    try{
        const {id} = req.params;
        const q = "DELETE FROM alat WHERE id_alat = $1 RETURNING *";
        const result = await pool.query(q,[id]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

app.delete("/api/peminjaman/:id_peminjaman", async (req, res)=>{
try{    
    const {id_peminjaman} = req.params;
    const query = "DELETE FROM peminjaman WHERE id_peminjaman = $1 RETURNING *";
    const result = await pool.query(query,[id_peminjaman])
    res.json(result.rows);
} catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Terjadi error pada server"});
}
});

app.delete("/api/kategori_alat/:id_kategori", async (req, res)=>{
    try{
        const {id_kategori} = req.params;
        const query = "DELETE FROM kategori_alat WHERE id_kategori = $1 RETURNING *";
        const result = await pool.query(query,[id_kategori]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

// post
app.post("/api/alat", async (req, res)=>{
    try{
        const {id_kategori, nama_alat, kondisi, stok, lokasi} = req.body;
        const query = `INSERT INTO alat(id_kategori, nama_alat, kondisi, stok, lokasi) 
        VALUES($1, $2, $3, $4, $5) RETURNING *`;
        const result = await pool.query(query,[id_kategori, nama_alat, kondisi, stok, lokasi]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

app.post("/api/kategori_alat/", async (req, res) =>{
    try{
        const {nama_kategori, deskripsi} = req.body;
        const query = `INSERT INTO kategori_alat (nama_kategori, deskripsi) VALUES ($1, $2) RETURNING *`;
        const result = await pool.query(query,[nama_kategori, deskripsi]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server" });
    }
});

app.post("/api/peminjaman", async (req, res)=>{
    try{
        const {id_alat, nama_peminjam, kelas, tanggal_pinjam, tanggal_kembali, jumlah, status} = req.body;
        const query = `INSERT INTO peminjaman (id_alat, nama_peminjam, kelas, tanggal_pinjam, tanggal_kembali, jumlah, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`;
        const result = await pool.query(query,[id_alat, nama_peminjam, kelas, tanggal_pinjam, tanggal_kembali, jumlah, status]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server" });
    }
});

//update
app.patch("/api/alat/:id_alat", async (req, res) =>{
    try{
        const{id_alat} = req.params;
        const {id_kategori, nama_alat, kondisi, stok, lokasi} = req.body;
        const query = `UPDATE alat SET id_kategori = COALESCE ($1, id_kategori),
                       nama_alat = COALESCE ($2, nama_alat),
                       kondisi = COALESCE ($3, kondisi),
                       stok = COALESCE ($4, stok),
                       lokasi = COALESCE ($5, lokasi)
                       WHERE id_alat = $6 RETURNING *`;
        const result = await pool.query(query,[id_kategori, nama_alat, kondisi, stok, lokasi, id_alat]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server" });
    }
});

app.patch("/api/kategori_alat/:id_kategori", async (req, res) => {
    try{
        const{id_kategori} = req.params;
        const {nama_kategori, deskripsi,id} = req.body;
        const query = `UPDATE kategori_alat SET nama_kategori = COALESCE ($1, nama_kategori),
        deskripsi = COALESCE ($2, deskripsi)
        WHERE id_kategori = $3 RETURNING *`;
        const result = await pool.query(query,[nama_kategori, deskripsi, id_kategori]);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({error : "Terjadi error pada server"});
    }
});

app.patch("/api/peminjaman/:id_peminjaman", async (req, res) =>{
    try{
        const{id_peminjaman} = req.params;
        const query = `UPDATE peminjaman SET status = 'Dikembalikan',
        tanggal_kembali = CURRENT_DATE 
        WHERE id_peminjaman = $1 AND status = 'Dipinjam' RETURNING *`;
        const result = await pool.query(query,[id_peminjaman]);
        res.json(result.rows);
    } catch (err){
        console.error(err.message);
        res.status(500).json({ error: "Terjadi error pada server"});
    }
});

// Menjalankan server pada port 5000
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server berhasil berjalan di https://localhost:${PORT}`);
});