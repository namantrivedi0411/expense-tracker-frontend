import React, { useEffect, useState } from "react";
import API from "../services/api";
import { PieChart, Pie, Tooltip, Cell, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BFE"];

const CategoryPie = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/expenses/category-summary").then(res => {
            setData(res.data.map(d => ({ name: d._id, value: d.total })));
        });
    }, []);

    return (
        <div>
            <h3>Expenses by Category</h3>
            <PieChart width={360} height={260}>
                <Pie data={data} dataKey="value" nameKey="name" outerRadius={90}>
                    {data.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </div>
    );
};

export default CategoryPie;
