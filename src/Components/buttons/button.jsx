import React, { useState } from "react";
import "./style.css"

function Button({Name, height, width, backcolor, color,onClick}){


    return(
        <>
        <button className="button" 
        style={{height: height, width: width, backgroundColor: backcolor}} 
        onClick={() => onClick(Name)}>
            {Name}
            </button>
        </>
    )
}

export default Button