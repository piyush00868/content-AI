import React from "react";

function Dashboard({user}) {
  return (
    <div className="text-3xl text-green-600">
      {user.className}
    </div>
  );
}

export default Dashboard;
