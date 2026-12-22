import React from "react";

export default function Image({p1}){

    if(p1===null){

        throw new Error('Image Path not Found')
    }

    return(

        <img src={import.meta.env.VITE_IMAGEPATH+p1}  />

    )

}
