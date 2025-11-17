import React from "react";
import audio from "../assets/audio.svg";
import headphone from "../assets/headphone.svg";
import categories from "../assets/categories.svg";
import genre from "../assets/genre.svg";

export default function StatCard() {
  const StatCardData = [
    { title: "Total Users", value: "11,203", image: audio },
    { title: "Total Plays", value: "200,000", image: headphone },
    { title: "Total Categories", value: "599", image: categories },
    { title: "Tags", value: "16", image: genre },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {StatCardData.map((card, index) => (
        <div key={index} className="relative">
          <div className="relative bg-[#3D5155] rounded-xl p-5 shadow-sm flex flex-col justify-between border overflow-hidden">
            <h2 className="text-[36px] text-white font-black leading-[36px]">
              {card.value}
            </h2>
            <p className="text-white font-medium text-[20px] mb-[60px]">{card.title}</p>
             <div className="absolute bottom-0 right-0">
            <img
              src={card.image}
              alt=""
              className="w-auto h-auto object-contain"
            />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
