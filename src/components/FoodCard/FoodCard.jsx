import { FaFire } from "react-icons/fa";
import useCart from "../../context/useCart";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function FoodCard({ id, title, category, image, price }) {
  const formatPrice = (value) => value.toLocaleString("fa-IR");
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const handleAddToCart = () => {
    addToCart({
      id,
      name: title,
      price,
      image,
      category,
      quantity: 1,
    });

    Swal.fire({
      icon: "success",
      title: "سفارش با موفقیت ثبت شد",
      html: `
      <div style="margin-top:10px">
        <p style="color:#d4d4d8">${title}</p>
        <p style="margin-top:8px;color:#f59e0b">
          به سبد خرید اضافه شد
        </p>
      </div>
    `,
      background: "#111111",
      color: "#ffffff",
      iconColor: "#f59e0b",
      confirmButtonText: "مشاهده سبد خرید",
      confirmButtonColor: "#f59e0b",
      width: "420px",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/shopBag");
      }
    });
  };
  return (
    <div
      className="
      group
      overflow-hidden
      rounded-4xl
      bg-[#111111]
      border
      border-[#C89B63]/20
      shadow-xl
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-[#C89B63]
    "
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

        <div className="absolute top-4 right-4 rounded-full bg-amber-500 px-4 py-2 text-sm text-white">
          {category}
        </div>

        <div className="absolute bottom-5 right-5">
          <h3 className="text-2xl font-bold text-white">{title}</h3>

          <div className="mt-2 flex items-center gap-2 text-amber-500">
            <FaFire />
            <span>پیشنهاد ویژه</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between p-5">
        <div>
          <p className="text-2xl font-bold text-amber-500">
            {formatPrice(price)}
          </p>

          <span className="text-sm text-zinc-400">تومان</span>
        </div>

        <button
          onClick={handleAddToCart}
          className="
    rounded-2xl
    bg-amber-500
    px-6
    py-3
    font-bold
    text-white
    transition-all
    duration-300
    hover:scale-105
  
  "
        >
          سفارش
        </button>
      </div>
    </div>
  );
}
