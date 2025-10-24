import React, { useEffect, useState } from "react";
import { StudentAPI, PaymentAPI } from "../../api/api";

const Bills = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const res = await StudentAPI.bills();
      setBills(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const payBill = async (billId) => {
    try {
      const res = await PaymentAPI.initiate(billId, "bkash");
      window.location.href = res.data.gateway_url; // redirect to bKash page
    } catch (err) {
      console.error("Payment initiation failed:", err);
      alert("Failed to initiate payment");
    }
  };

  return (
    <div>
      <h2>Your Bills</h2>
      <ul>
        {bills.map((bill) => (
          <li key={bill.id}>
            Month: {bill.month}, Amount: {bill.amount}, Status: {bill.status}{" "}
            {bill.status === "Unpaid" && (
              <button onClick={() => payBill(bill.id)}>Pay Now</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bills;
