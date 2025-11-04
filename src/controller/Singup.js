import axios from "axios";

export const SingUp = async (e, form, setForm, Navigate) => {
  try {
    e.preventDefault();

    const req = await axios.post(
      "https://myshop-f1d44-default-rtdb.europe-west1.firebasedatabase.app/users.json",
      form
    );

    console.log(" Données enregistrées :", req.data);

    // Optionnel : réinitialise le formulaire après l'envoi
    setForm({
      nom: "",
      email: "",
      password: "",
    });
    Navigate("/home");
  } catch (error) {
    console.error(" Erreur :", error.response?.data || error.message);
  }
};
