const BASE = "http://localhost:3000/tareas";

async function peticion(descripcion, url, options) {

    const response = await fetch(url, options);

    const data = await response.json();

    console.log(`\n${descripcion} -> ${response.status}`);

    console.log(data);

}

const json = (method, body) => ({

    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)

});

await peticion("GET todas", BASE);

await peticion("POST nueva", BASE, json("POST", { titulo: "Nueva tarea" }));

await peticion("POST sin titulo", BASE, json("POST", {}));

await peticion("GET por id", `${BASE}/2`);

await peticion("GET id inexistente", `${BASE}/999`);

await peticion("PATCH", `${BASE}/2`, json("PATCH", { titulo: "Titulo editado", completada: true }));

await peticion("DELETE", `${BASE}/2`, { method: "DELETE" });

await peticion("POST tras eliminar (id no se reutiliza)", BASE, json("POST", { titulo: "Otra" }));