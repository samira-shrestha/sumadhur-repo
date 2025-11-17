import React, { useState } from "react";
import toplistened from "../assets/toplistened.png";

const audioData = [
  {
    title: "The Woolean Sweater",
    author: "Narayan Gopal",
    category: "Audiobook",
    genre: "Drama",
    episodes: 12,
    likes: 2000,
    uploadedDate: "11th November 2025",
    status: true,
    image: toplistened,
  },
  {
    title: "The Woolean Sweater",
    author: "Narayan Gopal",
    category: "Audiobook",
    genre: "Drama",
    episodes: 12,
    likes: 2000,
    uploadedDate: "11th November 2025",
    status: true,
    image: toplistened,
  },
  {
    title: "The Woolean Sweater",
    author: "Narayan Gopal",
    category: "Audiobook",
    genre: "Drama",
    episodes: 12,
    likes: 2000,
    uploadedDate: "11th November 2025",
    status: true,
    image: toplistened,
  },
];

export default function AudioTable() {
  const [data, setData] = useState(audioData);

  const toggleStatus = (index) => {
    const newData = [...data];
    newData[index].status = !newData[index].status;
    setData(newData);
  };

  return (
    <div className="">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[20px] font-medium">Audio Content</h2>
        <button className="text-[16px] text-white px-[14px] py-[14px] bg-[#F04E3A] rounded">
          Add Audio
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search Content"
          className="text-[14px] text-[#A2A2A2] bg-[#F6F6F6] rounded p-[16px] outline-none w-1/3"
        ></input>
        <select className="text-[14px] text-[#A2A2A2] bg-[#F6F6F6] rounded px-[10px] py-[16px]">
          <option>Categories</option>
        </select>
        <select className="text-[14px] text-[#A2A2A2] bg-[#F6F6F6] rounded px-[10px] py-[16px]">
          <option>Sort by</option>
        </select>
        <select className="text-[14px] text-[#A2A2A2] bg-[#F6F6F6] rounded px-[10px] py-[16px]">
          <option>Filter</option>
        </select>
      </div>

      <table className="w-full rounded">
        <thead className="bg-[#2A2A2A] text-white rounded text-left">
          <tr>
            <th className="px-4 py-2 text-[14px] text-bold">Title</th>
            <th className="px-4 py-2 text-[14px] text-bold">Author</th>
            <th className="px-4 py-2 text-[14px] text-bold">Category</th>
            <th className="px-4 py-2 text-[14px] text-bold">Genre</th>
            <th className="px-4 py-2 text-[14px] text-bold">Episodes</th>
            <th className="px-4 py-2 text-[14px] text-bold">Total Likes</th>
            <th className="px-4 py-2 text-[14px] text-bold">Uploaded Date</th>
            <th className="px-4 py-2 text-[14px] text-bold">Status</th>
            <th className="px-4 py-2 text-[14px] text-bold"></th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-[#F4F4F4]" : "bg-white"}
            >
              <td className="px-4 py-4 flex items-center gap-2">
                <img src={item.image} className="w-12 h-12" />
                <span className="text-[14px] font-bold">{item.title}</span>
              </td>
              <td className="text-center align-middle text-[14px] font-normal">
                {item.author}
              </td>
              <td className="text-center align-middle">
                <span className="text-[14px] font-normal bg-[#FFC7BA] text-[#732C21] px-[7px] py-[4.5px] rounded">
                  {item.category}
                </span>
              </td>
              <td className="text-center align-middle">
                <span className="text-[14px] font-normal bg-[#FFC7BA] text-[#732C21] px-[7px] py-[4.5px] rounded">
                  {item.genre}
                </span>
              </td>
              <td className="text-center align-middle text-[14px] font-normal">
                {item.episodes}
              </td>
              <td className="text-center align-middle text-[14px] font-normal">
                {item.likes}
              </td>
              <td className="text-center align-middle text-[14px] font-normal">
                {item.uploadedDate}
              </td>
              <td className="px-4 py-2">
                <label className="inline-flex relative items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={item.status}
                    onChange={() => toggleStatus(index)}
                  />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-red-500 transition-colors">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-5"></div>
                  </div>
                </label>
              </td>
              <td className="px-4 py-2 text-center">...</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end items-center gap-2 mt-4">
        <span className="text-[16px] font-normal">1-5 of 2000</span>
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`
        px-3 py-1 rounded-md border 
        ${
          page === 1
            ? "bg-[#3D5155] text-[16px] text-white border-[#3D5155]"
            : " text-[16px] bg-white text-[#3D5155] border-[#3D5155]"
        } 
        hover:bg-[#3D5155] hover:text-white transition
      `}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}
