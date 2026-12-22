import React, { useEffect, useState } from "react";
import axios from 'axios'

export default function useFetchApi (APIPATH, extra =[]){

    const [record , setRecord] = useState([]);

    useEffect(()=>{

axios.get(APIPATH).then(res=>{
setRecord(res.data.results)


})

    }, extra)

    return record;

}