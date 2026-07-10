import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa"
import Logo from "../joblogo.jpeg"
import "./Footers.css"

function Footers () {
    return (
        <section className="footers">
            <div>
                <img src={Logo} alt="logo"  className="logo" /> <h3>JobTrack</h3>
                <h4>&#9733;&#9733;&#9733;&#9733;</h4>
                <p>fund a job online</p>
            </div>
            <div>
                <h3>prooduited by 
                </h3>
                <h3>DINE-JO</h3>
                <h5>in 2026</h5>
                <h5>cuntry: BENIN</h5>
            </div>
            <div>
                <h3>Ressource</h3>
                <h5>React-js</h5>
                <h5>reseaux</h5>
                
                <FaFacebook size={15}/>
                <FaTwitter size={15}/>
                <FaInstagram size={15}/>
                <FaLinkedin size={15}/>
                
            </div>
        </section>
    )

}

export default Footers