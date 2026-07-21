import { useState } from "react";
import "./Contacte.css";

function Contacte() {
  const [formData, setFormData] = useState({ nom: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message envoyé:", formData);
    alert("Votre message a été envoyé !");
  };

  return (
    <section className="contacte">
      <h2>CONTACTEZ-NOUS</h2>
      <p>Une question ? Écrivez-nous, on vous répond rapidement</p>

      <form className="formcontacte" onSubmit={handleSubmit}>
        <label htmlFor="nom">Nom</label>
        <input
          type="text"
          name="nom"
          id="nom"
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          name="message"
          id="message"
          rows="5"
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Envoyer</button>
      </form>
    </section>
  );
}

export default Contacte;
