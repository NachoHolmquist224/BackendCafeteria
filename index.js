import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

console.log("El backend de la cafetería está corriendo...");

app.get("/api/productos", (req, res) => {
  res.json(["Medialuna", "Café con leche", "Tostado", "Factura con crema"]);
});

app.get("/api/promo", (req, res) => {
    res.json({ promo: "¡Hoy 2x1 en licuados! y ademas un descuento del 20% en tu próxima compra!" });
});

app.get("/api/horarios", (req, res) => {
  res.json({ horarios: "Lunes a viernes: 7:00 - 20:00, Sábados y domingos: 8:00 - 18:00" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
