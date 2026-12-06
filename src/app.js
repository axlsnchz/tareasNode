import express from "express";
import cors from "cors";

import TareasRouter from "./service/tareasService.js";


const app = express();

app.use(cors());

app.use(express.json());


app.get("/", (req, res)=> {

    res.send("Hola mundo desde mi proyecto de express")


})

app.use("/tareas", TareasRouter)

app.use((req, res) => {

    res.status(404).json({ message: "Ruta no encontrada" })
})

app.use((err, req, res, next) => {

    if (err.type === "entity.parse.failed") {

        return res.status(400).json({ message: "El JSON enviado no es valido" })

    }
    console.error(err)

    res.status(500).json({ message: "Error interno del servidor" })


})

export default app;