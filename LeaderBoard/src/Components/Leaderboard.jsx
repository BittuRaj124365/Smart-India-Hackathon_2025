import React from "react";
import StudentRow from "./StudentRow";

const students = [
  { name: "Anukriti", points: 120, rank: 1 },
  { name: "Vidhi", points: 95, rank: 2 },
  { name: "Hemant", points: 88, rank: 3 },
  { name: "Gaurav", points: 87, rank: 4 },
  { name: "Harshit", points: 79, rank: 5 },
  { name: "Bittu", points: 67, rank: 6 },
];

export default function Leaderboard() {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-10 border border-green-200 hover:border-ecoGreen transition-all">
      <h2 className="text-2xl font-bold text-ecoGreen mb-4">🏆 Leaderboard</h2>
      <div>
        {students.map((student, index) => (
          <StudentRow key={index} {...student} />
        ))}
      </div>
    </div>
  );
}
