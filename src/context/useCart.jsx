import { useContext } from "react";
import CartContext from "./cartContext";

export default function useCart() {
  const context = useContext(CartContext);

  console.log("CONTEXT =", context);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
