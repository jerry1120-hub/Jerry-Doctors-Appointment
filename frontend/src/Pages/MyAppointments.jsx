import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);

  // Payment State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("NGN");
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [processingPayment, setProcessingPayment] = useState(false);

  // Months for formatting dates
  const months = [
    "",
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  // Format date from slotDate string
  const slotDateFormat = (slotDate) => {
    const [day, month, year] = slotDate.split("_");
    return `${day} ${months[Number(month)]} ${year}`;
  };

  // Fetch user appointments and preserve paid status
  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { token },
      });

      if (data.success) {
        setAppointments((prevAppointments) =>
          data.appointments.reverse().map((appt) => {
            const prevAppt = prevAppointments.find((p) => p._id === appt._id);
            return { ...appt, paid: prevAppt?.paid || false };
          })
        );
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Open payment modal
  const appointmentRazorpay = (appointmentId) => {
    setSelectedAppointment(appointmentId);
    setShowPaymentModal(true);
  };

  // Fetch account name mock
  const fetchAccountName = () => {
    setAccountName(accountNumber.length === 10 ? "John Doe" : "");
  };

  // Handle payment
  const handlePayment = () => {
    if (!amount) {
      toast.error("Please enter an amount");
      return;
    }

    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      toast.success(`${currency} ${amount} Payment Successful ✅`);

      // Mark appointment as paid
      setAppointments((prevAppointments) =>
        prevAppointments.map((appt) =>
          appt._id === selectedAppointment ? { ...appt, paid: true } : appt
        )
      );

      // Reset modal state
      setShowPaymentModal(false);
      setAmount("");
      setBank("");
      setAccountNumber("");
      setAccountName("");
      setCurrency("NGN");
      setPaymentMethod("bank");
    }, 3000);
  };

  // Load appointments on token change
  useEffect(() => {
    if (token) getUserAppointments();
  }, [token]);

  return (
    <div className="pb-3 mt-12 font-medium text-zinc-700 border-b">
      <p className="mb-4 text-lg font-semibold">My Appointments</p>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Complete Your Payment
            </h2>

            {processingPayment ? (
              <p className="text-center text-purple-500 font-semibold">
                Processing Payment...
              </p>
            ) : (
              <>
                {/* Payment Method Selection */}
                <div className="flex gap-3 mb-3">
                  {["wallet", "bank", "card"].map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`flex-1 py-2 rounded border ${
                        paymentMethod === method
                          ? "bg-purple-500 text-white"
                          : "bg-gray-50"
                      }`}
                    >
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Payment Fields */}
                <input
                  type="number"
                  placeholder="Enter Amount"
                  className="border w-full p-2 rounded mb-2"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />

                <select
                  className="border w-full p-2 rounded mb-2"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="NGN">NGN - Nigerian Naira</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="EUR">EUR - Euro</option>
                </select>

                {paymentMethod === "bank" && (
                  <>
                    <select
                      className="border w-full p-2 rounded mb-2"
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                    >
                      <option value="">Select Bank</option>
                      <option value="Access Bank">Access Bank</option>
                      <option value="GTBank">GTBank</option>
                      <option value="UBA">UBA</option>
                      <option value="Zenith Bank">Zenith Bank</option>
                      <option value="First Bank">First Bank</option>
                    </select>

                    <input
                      type="text"
                      placeholder="Enter Account Number"
                      className="border w-full p-2 rounded mb-2"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      onBlur={fetchAccountName}
                      maxLength={10}
                    />

                    {accountName && (
                      <p className="text-green-600 font-medium mb-2">
                        Account Name: {accountName}
                      </p>
                    )}
                  </>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handlePayment}
                    className="flex-1 bg-purple-500 text-white py-2 rounded hover:bg-purple-600 transition"
                  >
                    Pay Now
                  </button>
                  <button
                    onClick={() => setShowPaymentModal(false)}
                    className="flex-1 border py-2 rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Appointments List */}
      <div>
        {appointments.length > 0 ? (
          appointments.map((item, index) => (
            <div
              className="grid grid-cols-[1fr_2fr] gap-6 sm:flex sm:gap-6 py-3 border-b"
              key={index}
            >
              {/* Doctor Image */}
              <div>
                <img
                  className="w-32 bg-indigo-50 rounded"
                  src={item.docData.image}
                  alt={item.docData.name}
                />
              </div>

              {/* Doctor Info */}
              <div className="flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold">
                  {item.docData.name}
                </p>
                <p>{item.docData.speciality}</p>
                <p className="text-zinc-700 font-medium mt-1">Address:</p>
                <p className="text-xs">{item.docData.address.line1}</p>
                <p className="text-xs">{item.docData.address.line2}</p>
                <p className="text-xs mt-1">
                  <span className="text-sm text-neutral-700 font-medium">
                    Date & Time:
                  </span>{" "}
                  {slotDateFormat(item.slotDate)} | {item.slotTime}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 justify-end">
                {!item.cancelled &&
                  (!item.paid ? (
                    <button
                      onClick={() => appointmentRazorpay(item._id)}
                      className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-purple-500 hover:text-white transition-all duration-300"
                    >
                      Pay Online
                    </button>
                  ) : (
                    <button
                      disabled
                      className="text-sm text-green-600 text-center sm:min-w-48 py-2 border bg-green-50 rounded font-semibold cursor-not-allowed"
                    >
                      ✅ Paid
                    </button>
                  ))}

                {!item.cancelled && (
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
                  >
                    Cancel Appointment
                  </button>
                )}

                {item.cancelled && (
                  <button className="sm:min-w-48 py-2 border border-red-500 rounded text-red-500">
                    Appointment Cancelled
                  </button>
                )}


              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-6">
            No appointments found.
          </p>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
