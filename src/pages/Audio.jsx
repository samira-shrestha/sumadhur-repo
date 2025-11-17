import React from "react";
import Chart from "../components/Chart";
import Breadcrumb from "../components/breadcrumb";
import StatCard from "../components/StatCard";
import AudioTable from "../components/AudioTable";
export default function Audio(){
    return(
        <>
        <Breadcrumb />
        <div className="mt-10">
        <StatCard />
        </div>
        <div className="mt-10">
        <AudioTable />
        </div>
        </>
    )
}



