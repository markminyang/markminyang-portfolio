import '../App.css'
import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import dark_mode from "../assets/dark_mode.svg"
import cell_tower from "../assets/cell_tower.svg"
import wifi from "../assets/wifi.svg"
import mobile from "../assets/mobile.svg"
import travel from "../assets/travel.svg"
import wifi2 from "../assets/wifi2.svg"
import blu from "../assets/bluetooth.svg"
import search from "../assets/search.svg"
import account from "../assets/account.svg"
import contrast from "../assets/contrast.svg"

function DarkMode() {

    const navigate = useNavigate();
    const [mode,setMode] = useState("dark");

    const styleLightBackground = {

        backgroundColor: "#efeeee"
    }
    const styleLightBackgroundMain = {

        backgroundColor: "#fffdfd"
    }
    const styleLightText = {

        color: "#2c2b2b"
    }
    const styleLightAccount = {
        backgroundColor: "#a7a2a2"
    }
    const styleLightColor = {
        color: "#050505",
        backgroundColor: "#efeeee"
    }
    const toggle = {
        backgroundColor:"rgb(18, 91, 249)",
        display: "flex",
        justifyContent:"flex-end",
        alignItems: "center"
    }

    return (
        
        <div className="dark-page">

            {(mode==="dark") ? 
            
            (

            <div className="dark-container">
                <h1>Settings</h1>

                <div className="search-settings-div">
                    <img src={search} alt="Search" />
                    <input type="text" id="settings-input" className="settings-input" placeholder="Search" />
                </div>

                <div className="dark-items" id="dark-account">
                    <div className="account-circle">
                        <img src={account} alt="Account" width="65px"/>
                    </div>
                    <div>
                        <div className="dark-item-sub1 dark-account-item">
                            <p className="sign">User Account</p>
                            <p>Apple ID, Apple Services</p>
                        </div>
                    </div>                  
                </div>

                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon3" src={travel} alt="WiFi" />
                        <p className="sign">Airplane Mode</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={contrast} alt="WiFi" />
                        <p className="sign">Dark Mode</p>
                    </div>
                    <div className="dark-item-sub2">
                        <div className="toggle">
                            <a onClick={()=>setMode("light")}><div className="toggle-circle"></div></a>
                        </div>
                    </div>                   
                </div>
                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={wifi2} alt="WiFi" />
                        <p className="sign">WiFi</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>WiFi Network</p>
                        <p className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={blu} alt="WiFi" />
                        <p className="sign">Bluetooth</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon2" src={cell_tower} alt="WiFi" />
                        <p className="sign">Data</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>On</p>
                        <p className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items">
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon2" src={mobile} alt="WiFi" />
                        <p className="sign">Hotspot</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p className="sign">&gt;</p>
                    </div>                   
                </div>
            </div>

            ) 

            :

            (

            <div className="dark-container" style={styleLightBackgroundMain}>
                <h1 style={styleLightText}>Settings</h1>

                <div className="search-settings-div">
                    <img style={styleLightAccount} src={search} alt="Search" />
                    <input style={styleLightColor} type="text" id="settings-input" className="settings-input" placeholder="Search" />
                </div>

                <div className="dark-items" id="dark-account" style={styleLightBackground}>
                    <div className="account-circle">
                        <img style={styleLightAccount} src={account} alt="Account" width="65px"/>
                    </div>
                    <div>
                        <div className="dark-item-sub1 dark-account-item">
                            <p style={styleLightText} className="sign">User Account</p>
                            <p>Apple ID, Apple Services</p>
                        </div>
                    </div>                  
                </div>

                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon3" src={travel} alt="WiFi" />
                        <p style={styleLightText}className="sign">Airplane Mode</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p style={styleLightText} className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={contrast} alt="WiFi" />
                        <p style={styleLightText} className="sign">Dark Mode</p>
                    </div>
                    <div className="dark-item-sub2">
                        <div className="toggle" style={toggle}>
                            <a onClick={()=>setMode("dark")}><div className="toggle-circle"></div></a>
                        </div>
                    </div>                   
                </div>
                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={wifi2} alt="WiFi" />
                        <p style={styleLightText} className="sign">WiFi</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>WiFi Network</p>
                        <p style={styleLightText} className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon" src={blu} alt="WiFi" />
                        <p style={styleLightText} className="sign">Bluetooth</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p style={styleLightText} className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon2" src={cell_tower} alt="WiFi" />
                        <p style={styleLightText} className="sign">Data</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>On</p>
                        <p style={styleLightText} className="sign">&gt;</p>
                    </div>                   
                </div>
                <div className="dark-items" style={styleLightBackground}>
                    <div className="dark-item-sub1">
                        <img className="img-icon img-icon2" src={mobile} alt="WiFi" />
                        <p style={styleLightText} className="sign">Hotspot</p>
                    </div>
                    <div className="dark-item-sub2">
                        <p>Off</p>
                        <p style={styleLightText} className="sign">&gt;</p>
                    </div>                   
                </div>
            </div>
            )}


        
            <div className="back-div">
                <p id="back" onClick={()=>navigate('/')}>◀  Back to main page</p>

            </div>

            

            
            
        </div>
    );
}

export default DarkMode