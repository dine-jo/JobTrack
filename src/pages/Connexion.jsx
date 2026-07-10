import "./Connexion.css"
import Footers from "../assets/composants/Footers"; 


function Connexion() {
    return (
    <section>
        <div>
            <h2>CONNEXION</h2>
            <p>Connectez-vous ici pour accéder à votre compte</p>
            <form className="formconnexion">
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="votre email"/>
                <label htmlFor="password">Mot de passe</label>
                <input type="password" name="password" id="password" placeholder="votre mot de passe"/>
                <button type="submit">Se connecter</button>
            </form>
        </div>
        <Footers />
    </section>

    )
}
export default Connexion;