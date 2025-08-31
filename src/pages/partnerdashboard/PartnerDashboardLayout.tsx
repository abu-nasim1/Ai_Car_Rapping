import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { Outlet } from "react-router-dom";

// Main Layout Component
export default function PartnerDashboardLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="grid grid-cols-12 ">
                <div className=" col-span-2 ">
                    <Sidebar />
                </div>
                <div className=" col-span-10">
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    );
}

// fixed

