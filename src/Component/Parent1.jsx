import React, { useMemo, useState } from "react";

export default function Parent1(){

const[count, setCount] = useState(10);
const[dis, setDis] = useState(20);

console.log('comp render', count);

useMemo(()=>{
console.log('start');

let amount = 10000;
let discount = dis;
let finalPrice = amount - (amount * discount/100)

console.log(finalPrice);
console.log('end');


},[dis]);

return(
<div className="'box-content">

<h1>useMemo Hook :</h1>

{count}

<button className ="border" onClick={()=>{setCount(count+1)}}> Changes</button>
<br />
<br />
<button className ="border" onClick={()=>{setDis(dis+1)}}> Changes1</button>


</div>


)

}