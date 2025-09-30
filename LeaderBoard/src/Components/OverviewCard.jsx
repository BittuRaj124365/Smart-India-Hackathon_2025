import React from "react";

function OverviewCard({ title, value, icon, color }) {
  return (
    <div
      className={`p-20 rounded-2xl shadow-lg text-white ${color} flex items-center space-x-4 transform transition-all hover:scale-105 hover:shadow-2xl cursor-pointer`}
    >
      <span className="text-4xl animate-bounce">{icon}</span>
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default OverviewCard;
