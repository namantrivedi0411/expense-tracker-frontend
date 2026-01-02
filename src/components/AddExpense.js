import React, { useState } from "react";
import API from "../services/api";

const AddExpense = ({ onAdd }) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");
    const [loading, setLoading] = useState(false);

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!title || !amount) return;
        setLoading(true);

        console.log("Add Expense clicked");

        try {
            await API.post("/expenses", {
                title,
                amount: Number(amount),
                category,
            });

            // clear inputs only on success
            setTitle("");
            setAmount("");
            setCategory("Food");

            onAdd();
        } catch (error) {
            console.error(
                "Add expense failed:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={submitHandler}>
            {/* Title + Amount */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "10px" }}>
                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>

            {/* Category + Button */}
            <div style={{ display: "flex", gap: "12px" }}>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                        flex: 1,
                        background: "#111",
                        color: "white",
                        border: "1px solid #333",
                        padding: "10px",
                        borderRadius: "6px",
                        fontSize: "14px",
                    }}
                >
                    <option>Food</option>
                    <option>Transport</option>
                    <option>Shopping</option>
                    <option>Bills</option>
                    <option>Other</option>
                </select>

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Expense"}
                </button>
            </div>
        </form>
    );
};

export default AddExpense;

