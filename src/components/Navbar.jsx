import React from "react";
import { Bell, Plus } from "lucide-react";
import ashokRai from "../assets/ashok-rai.jpg";

export default function Navbar() {
  return (
    <header className="bg-[#2A2A2A] flex items-center justify-between px-6 py-3">
      <input
        type="text"
        placeholder="Search Anything"
        className="bg-white text-[#A2A2A2] font-medium text-[14px] px-4 py-2 rounded-lg w-1/3 outline-none"
      />

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-white" />
        <button className="font-medium text-[16px] flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg">
        Quick Add <Plus size={15} />
        </button>

        <div className="flex items-center gap-3">
          <img
            src={ashokRai}
            alt="User"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-sm text-white">Ashok Rai</p>
            <p className="text-xs text-gray-500 text-white">ashok18@gmail.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
