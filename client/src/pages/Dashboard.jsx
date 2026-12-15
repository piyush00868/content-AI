import Navbar from "@/components/Navbar";
import React from "react";

function Dashboard({onLogout}) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar setUser={onLogout} />
    </div>
  );
}

export default Dashboard;
