import phone from "../assets/phone.svg"
import mail from "../assets/mail.svg"
import search from "../assets/search.svg"
import '../App.css'

function Contacts() {

    return (
        <>
            <div className="cert-header">
                <p  id="contacttab" className="para">GET IN TOUCH</p><br />
                <p id="cont" className="para2">Let's <span className="cred">Connect</span></p><br />
                <p className="contact-text" id="contact-text">I build responsive, user-friendly web applications. Have a project in mind? Let's connect and bring it to life!</p>
            
            </div>

            <div className="skill-container-main">
                <div className="skill-container comm" id="comm3">
                    <img className="skill-logo contact-logo" src={mail}/>
                    <h3>Email</h3>
                    <div className="skill-sub">
                        <p className="skill-item2">markminyang@gmail.com</p>
                    </div>
                </div>
                <div className="skill-container comm" id="comm2">
                    <img className="skill-logo contact-logo" src={phone}/>
                    <h3>Phone</h3>
                    <div className="skill-sub">
                        <p className="skill-item2">+256 775 984 788</p>
                    </div>
                </div>
                <div className="skill-container comm" id="comm">
                    <img className="skill-logo contact-logo" src={search}/>
                    <h3>LinkedIn</h3>
                    <div className="skill-sub">
                        <p className="skill-item2" >Mark Minyang</p>
                    </div>
                </div>
                
            </div>
        </>
    );
}

export default Contacts