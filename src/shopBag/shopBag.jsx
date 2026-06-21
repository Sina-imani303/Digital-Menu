import { Link } from "react-router-dom";
import useCart from "../context/useCart";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

export default function ShopBag() {
  const { cartItems, updateQuantity, removeFromCart, totalAmount, totalItems } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0A] px-4 font-peyda"
      >
        <div className="rounded-full bg-amber-500/10 p-8">
          <ShoppingBag className="h-20 w-20 text-amber-500" />
        </div>

        <h2 className="mt-8 text-4xl font-black text-white">
          سبد خرید شما خالی است
        </h2>

        <p className="mt-4 text-zinc-400">
          هنوز هیچ غذایی به سبد خرید اضافه نکرده‌اید
        </p>

        <Link
          to="/"
          className="
            mt-8
            rounded-3xl
            bg-amber-500
            px-10
            py-4
            font-extrabold
            text-black
            transition-all
            duration-300
            hover:scale-105
          "
        >
          مشاهده منو
        </Link>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#0A0A0A] px-4 py-10 font-peyda">
      <div className="container mx-auto">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="lg:w-2/3">
            <div
              className="
                overflow-hidden
                rounded-[40px]
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
              "
            >
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="
                    group
                    border-b
                    border-white/10
                    p-6
                    transition-all
                    duration-300
                    hover:bg-white/5
                  "
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-center">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="
                          h-36
                          w-36
                          rounded-3xl
                          object-cover
                        "
                      />

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="
                          absolute
                          -left-2
                          -top-2
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-full
                          bg-red-500
                          text-white
                          transition
                          hover:scale-110
                        "
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-black text-white">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-zinc-400">{item.category}</p>

                      <p className="mt-4 text-2xl font-bold text-amber-500">
                        {item.price.toLocaleString()} تومان
                      </p>
                    </div>

                    <div
                      className="
                        flex
                        items-center
                        gap-4
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-4
                        py-3
                      "
                    >
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-full
                          bg-amber-500
                          text-lg
                          font-black
                          text-black
                        "
                      >
                        -
                      </button>

                      <span className="min-w-[30px] text-center font-bold text-white">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-full
                          bg-amber-500
                          text-lg
                          font-black
                          text-black
                        "
                      >
                        +
                      </button>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-zinc-500">مبلغ</p>

                      <p className="mt-2 text-2xl font-black text-amber-500">
                        {(item.price * item.quantity).toLocaleString()}
                      </p>

                      <p className="text-sm text-zinc-500">تومان</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/3">
            <div
              className="
                sticky
                top-24
                rounded-[40px]
                border
                border-amber-500/20
                bg-linear-to-b
                from-amber-500/10
                to-transparent
                p-8
                backdrop-blur-xl
              "
            >
              <h2 className="mb-8 text-3xl font-black text-white">
                خلاصه سفارش
              </h2>

              <div className="space-y-5">
                <div className="flex justify-between text-zinc-300">
                  <span>تعداد محصولات</span>
                  <span>{totalItems} عدد</span>
                </div>

                <div className="flex justify-between text-zinc-300">
                  <span>ارسال</span>
                  <span className="font-bold text-green-500">رایگان</span>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-white">
                      مبلغ نهایی
                    </span>

                    <span className="text-3xl font-black text-amber-500">
                      {totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="
                  mt-8
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-3xl
                  bg-amber-500
                  py-5
                  text-xl
                  font-black
                  text-black
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                ثبت سفارش
                <ArrowLeft size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
