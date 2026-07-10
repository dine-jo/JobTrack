import "./Inscription.css";
import Footers from "../assets/composants/Footers";

function Inscription() {
    return (
        <section>
            <div>
                <h2>INSCRIPTION</h2><br></br>
                <p>inscrivez-vous ici pas rapport a vods besoins (amployeur ou candidat) pour accéder à votre compte</p>
                <div>
                    <form className="forminscription">
                        <label htmlFor="nom">Nom</label>
                        <input type="text" name="nom" id="nom" placeholder="votre nom"/>
                        <label htmlFor="prenom">Prenom</label>
                        <input type="text" name="prenom" id="prenom" placeholder="votre prenom"/>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" placeholder="votre email"/>
                        <label htmlFor="password">Mot de passe</label>
                        <input type="password" name="password" id="password" placeholder="votre mot de passe"/>
                        <label htmlFor="role">Vous etes:</label>                        <select name="role" id="role">
                            <option value="employeur">Employeur</option>
                            <option value="candidat">Candidat</option>
                        </select>
                        <select name="role" id="role">
                            <option value="employeur">Masculin</option>
                            <option value="candidat">Féminin</option>
                        </select>
                        <button type="submit">S'inscrire</button>
                    </form>
                </div>
            </div>
            <Footers />
        </section>
    )
}
export default Inscription;
