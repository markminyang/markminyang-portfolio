import '../App.css'
import { useState,useEffect } from "react"
import { useNavigate } from 'react-router-dom'

function StopWatch() {

    const [time,setTime] = useState(0);
    const [run,setRun] = useState(false);
    const navigate = useNavigate();
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor(time / 60000) % 60;
    const seconds = Math.floor(time / 1000) % 60;
    const milliseconds = Math.floor(time / 10) % 100;

    useEffect(() => {

    let interval;

    if (run) {
        interval = setInterval(() => {
            setTime(prevTime => prevTime + 10);
        }, 10);
    }

    return () => clearInterval(interval);

    }, [run]);

    return (
        <>
            <div className="stop-main">
            <div className="stop-container">
                <h1>Stop Watch</h1>
                <div className="time">
                    {String(hours).padStart(2, '0')}:
                    {String(minutes).padStart(2, '0')}:
                    {String(seconds).padStart(2, '0')}:
                    {String(milliseconds).padStart(2, '0')}
                </div>
                <div className="controls">
                    <button onClick={()=>setRun(true)} id="start">Start</button>
                    <button onClick={()=>setRun(false)} id="stop">Stop</button>
                    <button onClick={()=>{setRun(false); setTime(0)}}id="reset">Reset</button>
                </div>
            </div>

            <div className="back-div">
                <p id="back" onClick={()=>navigate('/')}>◀  Back to main page</p>
            </div>
            </div>
        </>
    );
}

export default StopWatch