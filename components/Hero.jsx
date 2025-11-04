import { BsShop } from "react-icons/bs";
function Hero() {
  return (
    <section className="bg-cyan-600 text-white">
      <div className="container mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* --- Texte principal --- */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Bienvenue chez MyShop
          </h1>
          <p className="mb-8 text-lg md:text-xl text-gray-100">
            Découvrez nos produits de qualité et profitez d’une expérience
            d’achat unique.
          </p>
          <div className="flex justify-center md:justify-start space-x-4">
            <button className="border border-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-cyan-600 transition">
              Commencer
            </button>
            <button className="border border-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-cyan-600 transition">
              En savoir plus
            </button>
          </div>
        </div>

        {/* --- Image ou illustration --- */}
        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <div className="w-80 h-80 bg-white rounded-full flex items-center justify-center shadow-lg">
            <BsShop className="w-16 h-16 text-cyan-600" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
