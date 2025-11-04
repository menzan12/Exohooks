import axios from "axios";

export const Login = async (e, email, password, navigate, setErrorMessage) => {
  e.preventDefault();

  try {
    // 1. Récupérer les utilisateurs
    const req = await axios.get(
      "https://myshop-f1d44-default-rtdb.europe-west1.firebasedatabase.app/users.json"
    );

    // 2. Transformer en tableau
    const data = req.data ? Object.values(req.data) : [];

    // 3. Vérifier si l'utilisateur existe
    const user = data.find(
      (item) => item.email === email && item.password === password
    );

    if (!user) {
      setErrorMessage("Identifiants invalides"); // On met à jour le state
      return;
    }

    // 4. Stocker les infos dans localStorage
    localStorage.setItem(
      "User",
      JSON.stringify({
        name: user.nom,
        email: user.email,
      })
    );

    // 5. Redirection
    navigate("/home");
  } catch (error) {
    console.error("Erreur :", error);
    setErrorMessage("Une erreur s'est produite. Veuillez réessayer.");
  }
};
