import React, { useEffect, useState } from "react";
import API from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const MonthlyBar = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/expenses/monthly-summary").then(res => {
            setData(
                res.data.map(d => ({
                    name: `${monthNames[d._id.month - 1]} ${d._id.year}`,
                    total: d.total,
                }))
            );
        });
    }, []);

    return (
        <div>
            <h3>Monthly Expenses</h3>
            <BarChart width={420} height={260} data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" />
            </BarChart>
        </div>
    );
};

export default MonthlyBar;
