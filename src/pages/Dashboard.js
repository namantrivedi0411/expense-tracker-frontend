import React, { useEffect, useState } from "react";
import API from "../services/api";
import AddExpense from "../components/AddExpense";
import ExpenseList from "../components/ExpenseList";
import { useNavigate } from "react-router-dom";
import AddIncome from "../components/AddIncome";
import MonthlySummary from "../components/MonthlySummary";
import CategoryPie from "../components/CategoryPie";
import MonthlyBar from "../components/MonthlyBar";
import "./Dashboard.css";

const Dashboard = () => {
    const [incomeTotal, setIncomeTotal] = useState(0);
    const [expenses, setExpenses] = useState([]);
    const [total, setTotal] = useState(0);
    const balance = incomeTotal - total;
    const navigate = useNavigate();

    const fetchExpenses = async () => {
        // get expenses list
        const res = await API.get("/expenses");
        setExpenses(res.data.expenses || res.data);

        // get total expense
        const totalRes = await API.get("/expenses/total");
        setTotal(totalRes.data.total);

        // total income
        const incomeRes = await API.get("/income/total");
        setIncomeTotal(incomeRes.data.total);
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const logoutHandler = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="dashboard">
            <div className="header">
                <h2>Expense Tracker</h2>
                <button onClick={logoutHandler}>Logout</button>
            </div>

            <div className="cards">
                <div className="card">
                    <h4>Income</h4>
                    <h2>₹{incomeTotal}</h2>
                </div>
                <div className="card">
                    <h4>Expense</h4>
                    <h2>₹{total}</h2>
                </div>
                <div className="card">
                    <h4>Balance</h4>
                    <h2>₹{balance}</h2>
                </div>
            </div>

            <div className="card">
                <AddIncome onAdd={fetchExpenses} />
                <AddExpense onAdd={fetchExpenses} />
            </div>

            {/* 🔹 Recent Expenses */}
            <div className="card">
                <ExpenseList expenses={expenses} onDelete={fetchExpenses} />

                {/* ✅ VIEW MORE BUTTON */}
                <div
                    style={{
                        marginTop: "10px",
                        textAlign: "right",
                        cursor: "pointer",
                        fontWeight: "bold",
                        color: "#007bff",
                    }}
                    onClick={() => navigate("/expenses")}
                >
                    View More →
                </div>
            </div>

            <div className="card">
                <MonthlySummary />
            </div>

            <div className="charts">
                <div className="card chart-wrapper">
                    <CategoryPie />
                </div>
                <div className="card chart-wrapper">
                    <MonthlyBar />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
