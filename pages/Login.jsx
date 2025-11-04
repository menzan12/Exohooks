import React, { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import { Login } from "../src/controller/Login";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-100">
      <div className="card bg-base-100 w-100 shadow-sm">
        <div className="card-body">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full">
              <CiLogin className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Connexion
          </h2>
          <p className="text-center text-gray-600 mb-8 font-bold">
            Connectez-vous à votre compte
          </p>

          <form
            onSubmit={(e) =>
              Login(e, email, password, navigate, setErrorMessage)
            }
          >
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="text"
                className="input rounded-3xl w-full  border-blue-200 focus:outline-none"
                placeholder="Votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-blot text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                className="input rounded-3xl w-full  border-blue-200 focus:outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {/* Ici on affiche le message d'erreur */}

            <p className="font-bold text-red-500 mt-2">{errorMessage}</p>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-3xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed mt-5"
            >
              Se connecter
            </button>
          </form>
          <div className="card-actions justify-center mt-5 ">
            <p className="mt-6 text-center text-gray-600">
              Pas encore de compte?
              <Link
                to={"/singup"}
                className="text-blue-600 font-semibold hover:underline"
              >
                S'inscrire
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
