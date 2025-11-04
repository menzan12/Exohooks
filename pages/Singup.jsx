import React, { useState } from "react";
import { FaUserPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { SingUp } from "../src/controller/Singup";

function Singup() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
  });

  const Handlechange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const Navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-100">
      <div className="card bg-base-100 w-100 shadow-sm">
        <div className="card-body">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-4 rounded-full">
              <FaUserPlus className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Inscription
          </h2>
          <p className="text-center text-gray-600 mb-8 font-bold">
            Créez votre compte gratuitement
          </p>
          <form onSubmit={(e) => SingUp(e, form, setForm, Navigate)}>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom & Prenom
              </label>
              <input
                type="text"
                name="nom"
                className="input rounded-3xl w-full border-green-200 focus:outline-none"
                placeholder="UserName"
                onChange={Handlechange}
                required
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="input rounded-3xl w-full border-green-200 focus:outline-none"
                placeholder="Votre@email.com"
                onChange={Handlechange}
                required
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                className="input rounded-3xl w-full border-green-200 focus:outline-none"
                placeholder="••••••••"
                onChange={Handlechange}
                required
              />
            </div>

            <div className="card-actions justify-center mt-5 ">
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-3xl font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                S'inscrire
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Déjà un compte ?
            <Link
              to={"/"}
              className="text-green-600 font-semibold hover:underline"
            >
              {" "}
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Singup;
