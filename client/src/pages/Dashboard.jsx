import React from "react";

function Dashboard({user}) {
  return (
    <div className="text-3xl text-brown-600">
      {user.name}
    </div>
  );
}

export default Dashboard;
