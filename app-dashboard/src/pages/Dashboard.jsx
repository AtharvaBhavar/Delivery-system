import React from 'react';

export function Dashboard() {
  return (
    <main style={{ fontFamily: 'Arial', padding: 24 }}>
      <h1>Smart Parcel National Control Tower</h1>
      <p>SuperAdmin/SubAdmin dashboard for dispatch, SLA, PIN code analytics, and live tracking.</p>
      <ul>
        <li>Auto Assign by substation using VRPTW optimizer</li>
        <li>Window violation and AI prediction accuracy KPIs</li>
        <li>Nationwide PIN code cluster and service center management</li>
      </ul>
    </main>
  );
}
