import React from "react";
import Card from "../components/Card";
import Chart from "../components/Chart";
import MostListenedChart from "../components/MostListenedChart";
import TopListened from "../components/toplistened";
import SubscriptionChart from "../components/SubscriptionChart";
import RevenueGeneration from "../components/RevenueGeneration";
import DayWiseEngagement from "../components/DayWiseEngagement";
import PeakListeningHours from "../components/PeakListeningHours";
import Timeline from "../components/timeline";
import SupportTickets from "../components/SupportTickets";
export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">
        Welcome Back! <span className="text-green-600">Ashok</span>
      </h1>
      <section>
        <h2 className="text-green-600 font-semibold mb-2">General Overview</h2>
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-[55%] w-full ">
           <Card/>
          </div>

          <div className="md:w-[45%] w-full">
            <div className="w-full h-full min-h-[100%]">
              <Chart/>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-6">
          <div className="md:w-[60%] w-full">
            <TopListened/>
          </div>
          <div className="md:w-[40%] w-full">
            <div className="w-full h-full min-h-[100%]">
            <MostListenedChart/>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-6">
          <div className="md:w-[30%] w-full">
          <SubscriptionChart/>
          </div>
          <div className="md:w-[70%] w-full">
          <RevenueGeneration/>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <DayWiseEngagement/>
          </div>
          <div>
            <PeakListeningHours/>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <Timeline/>
          <SupportTickets/>
        </div>
      </section>
    </div>
  );
}
