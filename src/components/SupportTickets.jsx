import React from "react";
import { Calendar, Clock } from "lucide-react";

export default function SupportTickets() {
  const ticketsData = [
    {
      ticketId: "1234245",
      openedBy: "Ramesh Sharma Chand",
      date: "11th November, Tuesday",
      time: "8:20pm",
      acceptedBy: "Admin One",
    },
    {
      ticketId: "1234246",
      openedBy: "Ramesh Sharma Chand",
      date: "11th November, Tuesday",
      time: "8:20pm",
      acceptedBy: "Admin One",
    },
    {
      ticketId: "1234247",
      openedBy: "Ramesh Sharma Chand",
      date: "11th November, Tuesday",
      time: "8:20pm",
      acceptedBy: "Admin One",
    },
    {
      ticketId: "1234248",
      openedBy: "Ramesh Sharma Chand",
      date: "11th November, Tuesday",
      time: "8:20pm",
      acceptedBy: "Admin One",
    },
  ];

  return (
    <div className="bg-[#F3F3F3] rounded-xl p-5 shadow-sm border">
    
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-primary font-medium text-[24px]">Support Tickets</h3>
        <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
          View Detail
        </span>
      </div>

      <div className="space-y-3 timeline-scroll max-h-[320px] overflow-y-auto pr-3">
        {ticketsData.map((ticket, index) => (
          <div
            key={index}
            className="bg-[#F9F9F9] p-3 rounded-xl border"
          >
            <div className="flex justify-between items-center w-full">
              <p className="font-semibold text-[15px]">
                Ticket#{ticket.ticketId}
              </p>
              <div className="bg-[#C9FFFB] text-[#063D39] text-[12px] font-medium px-3 py-1 rounded-[25px] flex items-center gap-1">
                Accepted By: {ticket.acceptedBy}
              </div>
            </div>

            <p className="text-gray-600 text-sm mt-1">
              Opened By: {ticket.openedBy}
            </p>

            <div className="flex items-center gap-3 text-gray-500 text-sm mt-1">
              <div className="flex items-center gap-1">
                <Calendar size={12} />{" "}
                <span className="text-[12px]">{ticket.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={12} />{" "}
                <span className="text-[12px]">{ticket.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
