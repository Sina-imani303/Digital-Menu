import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [mode, setMode] = useState("register");
  const [step, setStep] = useState("form");

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    otpCode: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendOtp = () => {
    if (!formData.phoneNumber.trim()) return;
    setStep("otp");
  };

  const verifyOtp = () => {
    console.log(formData);
  };

  return (
    <div
      dir="rtl"
      className="
        relative
        min-h-screen
        bg-[url('/img/banner.png')]
        bg-cover
        bg-center
        flex
        items-center
        justify-center
        px-4
        font-peyda
      "
    >
      <div className="absolute inset-0 bg-black/75"></div>

      <div
        className="
          relative
          z-10
          w-full
          max-w-md
          rounded-[32px]
          border
          border-[#C89B63]/20
          bg-white/5
          backdrop-blur-xl
          p-8
          shadow-2xl
        "
      >
        <div className="mb-10 text-center">
          <img
            src="/img/logo.png"
            alt="logo"
            className="mx-auto mb-4 h-20 w-20 object-contain"
          />

          <h1 className="text-4xl font-extrabold text-white">
            Aya<span className="text-amber-500">da</span>
          </h1>

          <p className="mt-3 text-zinc-400">ورود و ثبت نام در حساب کاربری</p>
        </div>

        {step === "form" && mode === "register" && (
          <>
            <input
              type="text"
              name="fullName"
              placeholder="نام و نام خانوادگی"
              value={formData.fullName}
              onChange={handleChange}
              className="
                mb-4
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                text-white
                placeholder:text-zinc-500
                outline-none
                transition-all
                focus:border-[#C89B63]
              "
            />

            <input
              dir="rtl"
              type="tel"
              name="phoneNumber"
              placeholder="شماره موبایل"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="
                mb-4
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                text-white
                placeholder:text-zinc-500
                outline-none
                transition-all
                focus:border-[#C89B63]
              "
            />

            <button
              onClick={sendOtp}
              className="
                w-full
                rounded-2xl
                bg-amber-500
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-[0_0_25px_rgba(200,155,99,0.4)]
              "
            >
              دریافت کد تایید
            </button>

            <p className="mt-6 text-center text-zinc-400">
              قبلاً حساب دارید؟
              <button
                onClick={() => setMode("login")}
                className="mr-2 font-bold text-amber-500"
              >
                ورود
              </button>
            </p>
          </>
        )}

        {step === "form" && mode === "login" && (
          <>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="شماره موبایل"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="
                mb-4
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                text-white
                placeholder:text-zinc-500
                outline-none
                transition-all
                focus:border-[#C89B63]
              "
            />

            <button
              onClick={sendOtp}
              className="
                w-full
                rounded-2xl
                bg-amber-500
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-[0_0_25px_rgba(200,155,99,0.4)]
              "
            >
              دریافت کد تایید
            </button>

            <p className="mt-6 text-center text-zinc-400">
              حساب ندارید؟
              <button
                onClick={() => setMode("register")}
                className="mr-2 font-bold text-amber-500"
              >
                ثبت نام
              </button>
            </p>
          </>
        )}

        {step === "otp" && (
          <>
            <input
              type="text"
              name="otpCode"
              placeholder="کد تایید"
              value={formData.otpCode}
              onChange={handleChange}
              className="
                mb-4
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                text-center
                text-white
                placeholder:text-zinc-500
                outline-none
                transition-all
                focus:border-amber-500
              "
            />

            <button
              onClick={verifyOtp}
              className="
                w-full
                rounded-2xl
                bg-amber-500
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-[0_0_25px_rgba(200,155,99,0.4)]
              "
            >
              تایید و ورود
            </button>

            <button
              onClick={() => setStep("form")}
              className="
                mt-4
                w-full
                text-zinc-400
                transition
                hover:text-white
              "
            >
              بازگشت
            </button>
          </>
        )}

        <Link
          to="/"
          className="
            mt-8
            block
            text-center
            text-zinc-400
            transition-all
            duration-300
            hover:text-amber-500
          "
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
}
