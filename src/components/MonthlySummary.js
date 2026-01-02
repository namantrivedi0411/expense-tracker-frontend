import React, { useEffect, useState } from "react";
import API from "../services/api";

const MonthlySummary = () => {
    const [summary, setSummary] = useState([]);

    useEffect(() => {
        const fetchSummary = async () => {
            const res = await API.get("/expenses/monthly-summary");
            setSummary(res.data);
        };
        fetchSummary();
    }, []);

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ];

    return (
        <div>
            <h3>Monthly Summary</h3>
            <ul>
                {summary.map((item, index) => (
                    <li key={index}>
                        {monthNames[item._id.month - 1]} {item._id.year} → ₹{item.total}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MonthlySummary;
