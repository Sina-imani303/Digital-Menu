import { Link } from "react-router-dom";
import { FaUser, FaShoppingBag } from "react-icons/fa";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function Header() {
  gsap.registerPlugin(useGSAP);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(".nav-item", {
      y: -120,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
    });

    tl.from(".login-link", {
      x: -100,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
    });

    gsap.to(".logo", {
      y: 20,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
  });

  return (
    <header className="relative h-125 sm:h-145 md:h-162.5 lg:h-175 w-full bg-[url('/img/banner.png')] bg-cover bg-center bg-no-repeat text-white font-peyda">
      <div className="absolute inset-0 bg-black/55">
        <div className="container mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-10 py-6">
          <div className="flex items-center gap-5 sm:gap-8">
            <Link to="/shopBag">
              <FaShoppingBag className="login-link text-xl sm:text-2xl" />
            </Link>

            <Link to="/login">
              <FaUser className="login-link text-xl sm:text-2xl" />
            </Link>

            <nav className="hidden md:flex items-center ms-10 lg:ms-20 xl:ms-28 gap-6 lg:gap-10 xl:gap-12 font-peyda">
              <Link
                to="/"
                className="nav-item text-lg lg:text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                خانه
              </Link>

              <Link
                to="/menu"
                className="nav-item text-lg lg:text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                منو
              </Link>

              <Link
                to="/about"
                className="nav-item text-lg lg:text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                درباره ما
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Ayada</h1>

            <img
              src="/img/logo.png"
              alt="logo"
              className="logo h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 object-contain"
            />
          </div>
        </div>

        <div className="mx-5 mt-16 text-center sm:mx-10 md:mx-20 md:mt-24 lg:mx-32 xl:mx-44 lg:text-end space-y-5">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            لذت واقعی غذا
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300">
            سفارش آنلاین
          </p>

          <button className="w-44 h-14 sm:w-52 sm:h-16 text-lg sm:text-xl md:text-2xl bg-amber-500 rounded-2xl transition duration-300 hover:bg-amber-600">
            مشاهده منو
          </button>
        </div>
      </div>
    </header>
  );
}
