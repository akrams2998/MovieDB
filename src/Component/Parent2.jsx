import React, { useLayoutEffect, useRef } from "react";

export default function Parent2(){

let x1 = useRef();
let x2 = useRef();
let x3 = useRef();
let x4 = useRef();



useLayoutEffect(()=>{

x1.current.style.display = 'none';
x2.current.style.display = 'none'

},[])

function myfunc(){

    let data1 = x3.current.value;
    let data2 = x4.current.value;

}

    return(

        <div>
<h1>useLayoutEffect Hook :</h1>

<input type="text" placeholder="Username" className="boder" />


<input type="text" placeholder="Username" className="boder" />


        </div>

    )
    
}