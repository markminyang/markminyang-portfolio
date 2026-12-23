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
import React1 from "../assets/React-Basics.jpg"
import UI from "../assets/UI-UX.jpg"
import AdvancedReact from "../assets/Advanced-React.jpg"
import META from "../assets/Certified-META.jpg"

function Certs() {

    return (
        <>
            <div className="cert-header">
                <p  id="certtab" className="para">ACHIEVEMENTS</p><br />
                <p className="para2">Cerifications & <span className="cred">Credentials</span></p>
                <br /> <br />
            </div>
            
                <div className="cert-container">

                    <div className="cert-item">
                        <img src={META} />
                        <div class="text">
                            <p className="top">Certified META Front-End Developer</p>
                            <p>META . 2026</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={AdvancedReact} />
                        <div class="text">
                            <p className="top">Advanced React</p>
                            <p>META . 2026</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={React1} />
                        <div class="text">
                            <p className="top">React Basics</p>
                            <p>META . 2026</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={UI} />
                        <div class="text">
                            <p className="top">UI UX Design</p>
                            <p>META . 2026</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={FrontEndDevelopment} />
                        <div class="text">
                            <p className="top">Front End Development</p>
                            <p>META . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={HTMLCSS} />
                        <div class="text">
                            <p className="top">HTML & CSS</p>
                            <p>META . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={JavaScript} />
                        <div class="text">
                            <p className="top">Programming with JavaScript</p>
                            <p>META . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={Version} />
                        <div class="text">
                            <p className="top">Version Control</p>
                            <p>META . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={ibm} />
                        <div class="text">
                            <p className="top">Web Development Fundamentals</p>
                            <p>IBM Skillsbuild . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={jsinstitue} />
                        <div class="text">
                            <p className="top">Certified Entry Web Developer</p>
                            <p>JS Institute . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={HTMLEssentials} />
                        <div class="text">
                            <p className="top">HTML Essentials</p>
                            <p>JS Institute . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={CSSEssentials} />
                        <div class="text">
                            <p className="top">CSS Essentials</p>
                            <p>JS Institute . 2025</p>
                        </div>
                    </div>
                    <div className="cert-item">
                        <img src={JavaScriptEssentials} />
                        <div class="text">
                            <p className="top">JavaScript Essentials</p>
                            <p>JS Institute . 2025</p>
                        </div>
                    </div>

                </div>
            
        </>
    );
}

export default Certs