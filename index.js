const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/calcularPrestamo', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calcularPrestamo', (req, res) => {

    const { nombre, prestamo, meses, interes } = req.body;

    if (!nombre || !prestamo || !meses || !interes) {
        return res.status(400).json({ error: "Datos incompletos" });
    }

    const tasaMensual = interes / 100 / 12;

    const cuota = (prestamo * tasaMensual) /
        (1 - Math.pow(1 + tasaMensual, -meses));

    res.json({
        nombre,
        prestamo,
        meses,
        interes,
        cuota: cuota.toFixed(2)
    });
});

const PORT = process.env.PORT || 4321;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});