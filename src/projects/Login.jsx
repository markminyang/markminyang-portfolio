import '../App.css'
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useNavigate } from 'react-router-dom'

function Login() {

    const [Logg,setLogg] = useState("Login");
    const [email,setEmail] = useState("");
    const [email2,setEmail2] = useState("");
    const [password,setPassword] = useState("");
    const [password2,setPassword2] = useState("");
    const [password3,setPassword3] = useState("");
    const [terms,setTerms] = useState(false);
    const [message,setMessage] = useState("");
    const [message2,setMessage2] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [showPassword3, setShowPassword3] = useState(false);
    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();

        if(!email || !password) {
            setMessage("Fill all feilds!");
            return;
        }

        const pattern = /^[a-zA-Z0-9]+@[a-z]+\.[a-z]{2,}$/;
        const validEmail = pattern.test(email);
        if(!validEmail) {
            setMessage("Invalid email format!");
            return;
        }
        setMessage("Login successful!");
    }

        function handleSubmit(e) {
        e.preventDefault();

        if(!email2 || !password2 || !password3) {
            setMessage2("Fill all feilds!");
            return;
        }

        const pattern = /^[a-zA-Z0-9]+@[a-z]+\.[a-z]{2,}$/;
        const validEmail = pattern.test(email2);
        if(!validEmail) {
            setMessage2("Invalid email format!");
            return;
        }
        if(password2!==password3) {
            setMessage2("Passwords are inconsistent!");
            return;
        }
        if(terms!==true) {
            setMessage2("Please agree to terms and conditions!");
            return;
        }
        setMessage2("Sign Up successful!");
    }
    
    return (
        <>

        <div className="login-page">
        
            {(Logg==="Login")? 
            <div className="form-div">
                <h1>Log In</h1>
                <p>{message}</p>
                <div className="top-btn-div">
                    <button className="log1">Log In</button>
                    <button onClick={()=>setLogg("SignUp")} className="log2">Sign Up</button>
                </div>
                <form onSubmit={handleLogin} className="form">
                    <div className="form-item">
                        <label htmlFor="email">Email</label>
                        <input value ={email} onChange={(e)=>setEmail(e.target.value)} id="email" type="email" placeholder="johndoe@gmail.com" required/>
                    </div>
                    <div className="form-item">
                        <label htmlFor="password">Password</label>
                        <div className="password-wrapper">
                            <input value={password} onChange={(e)=>setPassword(e.target.value)} id="password" type={showPassword ? "text" : "password"} placeholder="***************" required/>
                            <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div><br />
                    <input className="submit" type="submit" value="Log In" />
                </form>
                <p>Not a member? <a onClick={()=>setLogg("SignUp")}>Sign Up</a></p>
            </div>

            : 

            <div className="form-div">
                <h1>Sign Up</h1>
                <p>{message2}</p>
                <div className="top-btn-div">
                    <button onClick={()=>setLogg("Login")}  className="log2">Log In</button>
                    <button className="log1">Sign Up</button>
                </div>
                <form onSubmit={handleSubmit} className="form" >
                    <div className="form-item">
                        <label htmlFor="email2">Email</label>
                        <input value ={email2} onChange={(e)=>setEmail2(e.target.value)} id="email2" type="email" placeholder="johndoe@gmail.com" required/>
                    </div>
                    <div className="form-item">
                        <label htmlFor="password2">Password</label>
                        <div className="password-wrapper">
                            <input value={password2} onChange={(e)=>setPassword2(e.target.value)} id="password2" type={showPassword2 ? "text" : "password"} placeholder="***************" required/>
                            <button type="button" className="password-toggle" onClick={() => setShowPassword2(!showPassword2)} >
                                {showPassword2 ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <div className="form-item">
                        <label htmlFor="password3">Confirm Password</label>
                        <div className="password-wrapper">
                            <input value={password3} onChange={(e)=>setPassword3(e.target.value)} id="password3" type={showPassword3 ? "text" : "password"} placeholder="***************" required/>
                            <button type="button" className="password-toggle" onClick={() => setShowPassword3(!showPassword3)} >
                                {showPassword3 ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <div className="form-terms">
                        <input checked={terms} onChange={(e)=>setTerms(e.target.checked)} type="checkbox" id="terms" />
                        <label htmlFor="terms">I agree to the terms & conditions</label>
                    </div>
                    
                    <input className="submit" type="submit" value="Sign Up" />
                </form>
                
            </div>
            

            } 

            <div className="back-div">
                <p id="back" onClick={()=>navigate('/')}>◀  Back to main page</p>

            </div>
            
        </div>

            
        </>
    );
}

export default Login