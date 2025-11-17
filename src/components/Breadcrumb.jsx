import React from "react";
import breadcrumb from "../assets/breadcrumb.png";

export default function Breadcrumb() {
  return (
    <div className="bg-[#FFE3DC] p-[25px] rounded-[12px] overflow-hidden relative">
      <img src={breadcrumb} className="absolute right-[-30%] top-[-30%] opacity-20"/>
      <h2 className="text-[#9B3729] font-bold text-[28px]">Audio Content</h2>
      <p className="mt-[10px] text-[14px] text-[#4D2018] font-normal">
        Home &gt;{" "}
        <span className="font-semibold">Audio Content</span>
      </p>
    </div>
  );
}
