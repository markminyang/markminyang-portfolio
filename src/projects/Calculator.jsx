import '../App.css'
import { useNavigate } from 'react-router-dom'
import { useState } from "react"

function Calculator() {

    const navigate = useNavigate();
    const [display,setDisplay] = useState("");

    function calculate() {
        try {
        setDisplay(eval(display).toString());
    }
    catch {
        setDisplay("Error");
    }
    }

    function clear() {
        setDisplay("");
    }

    return(
        <>
            <div id="calculator">

                <input 
                        type="text"  
                        id="display" 
                        readOnly
                        value={display}/>

                <div className="keys">
                    
                    <button id="operator-btn" onClick={()=>setDisplay(display + "+")}>+</button>
                    <button onClick={()=>setDisplay(display + "7")}>7</button>
                    <button onClick={()=>setDisplay(display + "8")}>8</button>
                    <button onClick={()=>setDisplay(display + "9")}>9</button>
                    <button id="operator-btn1" onClick={()=>setDisplay(display + "-")}>-</button>
                    <button onClick={()=>setDisplay(display + "4")}>4</button>
                    <button onClick={()=>setDisplay(display + "5")}>5</button>
                    <button onClick={()=>setDisplay(display + "6")}>6</button>
                    <button id="operator-btn2" onClick={()=>setDisplay(display + "*")}>*</button>
                    <button onClick={()=>setDisplay(display + "1")}>1</button>
                    <button onClick={()=>setDisplay(display + "2")}>2</button>
                    <button onClick={()=>setDisplay(display + "3")}>3</button>
                    <button id="operator-btn3" onClick={()=>setDisplay(display + "/")}>/</button>
                    <button onClick={()=>setDisplay(display + "0")}>0</button>
                    <button id="operator-btn4" onClick={()=>setDisplay(display + ".")}>.</button>
                    <button onClick={calculate}>=</button>
                    <button id="operator-btn5" onClick={clear}>C</button>
                </div>
            </div><br /><br /><br />

            <div className="back-div">
                <p id="back" onClick={()=>navigate('/')}>◀  Back to main page</p>
            </div>
        </>
    
    );
}

export default Calculator