import React from "react";

export default function StudentRow({ name, points, rank }) {
  return (
    <div className="flex justify-between items-center py-2 px-2 rounded-md hover:bg-ecoLight/60 transition-all cursor-pointer">
      <span className="font-medium">
        {rank}. {name}
      </span>
      <span className="text-ecoGreen font-bold">{points} pts</span>
    </div>
  );
}