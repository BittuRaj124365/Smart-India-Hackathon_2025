import React from "react";
import Header from "./Header";
import OverviewCard from "./OverviewCard";
import Leaderboard from "./Leaderboard";

export default function Dashboard() {
  return (
    <div>
      <Header />
      <main className="p-6 relative z-10">
        {/* Overview Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <OverviewCard
            title="Overall Class Score"
            value="68%"
            icon="📊"
            color="bg-ecoGreen"
          />
          <OverviewCard
            title="Work Assigned"
            value="36"
            icon="📚"
            color="bg-ecoYellow"
          />
          <OverviewCard
            title="Eco Actions Completed"
            value="120"
            icon="🌱"
            color="bg-ecoBlue"
          />
        </div>

        {/* Leaderboard */}
        <Leaderboard />
      </main>
    </div>
  );
}
