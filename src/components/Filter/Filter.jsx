"use client";

import { useState } from "react";
import { Tab, TabGroup, TabList, Field, Input } from "@headlessui/react";
import FoodCard from "../FoodCard/FoodCard";
import products from "../foodApi";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Filter() {
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);
  useGSAP(() => {
    gsap.from(".filter-wrapper", {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    });
    gsap.from(searchRef.current, {
      y: -80,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power3.out",
    });
  });

  const categories = [
    { name: "همه", icon: "🍽️" },
    { name: "پیتزا", icon: "🍕" },
    { name: "برگر", icon: "🍔" },
    { name: "نوشیدنی", icon: "🥤" },
    { name: "سالاد", icon: "🥗" },
    { name: "دسر", icon: "🍰" },
  ];

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "همه" || product.category === selectedCategory;

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <div className="container mx-auto px-4 py-8 font-peyda ">
      <div ref={searchRef} className="mb-8 flex justify-center">
        <Field className="w-full md:w-auto">
          <Input
            dir="rtl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی غذا..."
            className="
              w-full
              md:w-96
              rounded-3xl
              border
              border-[#C89B63]/30
              bg-[#111111]
              px-5
              py-4
              text-white
              placeholder:text-zinc-200
              outline-none
              transition-all
              focus:border-[#C89B63]
              focus:ring-4
              focus:ring-[#C89B63]/20
            "
          />
        </Field>
      </div>

      <div className="filter-wrapper sticky top-5 z-50 mb-10 rounded-3xl border border-[#C89B63]/20 bg-[#111111]/95 p-5 shadow-2xl backdrop-blur-md">
        <TabGroup>
          <TabList className="flex flex-wrap items-center justify-center gap-4">
            {categories.map((category) => (
              <Tab
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={({ selected }) =>
                  `
                 btn
                 min-w-[140px]
                 flex
                 items-center
                 justify-center
                 gap-3
                 rounded-full
                 px-6
                 py-3
                 text-lg
                 font-medium
                 transition-all
                 duration-300
                 outline-none
                 ${
                   selected
                     ? "bg-amber-500 text-white shadow-lg"
                     : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                 }
       `
                }
              >
                <span className="text-xl">{category.icon}</span>

                <span>{category.name}</span>
              </Tab>
            ))}
          </TabList>
        </TabGroup>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <FoodCard
              key={product.id}
              id={product.id}
              title={product.title}
              category={product.category}
              image={product.image}
              price={product.price}
            />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center text-xl text-zinc-500">
          آیتمی یافت نشد
        </div>
      )}
    </div>
  );
}
