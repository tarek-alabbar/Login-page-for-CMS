import React from "react";
import { motion } from "motion/react";
import {
  Building2,
  Monitor,
  ShieldCheck,
  ShieldAlert,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  PlusCircle,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  History,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export const DashboardView: React.FC = () => {
  const stats = [
    {
      label: "Registered Organisations",
      count: "24",
      icon: Building2,
      color: "text-deep-space",
      bg: "bg-cloud-white",
      description: "Active enterprise partners",
    },
    {
      label: "Live Licenses",
      count: "18",
      icon: ShieldCheck,
      color: "text-tech-teal",
      bg: "bg-tech-teal/10",
      description: "Operational system nodes",
    },
    {
      label: "Expired Licenses",
      count: "6",
      icon: ShieldAlert,
      color: "text-red-500",
      bg: "bg-red-50",
      description: "Requiring immediate renewal",
    },
    {
      label: "Total Infrastructure Nodes",
      count: "1,284",
      icon: Smartphone,
      color: "text-electric-cyan",
      bg: "bg-electric-cyan/10",
      description: "Connected playback devices",
    },
  ];

  const newlyAddedOrgs = [
    {
      name: "Nova Logistics",
      date: "Feb 14, 2026",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    },
    {
      name: "Quantum Retail",
      date: "Feb 10, 2026",
      logo: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=100&h=100&fit=crop",
    },
    {
      name: "Apex Healthcare",
      date: "Feb 08, 2026",
      logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    },
  ];

  const nearlyExpiredOrgs = [
    {
      name: "Global Tech Solutions",
      expiry: "In 3 days",
      status: "Critical",
      license: "DMT-73A9-B2C1",
    },
    {
      name: "EcoRetail Dynamics",
      expiry: "In 12 days",
      status: "Warning",
      license: "DMT-4K92-L0P8",
    },
    {
      name: "Stellar Media Group",
      expiry: "In 15 days",
      status: "Warning",
      license: "DMT-1X4R-K9L2",
    },
  ];

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-deep-space tracking-tight">
            System Oversight
          </h1>
          <p className="text-alloy-grey font-medium mt-1">
            Holistic monitoring of the Damatech Intelligent
            ecosystem.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-alloy-grey bg-cloud-white px-4 py-2 rounded-xl border border-zinc-100">
          <History className="w-3 h-3 text-tech-teal" />
          Last Refreshed: Just Now
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-200/40 relative overflow-hidden group"
          >
            <div
              className={`absolute top-0 right-0 w-32 h-32 ${stat.bg} rounded-full -mr-16 -mt-16 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity`}
            />
            <div className="relative z-10">
              <div
                className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center mb-6`}
              >
                <stat.icon
                  className={`w-6 h-6 ${stat.color}`}
                />
              </div>
              <p className="text-4xl font-black text-deep-space tracking-tighter">
                {stat.count}
              </p>
              <h3 className="text-sm font-bold text-deep-space mt-2">
                {stat.label}
              </h3>
              <p className="text-[10px] font-black text-alloy-grey uppercase tracking-widest mt-1 opacity-60">
                {stat.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Newly Added Organisations */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-tech-teal rounded-full" />
              <h2 className="text-lg font-bold text-deep-space uppercase tracking-tight">
                New Partners
              </h2>
            </div>
            <button className="text-[10px] font-black text-alloy-grey hover:text-tech-teal uppercase tracking-[0.2em] transition-colors">
              View Directory
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-200/30 p-4">
            <div className="space-y-2">
              {newlyAddedOrgs.map((org, i) => (
                <motion.div
                  key={org.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.4 }}
                  className="flex items-center justify-between p-4 hover:bg-cloud-white rounded-3xl transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border border-zinc-100 shadow-sm bg-white p-1">
                      <ImageWithFallback
                        src={org.logo}
                        alt={org.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-deep-space">
                        {org.name}
                      </h4>
                      <p className="text-[10px] font-black text-alloy-grey uppercase tracking-widest mt-0.5">
                        Joined {org.date}
                      </p>
                    </div>
                  </div>
                  <button className="p-3 bg-white border border-zinc-100 rounded-2xl text-alloy-grey group-hover:text-tech-teal group-hover:border-tech-teal/20 transition-all shadow-sm">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* License Expiry Monitoring */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-red-500 rounded-full" />
              <h2 className="text-lg font-bold text-deep-space uppercase tracking-tight">
                Expiry Watchlist
              </h2>
            </div>
            <button className="text-[10px] font-black text-alloy-grey hover:text-red-500 uppercase tracking-[0.2em] transition-colors">
              Emergency Protocol
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-200/30 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-cloud-white">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">
                    Partner Node
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">
                    Timeframe
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em] text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {nearlyExpiredOrgs.map((org, i) => (
                  <motion.tr
                    key={org.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.5 }}
                    className="group hover:bg-cloud-white transition-colors"
                  >
                    <td className="px-6 py-5">
                      <p className="font-bold text-deep-space text-sm">
                        {org.name}
                      </p>
                      <p className="text-[10px] font-black text-alloy-grey uppercase tracking-widest mt-0.5">
                        {org.license}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-deep-space font-bold text-xs">
                        <Calendar className="w-3.5 h-3.5 text-alloy-grey" />
                        {org.expiry}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                          org.status === "Critical"
                            ? "bg-red-50 text-red-600 border border-red-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                      >
                        {org.status === "Critical" ? (
                          <AlertTriangle className="w-3 h-3" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {org.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Global Inventory Stat Widget */}
      <div className="bg-deep-space rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl shadow-deep-space/20">
        <div className="absolute top-0 right-0 w-[40%] h-full bg-tech-teal/10 blur-[100px] -mr-20" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Global Inventory Overview
            </h3>
            <p className="text-white/40 text-sm font-medium mt-1 uppercase tracking-widest">
              Total Managed Assets across all Registered
              Organisations
            </p>
          </div>
          <div className="flex gap-12">
            <div className="text-center">
              <p className="text-4xl font-black text-tech-teal tracking-tighter">
                142
              </p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-2">
                Active Orgs
              </p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <p className="text-4xl font-black text-electric-cyan tracking-tighter">
                4,892
              </p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-2">
                Total Devices
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};