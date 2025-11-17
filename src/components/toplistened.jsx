import React from "react";
import { Play, Clock, ChevronUp } from "lucide-react";
import cover from "../assets/toplistened.png"
 

const TopListened = () => {
  const data = [
    {
      id: 1,
      title: "Ek Chihan",
      author: "Hridaya Chandra Singh Pradhan",
      category: "Audiobook",
      episodes: "12 Episodes",
      plays: "12,202",
      time: "40min",
      cover: cover,
    },
    {
      id: 2,
      title: "Ek Chihan",
      author: "Hridaya Chandra Singh Pradhan",
      category: "Audiobook",
      episodes: "12 Episodes",
      plays: "12,202",
      time: "40min",
      cover: cover,
    },
    {
      id: 3,
      title: "Ek Chihan",
      author: "Hridaya Chandra Singh Pradhan",
      category: "Audiobook",
      episodes: "12 Episodes",
      plays: "12,202",
      time: "40min",
      cover: cover,
    },
  ];

  return (
    <div className="bg-[#F3F3F3] p-6 rounded-2xl shadow-sm border hover:shadow-md transition-shadow h-[520px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-primary font-medium text-[24px]">
          Top Listened Audios
        </h2>
        <button className="text-[14px] font-normal bg-black px-3 py-1 rounded-md text-white">
          This Week
        </button>
      </div>

      <div className="flex gap-6 text-sm mb-4">
        {["All", "Audiobook", "Podcast", "Interviews", "Other"].map((tab, i) => (
          <button
            key={i}
            className={`pb-2 flex-1 text-center ${
              i === 0
                ? "border-b-2 border-black text-black font-medium"
                : "text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {data.map((item) => (
          
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl p-4 bg-white h-[100px]"
          >
            <div className="flex items-center gap-4 ">
              <img
                src={item.cover}
                alt={item.title}
                className="w-[45px] h-[70px] rounded-lg object-cover"
              />
              <div>
                <h3 className="font-medium text-black text-[16px] ">{item.title}</h3>
                <p className="text-[#818181] text-[14px] font-normal">{item.author}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs bg-[#D7FFBD] text-black px-[13px] py-[3.5px] rounded-[8px]">
                    {item.category}
                  </span>
                  <span className="text-xs text-black font-normal">
                    {item.episodes}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center flex-col gap-1 text-green-600 font-medium">
                <Play className="w-4 h-4" /> {item.plays}
                <span className="text-gray-500 text-xs ml-1">Plays</span>
              </div>

              <div className="flex items-center flex-col gap-1 text-[#EDA10D] font-medium">
                <Clock className="w-4 h-4" /> {item.time}
                <span className="text-gray-500 text-xs ml-1 text-center">Avg Listen Time</span>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button className="text-primary text-[14px] font-medium hover:underline">
          View All
        </button>
      </div>
    </div>
  );
};

export default TopListened;