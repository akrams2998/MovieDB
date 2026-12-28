import React, { useState } from "react";
import Child from "./Child";


export default function Parent(){
const [name, setName] = useState('');
const[count, setCount] = useState(10);
console.log('Parent Comp', Math.random(), name);


    return(

        <div className="box-content">
<h1>Memo Function :</h1>

<input type="text" className="border" onChange={(ev)=>{setName(ev.target.value)}} /> {name}

<hr />

{count}

<button onClick={()=>{setCount(count + 1)}}>Changes</button>

<hr />

<Child p1={count} />
        </div>
    )

}