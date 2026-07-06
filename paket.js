import db from "./Config/db.js";

// =====================
// GET ALL TARIF
// =====================
export const getAllTarif = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM tarif");

        res.json({
            success: true,
            data: rows
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// GET KOTA LIST
// =====================
export const getKotaList = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM kota");

        res.json({
            success: true,
            data: rows
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// CREATE PAKET
// =====================
export const createPaket = async (req, res) => {
    try {
        const {
            nama_barang,
            berat,
            asal,
            tujuan,
            kurir
        } = req.body;

        if (!nama_barang || !berat || !asal || !tujuan) {
            return res.status(400).json({
                success: false,
                message: "Data tidak lengkap"
            });
        }

        const no_resi = "PKT" + Date.now();

        await db.query(
            `INSERT INTO paket 
            (idusers, nama_barang, berat, asal, tujuan, kurir, status, no_resi) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.user.id,
                nama_barang,
                berat,
                asal,
                tujuan,
                kurir || "JNE",
                "pending",
                no_resi
            ]
        );

        res.json({
            success: true,
            message: "Paket berhasil dibuat",
            no_resi
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// GET ALL PAKET (INI PENTING BUAT DASHBOARD)
// =====================
export const getAllPaket = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM paket WHERE idusers = ? ORDER BY id DESC",
            [req.user.id]
        );

        res.json({
            success: true,
            data: rows || []
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// GET PAKET BY ID
// =====================
export const getPaketById = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM paket WHERE id = ? AND idusers = ?",
            [req.params.id, req.user.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Paket tidak ditemukan"
            });
        }

        res.json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// LACAK PAKET
// =====================
export const lacakPaket = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM paket WHERE no_resi = ?",
            [req.params.no_resi]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Resi tidak ditemukan"
            });
        }

        res.json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// =====================
// UPDATE STATUS PAKET
// =====================
export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;

        await db.query(
            "UPDATE paket SET status = ? WHERE id = ?",
            [status, req.params.id]
        );

        res.json({
            success: true,
            message: "Status berhasil diupdate"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};