import '../App.css'
import code from "../assets/code.svg"
import framework from "../assets/framework.svg"
import paint from "../assets/paint.svg"

function Skills() {

    return (
        <>
            <div className="skills-backdrop">
                <div id="certifications" className="cert-header">
                    <p  id="skillstab" className="para">MY ARSENAL</p><br />
                    <p className="para2">Skills & <span className="cred">Technologies</span></p>
                    <br /> <br />
                </div>

                <div className="skill-container-main">
                    <div className="skill-container">
                        <img className="skill-logo" src={code}/>
                        <h3>Frontend Core</h3>
                        <div className="skill-sub">
                            <p className="skill-item">HTML</p>
                            <p className="skill-item">CSS3</p>
                            <p className="skill-item">JavaScriptES6+</p>
                        </div>
                    </div>
                    <div className="skill-container">
                        <img className="skill-logo" src={framework}/>
                        <h3>Frameworks</h3>
                        <div className="skill-sub">
                            <p className="skill-item">React.js</p>
                            <p className="skill-item">Bootstrap</p>
                            <p className="skill-item">Tailwind CSS</p>
                        </div>
                    </div>
                    <div className="skill-container">
                        <img className="skill-logo" src={paint}/>
                        <h3>Styling</h3>
                        <div className="skill-sub">
                            <p className="skill-item">Responsive design</p>
                            <p className="skill-item">Flex box / Grid</p>
                        </div>
                    </div>
                </div>
            </div>
            
        </>
    );
}

export default Skills