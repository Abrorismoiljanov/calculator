import React, { useEffect } from "react";
import { useState } from "react";
import "./style.css"

import Preview from "../Preview/Preiew";
import ButtonLabel from "../buttonlabel/buttonlabel";

function CalBody(){
     
    const [input, setInput] = useState([]);

       


    const handleButtonClick = (value) => {
     
        const operators = ["+", "-", "x", "/"]
        const last = input[input.length - 1];
        const secondlast = input[input.length - 2];

          if (input.length === 1 && (input[0] === "Error" || input[0] === "Infinity")) {
            setInput([value]);
            return;
        }

        if(operators.includes(last) && operators.includes(value)){
            setInput((prev) => [...prev.slice(0, -1), value]);
        }else{
            setInput((prev) => [...prev, value]);
        }

    };

    const ClearButton = () => {
        setInput([])
    }

    const handleEqual = () => {
          const expression = input.join(""); // "12+3x4"
  
    // Replace 'x' with '*' for JS evaluation
    const jsExpression = expression.replace(/x/g, "*");

    try {
        // Evaluate safely
        const result = eval(jsExpression); // ⚠️ use only for trusted input
        setInput([result.toString()]); // show result as new input
    } catch (error) {
        setInput(["Error"]); // show error if input invalid
    }
    }
return(
    <>
    <div className="CalBody">
    <Preview value={input.join("")}/>
    <ButtonLabel onClick={handleButtonClick} Clear={ClearButton} Equal={handleEqual}/>
    </div>

    </>
)
}

export default CalBody