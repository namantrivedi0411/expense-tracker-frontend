import React, { useState } from "react";
import API from "../services/api";

const ExpenseList = ({ expenses, onDelete }) => {
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editAmount, setEditAmount] = useState("");

    const deleteHandler = async (id) => {
        try {
            await API.delete(`/expenses/${id}`);
            onDelete(); // refresh list
        } catch (error) {
            console.error("Delete failed:", error.response?.data || error.message);
        }
    };

    const startEdit = (expense) => {
        setEditingId(expense._id);
        setEditTitle(expense.title);
        setEditAmount(expense.amount);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle("");
        setEditAmount("");
    };

    const saveEdit = async (id) => {
        try {
            await API.put(`/expenses/${id}`, {
                title: editTitle,
                amount: Number(editAmount),
            });
            setEditingId(null);
            onDelete(); // refresh list
        } catch (error) {
            console.error("Edit failed:", error.response?.data || error.message);
        }
    };

    return (
        <ul className="expense-list">
            {expenses.map((e) => (
                <li key={e._id} className="expense-item">
                    {editingId === e._id ? (
                        <div className="edit-form">
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(ev) => setEditTitle(ev.target.value)}
                                className="edit-input"
                                placeholder="Expense title"
                            />

                            <input
                                type="number"
                                value={editAmount}
                                onChange={(ev) => setEditAmount(ev.target.value)}
                                className="edit-input"
                                placeholder="Amount"
                            />
                        </div>
                    ) : (
                        <span>
                            {e.title} — ₹{e.amount} ({e.category})
                        </span>
                    )}

                    <div className="expense-actions">
                        {editingId === e._id ? (
                            <>
                                <button
                                    className="btn-save"
                                    onClick={() => saveEdit(e._id)}
                                >
                                    Save
                                </button>
                                <button
                                    className="btn-cancel"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button
                                className="btn-edit"
                                onClick={() => startEdit(e)}
                            >
                                Edit
                            </button>
                        )}

                        <button
                            className="btn-delete"
                            onClick={() => deleteHandler(e._id)}
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default ExpenseList;
