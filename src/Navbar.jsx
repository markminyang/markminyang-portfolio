import "./App.css"
import logo from './assets/LOGO-01.png'
import LOGO2 from './assets/LOG1.png'

function Navbar(){

        return (
            <>
                <div className="nav-div">
                    <img id="nav-logo" className="nav-logo" src={LOGO2} height="80px" />
                    <ul className="list-dad">
                        <li className="list-son"><a href="#abouttab">About</a></li>
                        <li className="list-son"><a href="#skillstab">Skills</a></li>
                        <li className="list-son"><a href="#certtab">Certifications</a></li>
                        <li className="list-son"><a href="#projectstab">Projects</a></li>
                        <li className="list-son"><a href="#contacttab">Contact</a></li>
                    </ul>
                    <a className="btn-link" href="#contacttab"><button className="hire-btn">Hire Me</button></a>
                </div>
                
                <div className="back-drop"></div>
            </>
        );
}

export default Navbar