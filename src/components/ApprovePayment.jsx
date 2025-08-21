import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ApprovePayment.css";

function ApprovePayment() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("https://learning-management-system-backend-348o.onrender.com/api/approvePayment")
            .then((res) => {
                setPayments(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching payments:", err);
                setError("Failed to fetch payments.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="page-container">
                <h2 className="title">📌 Pending Payments</h2>
                <p className="loading">Loading payments...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container">
                <h2 className="title">📌 Pending Payments</h2>
                <p className="error">{error}</p>
            </div>
        );
    }

    return (
        <div className="page-container">
            <h2 className="title">📌 Pending Payments</h2>

            {payments.length === 0 ? (
                <p className="no-data">No pending payments found.</p>
            ) : (
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>Sl No</th>
                            <th>User Name</th>
                            <th>Subject Name</th>
                            <th>Price</th>
                            <th>UTR Number</th>
                            <th>Status</th>
                            <th>Paid At</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment, index) => (
                            <tr key={payment._id}>
                                <td>{index + 1}</td>
                                <td>{payment.userId?.name || "N/A"}</td>
                                <td>{payment.subjectId?.subjectName || "N/A"}</td>
                                <td>₹{payment.price}</td>
                                <td>{payment.utrNumber}</td>
                                <td>
                                    <span
                                        className={`status-badge ${
                                            payment.status === "verified"
                                                ? "verified"
                                                : payment.status === "rejected"
                                                ? "rejected"
                                                : "pending"
                                        }`}
                                    >
                                        {payment.status}
                                    </span>
                                </td>
                                <td>{payment.paidAt ? new Date(payment.paidAt).toLocaleString() : "N/A"}</td>
                                <td>
                                    <button
                                        className="btn approve"
                                        onClick={() => {
                                            axios
                                                .put(`https://learning-management-system-backend-348o.onrender.com/api/approvePayment/${payment._id}`, { status: "verified" })
                                                .then((res) => {
                                                    alert(res.data.message);
                                                    setPayments(
                                                        payments.map((p) =>
                                                            p._id === payment._id ? { ...p, status: "verified" } : p
                                                        )
                                                    );
                                                    location.reload();
                                                })
                                                .catch((err) => {
                                                    console.error("Error approving payment:", err);
                                                });
                                        }}
                                    >
                                        ✅ Approve
                                    </button>
                                    <button
                                        className="btn reject"
                                        onClick={() => {
                                            axios
                                                .put(`https://learning-management-system-backend-348o.onrender.com/api/approvePayment/${payment._id}`, { status: "rejected" })
                                                .then((res) => {
                                                    alert(res.data.message);
                                                    setPayments(
                                                        payments.map((p) =>
                                                            p._id === payment._id ? { ...p, status: "rejected" } : p
                                                        )
                                                    );
                                                })
                                                .catch((err) => {
                                                    console.error("Error rejecting payment:", err);
                                                });
                                        }}
                                    >
                                        ❌ Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ApprovePayment;
