import React from "react";
import { Calendar, Clock, Bell } from "lucide-react";

export default function Timeline() {
  const timelineData = [
    {
      admin: "Admin One",
      action: "Pushed a Notification",
      date: "11th November, Tuesday",
      time: "8:20pm",
    },
    {
      admin: "Admin One",
      action: "Solved Ticket#1244422",
      date: "11th November, Tuesday",
      time: "8:20pm",
    },
    {
      admin: "Admin One",
      action: `Uploaded Episode “Interview with Jagdish Kharel” to “Desh Desh ko Kura”`,
      date: "11th November, Tuesday",
      time: "8:20pm",
    },
    {
      admin: "Admin One",
      action: "Pushed a Notification",
      date: "11th November, Tuesday",
      time: "8:20pm",
    },
  ];

  return (
    <div className="bg-[#F3F3F3] rounded-xl p-5 shadow-sm border">
      
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-primary font-medium text-[24px]">Timeline</h3>
        <span className="text-sm text-primary cursor-pointer">
          View Detail 
        </span>
      </div>

      <div className="timeline-scroll space-y-3 max-h-[320px] overflow-y-auto pr-3">
        {timelineData.map((item, index) => (
          <div
            key={index}
            className="flex items-start justify-between bg-[#F9F9F9] p-3 rounded-xl border"
          >
            <div className="flex gap-3">
              <div className="bg-primary p-2 rounded-full w-[48px] h-[48px] flex items-center justify-center">
                <Bell size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[14px]">
                  <span className="font-semibold">{item.admin}</span>{" "}
                  {item.action}
                </p>
                <div className="flex items-center gap-3 text-gray-500 text-sm mt-1">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} /> <span className="text-[12px]">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} /> <span className="text-[12px]">{item.time}</span>
                  </div>
                </div>
              </div>
            </div>
            <span className="text-[12px] text-primary font-normal cursor-pointer">
              View Detail 
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
