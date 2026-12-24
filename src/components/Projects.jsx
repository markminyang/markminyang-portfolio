import '../App.css'
import ibm from "../assets/IBMDesign20261212-20-xetay.jpg"
import jsinstitue from "../assets/WebDeveloper.jpg"
import HTMLEssentials from "../assets/HTMLEssentials.jpg"
import CSSEssentials from "../assets/CSSEssentials.jpg"
import JavaScriptEssentials from "../assets/JavaScriptEssentials.jpg"
import FrontEndDevelopment from "../assets/Front-End-Development.jpg"
import HTMLCSS from "../assets/HTMLCSS.jpg"
import JavaScript from "../assets/Programming-with-JavaScript.jpg"
import Version from "../assets/Version-Control.jpg"
import LogDemo from "../assets/LogDemo.png"
import Calc from "../assets/CalcDemo.png"
import Stop from "../assets/StopDemo.png"
import dark_demo from "../assets/dark_demo.png"
import to_do_demo from "../assets/to_do_demo.png"
import { useNavigate } from 'react-router-dom'

function Projects() {

    const navigate = useNavigate();
    
    return (
        <>
            <div className="skills-backdrop">
                <div id="certifications" className="cert-header">
                    <p  id="projectstab" className="para">FEATURED WORK</p><br />
                    <p id="proj" className="para2">My <span className="cred">Projects</span></p>
                    <br /> <br />
                </div>
           

                <div className="cert-container">

                    <div className="cert-item3">
                        <img src={LogDemo} />
                        <div className="text">
                            <p className="top2">Login & Sign-Up Form</p>
                            <p>A responsive authentication interface that allows users to seamlessly switch between Login and Sign-Up forms. Features a clean, modern design with smooth transitions and an intuitive user experience.</p>
                        </div>
                        <div className="demo-div2">
                            <button id="dm">Preview</button>
                            <button id="git" onClick={()=>navigate('/projects/Login')}>Demo</button>
                        </div>                 
                    </div>

                    <div className="cert-item3">
                        <img src={Calc} />
                        <div className="text">
                            <p className="top2">Calculator App</p>
                            <p>A responsive calculator application built with React and JavaScript. It supports basic arithmetic operations, decimal calculations, clearing and deleting input, with an interactive user interface.</p>
                        </div>
                        <div className="demo-div2">
                            <button id="dm">Preview</button>
                            <button id="git" onClick={()=>navigate('/projects/Calculator')}>Demo</button>
                        </div>                 
                    </div>
                    

                    <div className="cert-item3">
                        <img src={Stop} />
                        <div className="text">
                            <p className="top2">Stop Watch App</p>
                            <p>A sleek and responsive stopwatch application designed for accurate time tracking. Easily start, pause, resume, and reset the timer, with a clean interface for effortless time management.</p>
                        </div>
                        <div className="demo-div2">
                            <button id="dm">Preview</button>
                            <button id="git" onClick={()=>navigate('/projects/StopWatch')}>Demo</button>
                        </div>                 
                    </div>

                    <div className="cert-item3">
                        <img src={dark_demo} />
                        <div className="text">
                            <p className="top2">Dark / Light Mode</p>
                            <p>A React application that allows users to switch between light and dark themes, providing a comfortable and customizable viewing experience while reducing eye strain and enhancing visual accessibility.</p>
                        </div>
                        <div className="demo-div2">
                            <button id="dm">Preview</button>
                            <button id="git" onClick={()=>navigate('/projects/DarkMode')}>Demo</button>
                        </div>                 
                    </div>

                    <div className="cert-item3">
                        <img src={to_do_demo} />
                        <div className="text">
                            <p className="top2">To Do List</p>
                            <p>A simple and intuitive task management application that helps users organise daily activities, create and manage tasks, track progress, and stay productive through a clean, user-friendly interface.</p>
                        </div>
                        <div className="demo-div2">
                            <button id="dm">Preview</button>
                            <button id="git" onClick={()=>navigate('/projects/ToDoList')}>Demo</button>
                        </div>                 
                    </div>


                </div>
            </div>
            
        
        </>
    );
}

export default Projects