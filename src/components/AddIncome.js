import React, { useState } from "react";
import API from "../services/api";

const AddIncome = ({ onAdd }) => {
    const [amount, setAmount] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();
        console.log("Add income clicked"); // 🔥 frontend proof

        try {
            await API.post("/income", {
                amount: Number(amount),
            });
            setAmount("");
            onAdd();
        } catch (err) {
            console.error("Income error:", err.response);
            alert("Failed to add income");
        }
    };

    return (
        <form onSubmit={submitHandler}>
            <input
                placeholder="Income amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <button type="submit">Add Income</button>
        </form>
    );
};

export default AddIncome;
