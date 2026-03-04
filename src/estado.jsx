import { useState } from "react";

function Estado() {
    const [Numero, setNuemero] = useState(0); 
    return (
        <div>
            <h3>Contador: {Numero}</h3>
            <button onClick={() =>setNuemero(Numero+1)}>Aumentar</button>
            <button onClick={() =>setNuemero(Numero-1)}>Disminuir</button>
            <button onClick={() =>setNuemero(0)}>Resetear</button>
        </div>
    )
}

export default Estado