import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa"
import Logo from "../joblogo.jpeg"

function Footers () {
    return (
        <section className="footers">
            <div>
                <img src={Logo} alt="logo"  className="logo" /> <h3>JobTrack</h3>
                <h3>&#9733;&#9733;&#9733;&#9733;</h3>
                <p>fund a job online</p>
            </div>
            <div>
                <h3>prooduited by 
                </h3>
                <h3>DINE-JO</h3>
                <h5>in 2026</h5>
                <h4>cuntry: BENIN</h4>
            </div>
            <div>
                <h3>Ressource</h3>
                <h4>React-js</h4>
                <h4>reseaux</h4>
                
                <FaFacebook size={20}/>
                <FaTwitter size={20}/>
                <FaInstagram size={20}/>
                <FaLinkedin size={20}/>
                
            </div>
        </section>
    )

}
import { Form } from "react-router-dom"

export default Footers