import Header from "./components/Header/Header";
import MenuFood from "./components/MenuFood/MenuFood";
import Login from "./login/login";
import { Routes, Route } from "react-router-dom";
import ShopBag from "./shopBag/shopBag";

function Home() {
  return (
    <div
      className="bg-linear-to-b
from-[#0A0A0A]
via-[#111111]
to-[#1A1A1A]"
    >
      <Header />
      <MenuFood />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/shopBag" element={<ShopBag />} />
    </Routes>
  );
}
