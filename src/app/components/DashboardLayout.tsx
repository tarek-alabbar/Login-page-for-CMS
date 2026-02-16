import React, { useState } from "react";
import { DashboardView } from "./DashboardView";
import { OrganisationView } from "./OrganisationView";
import { LayoutGrid, Building2, Bell, User, LogOut, ChevronDown } from "lucide-react";
import logo from "figma:asset/5710bb47d60663e22c0d55e891297082e22bc146.png";

interface DashboardLayoutProps {
  onLogout: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "organisation">("dashboard");

  return (
    <div className="min-h-screen bg-cloud-white flex flex-col font-sans">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-zinc-100 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-10">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img src={logo} alt="Damatech" className="h-9 w-auto object-contain" />
              <div className="h-6 w-px bg-zinc-200 mx-2 hidden sm:block" />
              <span className="text-xs font-bold text-alloy-grey uppercase tracking-[0.2em] hidden sm:block">CMS</span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center h-18">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`h-full px-5 flex items-center gap-2.5 text-sm font-bold transition-all relative group ${
                  activeTab === "dashboard" ? "text-tech-teal" : "text-alloy-grey hover:text-deep-space"
                }`}
              >
                <LayoutGrid className={`w-4 h-4 ${activeTab === "dashboard" ? "text-tech-teal" : "text-zinc-400 group-hover:text-alloy-grey"}`} />
                Dashboard
                {activeTab === "dashboard" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-tech-teal" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("organisation")}
                className={`h-full px-5 flex items-center gap-2.5 text-sm font-bold transition-all relative group ${
                  activeTab === "organisation" ? "text-tech-teal" : "text-alloy-grey hover:text-deep-space"
                }`}
              >
                <Building2 className={`w-4 h-4 ${activeTab === "organisation" ? "text-tech-teal" : "text-zinc-400 group-hover:text-alloy-grey"}`} />
                Organisation
                {activeTab === "organisation" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-tech-teal" />
                )}
              </button>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-xl bg-cloud-white hover:bg-zinc-100 text-alloy-grey transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            
            <div className="h-8 w-px bg-zinc-100 mx-1" />

            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-deep-space">Admin User</p>
                <p className="text-[10px] font-medium text-alloy-grey uppercase tracking-wider">Enterprise Admin</p>
              </div>
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-tech-teal/5 border border-tech-teal/10 flex items-center justify-center text-tech-teal font-bold overflow-hidden shadow-sm">
                  AD
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-alloy-grey hover:text-red-500 transition-colors"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-6 py-8">
        {activeTab === "dashboard" ? <DashboardView /> : <OrganisationView />}
      </main>

      {/* Status Bar */}
      <footer className="bg-white border-t border-zinc-100 py-3 px-6">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center text-[10px] font-bold text-alloy-grey uppercase tracking-[0.1em]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              System Online
            </span>
            <span className="hidden sm:inline">Region: Europe-West-1</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Version 4.2.0-stable</span>
            <span className="text-tech-teal">View Logs</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
