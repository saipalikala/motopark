import { useEffect,useState } from "react";
import { fetchDashboardStatsAPI } from "@/api/orders";
import { useAuth } from "@/context/AuthContext";

import {
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer
} from "recharts";

import "./Admin.css";

const AdminDashboard = ()=>{

const {token} = useAuth();

const [stats,setStats] = useState(null);

useEffect(()=>{

const loadStats = async()=>{

try{

const data = await fetchDashboardStatsAPI(token);

setStats(data);

}catch(err){

console.error(err);

}

};

loadStats();

},[]);

if(!stats){
return <p>Loading dashboard...</p>;
}

/* FORMAT CHART DATA */

const chartData = stats.monthlySales.map(item=>({

month:item._id,
revenue:item.revenue

}));

return(

<div className="admin-dashboard">

<h1>Admin Dashboard</h1>

{/* STATS */}

<div className="stats-grid">

<div className="stat-card">

<h3>Total Revenue</h3>

<p>₹{stats.totalRevenue}</p>

</div>

<div className="stat-card">

<h3>Total Orders</h3>

<p>{stats.totalOrders}</p>

</div>

</div>

{/* SALES CHART */}

<h2>Monthly Sales</h2>

<div style={{width:"100%",height:300}}>

<ResponsiveContainer>

<LineChart data={chartData}>

<CartesianGrid strokeDasharray="3 3" />

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line type="monotone" dataKey="revenue"/>

</LineChart>

</ResponsiveContainer>

</div>

{/* RECENT ORDERS */}

<h2>Recent Orders</h2>

<div className="admin-table">

{stats.recentOrders.map(order=>(

<div key={order._id} className="admin-row">

<span>{order.customerName}</span>

<span>₹{order.totalAmount}</span>

<span>{order.orderStatus}</span>

<span>

{new Date(order.createdAt).toLocaleDateString()}

</span>

</div>

))}

</div>

</div>

);

};

export default AdminDashboard;