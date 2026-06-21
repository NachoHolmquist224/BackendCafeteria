import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

console.log("El backend de la cafetería está corriendo...");



app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
