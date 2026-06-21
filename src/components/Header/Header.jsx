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
    <header className="relative h-96 w-full bg-[url('/img/banner.png')] bg-cover bg-center bg-no-repeat text-white  font-peyda">
      <div className="absolute inset-0 bg-black/55">
        <div className="container mx-auto flex items-center  justify-between px-6 py-6">
          <div className="flex items-center  gap-8">
            <Link to="/shopBag">
              <FaShoppingBag className="login-link text-xl" />
            </Link>

            <Link to="/login">
              <FaUser className="login-link text-xl" />
            </Link>

            <nav className="hidden md:flex items-center ms-28 gap-12 font-peyda">
              <Link
                to="/"
                className="nav-item text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                خانه
              </Link>

              <Link
                to="/menu"
                className="nav-item text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                منو
              </Link>

              <Link
                to="/about"
                className="nav-item text-xl font-extrabold text-white transition-colors duration-300 hover:text-amber-500"
              >
                درباره ما
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-5 text-xl">
            <h1 className="text-2xl md:text-3xl font-bold">Ayada</h1>
            <img
              src="/img/logo.png"
              alt="logo"
              className="logo   h-20 w-20 object-contain"
            />
          </div>
        </div>
        <div className=" text-end mx-44 top-20  space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold">
            لذت واقعی غذا
          </h1>
          <p className="text-gray-300 text-2xl">سفارش آنلاین</p>

          <button className=" w-52 h-16 text-2xl   top-8 bg-amber-500 rounded-2xl">
            {" "}
            مشاهده منو
          </button>
        </div>
      </div>
    </header>
  );
}
