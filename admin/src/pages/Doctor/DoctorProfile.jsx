import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [isEdit, setIsEdit] = useState(false);

  // ✅ Fetch profile only when token changes
  useEffect(() => {
    if (dToken) {
      console.log("Fetching doctor profile...");
      getProfileData();
    }
  }, [dToken]);

  // ✅ Save updated profile
  const saveProfile = async () => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/doctor/update-profile`,
        profileData,
        {
          headers: { Authorization: `Bearer ${dToken}` },
        }
      );

      if (res.data.success) {
        toast.success("Profile updated successfully!");
        setIsEdit(false);
        getProfileData(); // Refresh after save
      } else {
        toast.error(res.data.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast.error("Failed to update profile");
    }
  };

  // ✅ Show loading state until profile is fetched
  if (!profileData) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="flex flex-col gap-4 m-5">
      {/* Doctor Image */}
      <div>
        <img
          className="bg-primary/100 w-full sm:max-w-64 rounded-lg"
          src={profileData.image}
          alt="Doctor profile"
        />
      </div>

      {/* Doctor Info */}
      <div className="flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white">
        <p className="flex items-center gap-2 text-3xl font-medium text-gray-700">
          {profileData.name}
        </p>

        <div className="flex items-center gap-2 mt-1 text-gray-600">
          <p>
            {profileData.degree} - {profileData.speciality}
          </p>
          <button className="py-0.5 px-2 border text-xs rounded-full">
            {profileData.experience}
          </button>
        </div>

        {/* About */}
        <div>
          <p className="flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3">
            About:
          </p>
          <p className="text-sm text-gray-600 max-w-[700px] mt-1">
            {profileData.about}
          </p>
        </div>

        {/* Appointment Fee */}
        <p className="text-gray-600 font-medium mt-4">
          Appointment fee:
          <span className="text-gray-800 ml-1">
            {currency}{" "}
            {isEdit ? (
              <input
                type="number"
                value={profileData.fees}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    fees: e.target.value,
                  }))
                }
                className="border rounded px-2 py-1 w-24 ml-1"
              />
            ) : (
              profileData.fees
            )}
          </span>
        </p>

        {/* Address */}
        <div className="flex flex-col gap-2 py-2">
          <p className="font-medium">Address:</p>

          {/* Address Line 1 */}
          {isEdit ? (
            <input
              type="text"
              value={profileData.address?.line1 || ""}
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  address: { ...prev.address, line1: e.target.value },
                }))
              }
              className="border rounded px-2 py-1 w-full"
            />
          ) : (
            <p className="text-sm">{profileData.address?.line1}</p>
          )}

          {/* Address Line 2 */}
          {isEdit ? (
            <input
              type="text"
              value={profileData.address?.line2 || ""}
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  address: { ...prev.address, line2: e.target.value },
                }))
              }
              className="border rounded px-2 py-1 w-full"
            />
          ) : (
            <p className="text-sm">{profileData.address?.line2}</p>
          )}
        </div>

        {/* Availability */}
        <div className="flex gap-2 pt-2 items-center">
          <input
            type="checkbox"
            checked={profileData.available}
            onChange={() =>
              isEdit &&
              setProfileData((prev) => ({
                ...prev,
                available: !prev.available,
              }))
            }
          />
          <label>Available</label>
        </div>

        {/* Buttons */}
        {isEdit ? (
          <button
            onClick={saveProfile}
            className="px-4 py-1 border border-primary text-sm rounded-full mt-5 hover:bg-primary hover:text-white transition-all"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="px-4 py-1 border border-primary text-sm rounded-full mt-5 hover:bg-primary hover:text-white transition-all"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
