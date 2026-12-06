import { Router } from "express";

const TareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "tarea1",
        completada: false
    }
];

let siguienteId = Math.max(0, ...tareas.map(t => t.id)) + 1;

function generarId() {
    return siguienteId++;
}

function parsearId(valor) {
    if (!/^\d+$/.test(valor)) return null;
    const id = Number(valor);
    return id > 0 ? id : null;
}

function tituloValido(titulo) {
    return typeof titulo === "string" && titulo.trim() !== "";
}

TareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

TareasRouter.get("/:id", (req, res) => {
    const id = parsearId(req.params.id);
    if (id === null) {
        return res.status(400).json({ message: "El id debe ser un número entero positivo" });
    }

    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.status(200).json(tarea);
});

TareasRouter.post("/", (req, res) => {
    const { titulo } = req.body ?? {};

    if (titulo === undefined) {
        return res.status(400).json({ message: "El titulo es obligatorio" });
    }
    if (!tituloValido(titulo)) {
        return res.status(400).json({ message: "El titulo debe ser un texto no vacío" });
    }

    const nuevaTarea = {
        id: generarId(),
        titulo: titulo.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

TareasRouter.patch("/:id", (req, res) => {


    const id = parsearId(req.params.id);

    if (id === null) {

        return res.status(400).json({ message: "El id debe ser un número entero positivo" });


    }


    const { titulo, completada } = req.body ?? {};


    if (titulo === undefined && completada === undefined) {

        return res.status(400).json({ message: "Debes enviar titulo y/o completada" });
    }


    if (titulo !== undefined && !tituloValido(titulo)) {

        return res.status(400).json({ message: "El titulo debe ser un texto no vacío" });
        

    }


    if (completada !== undefined && typeof completada !== "boolean") {

        return res.status(400).json({ message: "completada debe ser true o false" });
    }


    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    if (titulo !== undefined) tarea.titulo = titulo.trim();

    if (completada !== undefined) tarea.completada = completada;

    res.status(200).json(tarea);
});

TareasRouter.delete("/:id", (req, res) => {


    const id = parsearId(req.params.id);

    if (id === null) {


        return res.status(400).json({ message: "El id debe ser un número entero positivo" });

    }

    const indice = tareas.findIndex(t => t.id === id);

    if (indice === -1) {

        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    const [eliminada] = tareas.splice(indice, 1);

    res.status(200).json({ message: "Tarea eliminada", tarea: eliminada });


});

export default TareasRouter;