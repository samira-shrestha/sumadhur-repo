 // Sidebar.jsx
 import React, { useState } from "react";
 import {
   Home,
   BarChart2,
   Users,
   Award,
   Music,
   Tag,
   Wallet,
   SquareArrowLeft,
   SquareArrowRight,
 } from "lucide-react";
 import logo from "../assets/Logo.svg";
 
 export default function Sidebar() {
   const [isCollapsed, setIsCollapsed] = useState(false);  
 
   return (
     <aside
       className={`${
         isCollapsed ? "w-20" : "w-64"
       } bg-[#2A2A2A] text-white flex flex-col p-4 transition-all duration-500 ease-in-out`}
     >
       
       <div
         className={`flex items-center ${
           isCollapsed ? "justify-center" : "justify-between"
         }`}
       >
         {!isCollapsed && (
           <img src={logo} alt="App logo" className="w-[140px] h-auto" />
         )}
 
         <button
           onClick={() => setIsCollapsed(!isCollapsed)}
           className="p-2 hover:bg-gray-700 rounded-md transition"
           aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
         >
           {isCollapsed ? (
             <SquareArrowRight size={18} />
           ) : (
             <SquareArrowLeft size={18} />
           )}
         </button>
       </div>
 
       <nav className="mt-5 flex-1">
         {!isCollapsed && (
           <p className="text-xs text-gray-400 font-semibold mb-2">
             GENERAL MENU
           </p>
         )}
 
         <MenuItem icon={<Home />} text="Home" active isCollapsed={isCollapsed} />
         <MenuItem icon={<BarChart2 />} text="Analytics" isCollapsed={isCollapsed} />
         <MenuItem icon={<Users />} text="User" isCollapsed={isCollapsed} />
         <MenuItem icon={<Award />} text="Gamification" isCollapsed={isCollapsed} />
 
         {!isCollapsed && (
           <p className="text-xs text-gray-400 font-semibold mt-6 mb-2">AUDIO</p>
         )}
         <MenuItem icon={<Music />} text="Audio" isCollapsed={isCollapsed} />
         <MenuItem icon={<Tag />} text="Tags" isCollapsed={isCollapsed} />
 
         {!isCollapsed && (
           <p className="text-xs text-gray-400 font-semibold mt-6 mb-2">
             FINANCIAL MANAGEMENT
           </p>
         )}
         <MenuItem icon={<Wallet />} text="Subscription" isCollapsed={isCollapsed} />
         <MenuItem icon={<Wallet />} text="Ads Management" isCollapsed={isCollapsed} />
         <MenuItem icon={<Wallet />} text="Offers Management" isCollapsed={isCollapsed} />
 
         {!isCollapsed && (
           <p className="text-xs text-gray-400 font-semibold mt-6 mb-2">
             SUPPORT MANAGEMENT
           </p>
         )}
         <MenuItem icon={<Wallet />} text="Notification" isCollapsed={isCollapsed} />
         <MenuItem icon={<Wallet />} text="Support Tickets" isCollapsed={isCollapsed} />
       </nav>
     </aside>
   );
 }
 
 function MenuItem({ icon, text, active, isCollapsed }) {
   return (
     <div
       className={`flex items-center gap-3 py-2 px-3 rounded-md cursor-pointer transition
       ${active ? "bg-white text-black font-semibold" : "hover:bg-gray-700"}
       ${isCollapsed ? "justify-center" : ""}`}
     >
       {React.cloneElement(icon, {
         className: active ? "text-black" : "text-gray-300",
         size: 18,
       })}
       {!isCollapsed && <span className="text-sm">{text}</span>}
     </div>
   );
 }
 