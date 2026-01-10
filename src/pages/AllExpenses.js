import React, { useEffect, useState } from "react";
import API from "../services/api";

const AllExpenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAllExpenses();
    }, []);

    const fetchAllExpenses = async () => {
        try {
            console.log("🔥 Fetching ALL expenses");
            const res = await API.get("/expenses/all");

            console.log("🔥 API response:", res.data);

            setExpenses(res.data.expenses); // ⬅️ ONLY this
        } catch (err) {
            console.error("Failed to fetch all expenses", err);
        } finally {
            setLoading(false);
        }
    };

    const groupedExpenses = expenses.reduce((acc, expense) => {
        const date = new Date(expense.date);
        const key = date.toLocaleString("default", {
            month: "long",
            year: "numeric",
        });

        if (!acc[key]) acc[key] = [];
        acc[key].push(expense);
        return acc;
    }, {});

    if (loading) return <p>Loading...</p>;

    return (
        <div className="dashboard">
            <div className="header">
                <h2>All Expenses</h2>
            </div>

            {Object.keys(groupedExpenses).map((month) => (
                <div key={month} className="card">
                    <h3>{month}</h3>

                    {groupedExpenses[month].map((e) => (
                        <div key={e._id} className="expense-item">
                            <div>
                                <strong>{e.title}</strong>
                                <div style={{ fontSize: "12px", opacity: 0.7 }}>
                                    {e.category}
                                </div>
                            </div>
                            <div style={{ fontWeight: "bold" }}>₹{e.amount}</div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default AllExpenses;