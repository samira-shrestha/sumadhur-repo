import React from "react";
import user from "../assets/audio.svg";

export default function Card() {
  const cardData = [
    { title: "Total Users", value: "11,203", subtitle: "+20%" },
    { title: "Total Plays", value: "200,000", subtitle: "-2%"  },
    { title: "Total Audios", value: "599", subtitle: "" },
    { title: "Tags", value: "16", subtitle: "" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 bg-[#F3F3F3] p-5 rounded-xl shadow-sm border h-[400px]">
      {cardData.map((card, index) => (
        <div
          key={index}
          className="relative bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border"
        >
          <div className="flex gap-2 items-center">
            <p className="text-[#272727] font-medium text-[20px]">{card.title}</p>
            {card.subtitle && <p className="text-[14px] text-primary text-[#40A641]">{card.subtitle}</p>}
          </div>
          <h2 className={`text-[36px] text-[#40A641] font-black mt-1 pb-10 ${card.color}`}>
            {card.value}
          </h2>
          <img
            src={user}
            alt=""
            className="absolute bottom-0 right-0 max-w-[82px] h-auto object-contain mt-auto"
          />
        </div>
      ))}
    </div>
  );
}
