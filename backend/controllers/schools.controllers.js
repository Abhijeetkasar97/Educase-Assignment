const geolib = require("geolib")
const db = require("../configs/db.configs")

exports.addSchool = (req, res) => {
    const { name, address, latitude, longitude } = req.body

    if (!name || !address || latitude == null || longitude == null) {
        return res.status(400).json({
            message: "All fields are required"
        })
    }

    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({
            message: "Invalid latitude or longitude"
        })
    }

    const sql = "INSERT INTO schools (name,address,latitude,longitude) VALUES (?,?,?,?)"

    db.query(sql, [name, address, latitude, longitude], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message })
        }

        res.status(201).json({
            message: "School added successfully",
            id: result.insertId
        })
    })
}

exports.listSchools = (req, res) => {
    db.query("SELECT * FROM schools", (err, schools) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({
            message: "Schools sorted by proximity",
            data: schools,
        });
    });
}