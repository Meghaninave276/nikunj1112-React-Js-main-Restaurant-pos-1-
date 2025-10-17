import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// 🌟 Main Pages
import HeroSection from "./Components/heroSection/HeroSection";
import Login from "./Components/Login/Login";

// 🧑‍🍳 Waiter Panel Components
import EmployeeDashboard from "./Components/WaiterPanel/EmployeeFlow/EmployeeDashboard";
import SelectTable from "./Components/WaiterPanel/SelectTable/SelectTable";
import CustomerInfo from "./Components/WaiterPanel/CustomerInfo/CustomerInfo";
import TakeOrder from "./Components/WaiterPanel/TakeOrder/TakeOrder";
import UpdateStatus from "./Components/WaiterPanel/UpdateStatus/UpdateStatus";
import GenerateInvoice from "./Components/WaiterPanel/GenerateInvoice/GenerateInvoice";
import History from "./Components/WaiterPanel/History/History";
import ModifyOrder from "./Components/WaiterPanel/ModifyOrder/ModifyOrder";
import WaiterProfile from "./Components/WaiterPanel/Profile/Profile"; // Renamed

// 👑 Admin Panel Components
import AdminProfile from './Components/AdminPanel/profile/profile'; // Renamed
import TotalOrders from "./Components/AdminPanel/TotalOrders/TotalOrders";
import Reports from "./Components/AdminPanel/Reports/Reports";
import Topdishes from "./Components/AdminPanel/Topdishes/Topdishes";
import ManagerFlow from "./Components/AdminPanel/managerFlow/managerFlow";
import TotalEmployees from "./Components/AdminPanel/TotalEmployees/TotalEmployees";
import MenuItems from "./Components/AdminPanel/menuItems/menuItems";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 🏠 Home Page */}
        <Route path="/" element={<HeroSection />} />

        {/* 🔐 Login Page */}
        <Route path="/login" element={<Login />} />

        {/* 👑 Manager Dashboard Routes */}
        <Route path="/manager" element={<ManagerFlow />}>
          <Route index element={<Navigate to="/manager/dashboard" />} />
          <Route path="dashboard" element={<MenuItems />} />
          <Route path="menu-items" element={<MenuItems />} />
          <Route path="total-orders" element={<TotalOrders />} />
          <Route path="total-employees" element={<TotalEmployees />} />
          <Route path="reports" element={<Reports />} />
          <Route path="top-dishes" element={<Topdishes />} />
          <Route path="profile" element={<AdminProfile />} /> {/* Admin Profile */}
        </Route>

        {/* 🧑‍🍳 Waiter Dashboard Routes */}
        <Route path="/dashboard" element={<EmployeeDashboard />}>
          <Route index element={<SelectTable />} />
          <Route path="select-table" element={<SelectTable />} />
          <Route path="customer-info" element={<CustomerInfo />} />
          <Route path="take-order" element={<TakeOrder />} />
          <Route path="update-order" element={<UpdateStatus />} />
          <Route path="modify-order" element={<ModifyOrder />} />
          <Route path="invoice" element={<GenerateInvoice />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<WaiterProfile />} /> {/* Waiter Profile */}
        </Route>

        {/* 🚫 Fallback — redirect to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
