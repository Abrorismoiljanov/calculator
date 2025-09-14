import React, { useState } from "react";
import "./style.css"
import Button from "../buttons/button";

function ButtonLabel({onClick, Clear, Equal}){

    let [ButtonSize, SetButtonSize] = useState(100);
    let [ButtonColor, SetButtonColor] = useState("orange");

    return(
        <>
        <div className="ButtonLabel">
            <div className="numbers">
                <Button Name={"1"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick} />
                <Button Name={"2"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick} />
                <Button Name={"3"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                 <Button Name={"+"} backcolor={"green"} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"4"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick} />
                <Button Name={"5"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"6"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                 <Button Name={"-"} backcolor={"green"} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"7"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"8"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"9"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                 <Button Name={"x"} backcolor={"green"} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"0"} backcolor={ButtonColor} height={ ButtonSize +"px"} width={ "340px"}  onClick={onClick}   />
                 <Button Name={"/"} backcolor={"green"} height={ ButtonSize +"px"} width={ ButtonSize+"px"} onClick={onClick}/>
                <Button Name={"C"} backcolor={"blue"} height={ "90px"} width={ "100px"} onClick={Clear}/>
                <Button Name={"="} backcolor={ButtonColor} height={ "90px"} width={ "350px"} onClick={Equal}/>
            </div>
        </div>
        </>
    )
}

export default ButtonLabel