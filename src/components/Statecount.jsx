import { useState } from "react";

export default function Statecount(){
    const [Current,setCurrent] = useState(0)
    return(
        <main className="count">
            <p>The guy teaching this tutorial will say state {Current} times.</p>
            <button  onClick={()=>(setCurrent(prevCurrent=>(prevCurrent+1)))}  className="one">+</button>
            <div    className="two">{Current}</div>
            <button   onClick={()=>(setCurrent(prevCurrent=>(prevCurrent-1)))} className="three">-</button>
        </main>
    )   
}