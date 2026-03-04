import { useState } from "react";

function Lista() {
    const [nombres, setNombres] = useState(["Ana", "Luis", "carlos", "Danuel", "Gabriel"]); 
    return (
        <div>
            <ul>
                {nombres.map ((nombre, index) => (
                    <li key={index}>{nombre}</li>
                ))}
            </ul>
            <button onClick={() => setNombres (nombres.slice (0,-1))}>
                Eliminar Ultimo
            </button>
        </div>
    )
}

export default Lista;