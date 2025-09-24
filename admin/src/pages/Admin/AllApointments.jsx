import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const AllApointments = () => {
  const { aToken, appointments, getAllAppointments } = useContext(AdminContext);

  // ✅ Fetch appointments when aToken changes (or on first load if already set)
  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

 console.log("appointments", appointments); // ✅ Debug

return (
  <div className="w-full max-w-6xl m-5">
    <p className="mb-3 text-lg font-medium">All Appointments</p>

    <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll">
      {/* Table header */}
      <div className="hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b">
        <p>#</p>
        <p>Patient</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Doctor</p>
        <p>Fees</p>
        <p>Actions</p>
      </div>

      {/* Table rows */}
      {Array.isArray(appointments) &&
        appointments.length > 0 &&
        appointments.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b"
          >
            <p>{index + 1}</p>
            <div>
              <img src={item.userData.image} alt="" /> <p>{item.userData.name}</p>
            </div>
            
          </div>
        ))}
    </div>
  </div>
);
};

export default AllApointments;
