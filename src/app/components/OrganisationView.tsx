import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit2, 
  Power, 
  PowerOff, 
  Mail, 
  Monitor, 
  Calendar,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  X,
  Building2,
  Upload,
  Phone,
  MapPin,
  Hash,
  ArrowRight,
  User,
  ShieldCheck,
  Copy,
  Check,
  Link as LinkIcon,
  Image as ImageIcon,
  ChevronRight,
  Eye,
  Settings,
  Globe,
  Smartphone
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Device {
  id: string;
  name: string;
  ipAddress: string;
  macAddress: string;
  status: "Online" | "Offline";
  currentContent: string;
  assignedPlaylist: string;
}

interface Organisation {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  logo: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  postCode: string;
  city: string;
  devicesUsed: number;
  devicesAllowed: number;
  status: "Active" | "Expired soon" | "Suspended";
  startDate: string;
  expiryDate: string;
  licenseNumber: string;
}

export const OrganisationView: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeviceListOpen, setIsDeviceListOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedOrg, setSelectedOrg] = useState<Organisation | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [organisations, setOrganisations] = useState<Organisation[]>([
    {
      id: "1",
      name: "Global Tech Solutions",
      contactPerson: "Alexander Wright",
      email: "contact@globaltech.com",
      logo: "https://images.unsplash.com/photo-1761624159387-5f9d883b4415?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      phone: "+44 20 7123 4567",
      addressLine1: "123 Innovation Way",
      addressLine2: "Silicon Quarter",
      postCode: "EC1V 2NX",
      city: "London",
      devicesUsed: 12,
      devicesAllowed: 20,
      status: "Active",
      startDate: "2025-02-15",
      expiryDate: "2027-02-15",
      licenseNumber: "DMT-73A9-B2C1"
    },
    {
      id: "2",
      name: "EcoRetail Dynamics",
      contactPerson: "Sarah Jenkins",
      email: "ops@ecoretail.io",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      phone: "+1 415 555 0123",
      addressLine1: "45 Sustainable Plaza",
      addressLine2: "Suite 400",
      postCode: "94103",
      city: "San Francisco",
      devicesUsed: 48,
      devicesAllowed: 50,
      status: "Expired soon",
      startDate: "2024-03-20",
      expiryDate: "2026-03-20",
      licenseNumber: "DMT-4K92-L0P8"
    },
    {
      id: "3",
      name: "Nordic Media Hub",
      contactPerson: "Lars Olsen",
      email: "admin@nordichub.no",
      logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      phone: "+47 22 33 44 55",
      addressLine1: "Karl Johans gate 22",
      addressLine2: "",
      postCode: "0154",
      city: "Oslo",
      devicesUsed: 5,
      devicesAllowed: 10,
      status: "Suspended",
      startDate: "2024-12-01",
      expiryDate: "2026-12-01",
      licenseNumber: "DMT-9Z2W-V7X3"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    postCode: "",
    city: "",
    logo: "",
    licenseNumber: "",
    startDate: "",
    expiryDate: "",
    devicesAllowed: "50"
  });

  const generateLicense = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const segment = () => Array.from({length: 4}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
    return `DMT-${segment()}-${segment()}`;
  };

  const handleAddClick = () => {
    setModalMode("add");
    setFormData({
      name: "", contactPerson: "", email: "", phone: "",
      addressLine1: "", addressLine2: "", postCode: "", city: "",
      logo: "", licenseNumber: generateLicense(), startDate: "", expiryDate: "", devicesAllowed: "50"
    });
    setIsModalOpen(true);
  };

  const handleEditClick = (org: Organisation) => {
    setModalMode("edit");
    setSelectedOrg(org);
    setFormData({
      name: org.name,
      contactPerson: org.contactPerson,
      email: org.email,
      phone: org.phone,
      addressLine1: org.addressLine1,
      addressLine2: org.addressLine2,
      postCode: org.postCode,
      city: org.city,
      logo: org.logo,
      licenseNumber: org.licenseNumber,
      startDate: org.startDate,
      expiryDate: org.expiryDate,
      devicesAllowed: org.devicesAllowed.toString()
    });
    setIsModalOpen(true);
  };

  const handleViewDevices = (org: Organisation) => {
    setSelectedOrg(org);
    setIsDeviceListOpen(true);
  };

  const copyLicense = () => {
    navigator.clipboard.writeText(formData.licenseNumber);
    setCopied(true);
    toast.success("License code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === "add") {
      const newOrg: Organisation = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        devicesUsed: 0,
        devicesAllowed: parseInt(formData.devicesAllowed) || 0,
        status: "Active",
      } as Organisation;
      setOrganisations([newOrg, ...organisations]);
      toast.success("Organisation Registered");
    } else {
      setOrganisations(organisations.map(o => o.id === selectedOrg?.id ? {
        ...o,
        ...formData,
        devicesAllowed: parseInt(formData.devicesAllowed) || 0
      } : o));
      toast.success("Organisation Updated");
    }
    setIsModalOpen(false);
  };

  const getStatusStyle = (status: Organisation["status"]) => {
    switch (status) {
      case "Active": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Expired soon": return "bg-amber-50 text-amber-600 border-amber-100";
      case "Suspended": return "bg-red-50 text-red-600 border-red-100";
      default: return "bg-zinc-50 text-zinc-600 border-zinc-100";
    }
  };

  const mockDevices: Device[] = [
    { id: "d1", name: "Main Entrance Player", ipAddress: "192.168.1.104", macAddress: "00:1A:2B:3C:4D:5E", status: "Online", currentContent: "Welcome_Promo_V4.mp4", assignedPlaylist: "Reception_Grid" },
    { id: "d2", name: "Level 2 Lift Lobby", ipAddress: "192.168.1.112", macAddress: "00:1A:2B:3C:4D:5F", status: "Online", currentContent: "Safety_Notices_2026.png", assignedPlaylist: "Internal_Comms" },
    { id: "d3", name: "Cafeteria Display B", ipAddress: "192.168.1.145", macAddress: "00:1A:2B:3C:4D:60", status: "Offline", currentContent: "N/A", assignedPlaylist: "Food_Menus" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-deep-space tracking-tight">Enterprise Partners</h1>
          <p className="text-alloy-grey text-sm font-medium">Manage authorized organizations and their infrastructure nodes.</p>
        </div>
        <button 
          onClick={handleAddClick}
          className="group px-6 py-3.5 bg-tech-teal hover:bg-electric-cyan text-deep-space text-sm font-black rounded-2xl flex items-center gap-3 transition-all shadow-xl shadow-tech-teal/10 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Register Organisation
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead className="bg-cloud-white border-b border-zinc-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Partner Node</th>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Contact</th>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">System Load</th>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Expiry</th>
                <th className="px-8 py-5 text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              <AnimatePresence>
                {organisations.map((org) => (
                  <motion.tr 
                    key={org.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group hover:bg-cloud-white/40 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl border border-zinc-100 bg-white p-1 shadow-sm flex-shrink-0">
                          <ImageWithFallback src={org.logo} alt={org.name} className="w-full h-full object-cover rounded-[0.9rem]" />
                        </div>
                        <div>
                          <p className="font-bold text-deep-space text-base mb-1">{org.name}</p>
                          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-cloud-white rounded-lg text-[10px] font-bold text-alloy-grey uppercase tracking-wider">
                            <ShieldCheck className="w-3 h-3 text-tech-teal" />
                            {org.licenseNumber}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="font-bold text-deep-space text-sm">{org.contactPerson}</p>
                        <p className="text-alloy-grey text-xs font-medium">{org.email}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-2 w-40">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                          <span className="text-alloy-grey">Devices</span>
                          <span className="text-deep-space">{org.devicesUsed} / {org.devicesAllowed}</span>
                        </div>
                        <div className="w-full h-2 bg-cloud-white rounded-full overflow-hidden p-0.5 border border-zinc-100">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(org.devicesUsed / org.devicesAllowed) * 100}%` }}
                            className={`h-full rounded-full ${ (org.devicesUsed / org.devicesAllowed) > 0.9 ? 'bg-amber-500' : 'bg-tech-teal' }`}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest ${getStatusStyle(org.status).replace('emerald', 'tech-teal').replace('blue', 'electric-cyan').replace('zinc', 'alloy-grey')}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${org.status === 'Active' ? 'bg-tech-teal' : org.status === 'Suspended' ? 'bg-red-500' : 'bg-amber-500 animate-pulse'}`} />
                        {org.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-deep-space">
                      {new Date(org.expiryDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        <button 
                          onClick={() => handleViewDevices(org)}
                          className="p-2.5 text-alloy-grey hover:text-tech-teal hover:bg-white border border-transparent hover:border-zinc-100 rounded-xl transition-all"
                          title="View Devices"
                        >
                          <Smartphone className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditClick(org)}
                          className="p-2.5 text-alloy-grey hover:text-deep-space hover:bg-white border border-transparent hover:border-zinc-100 rounded-xl transition-all"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-2.5 text-alloy-grey hover:text-red-500 hover:bg-white border border-transparent hover:border-zinc-100 rounded-xl transition-all"
                          title="Deactivate"
                        >
                          <PowerOff className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="fixed inset-0 bg-deep-space/40 backdrop-blur-xl" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }} className="relative w-full max-w-2xl bg-white border border-zinc-100 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-zinc-100 p-8 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-deep-space flex items-center justify-center text-tech-teal shadow-lg shadow-tech-teal/10">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-deep-space">{modalMode === 'add' ? 'Register New Partner' : 'Update Partner Node'}</h2>
                    <p className="text-[10px] font-black text-alloy-grey uppercase tracking-widest mt-0.5">Configuration Interface</p>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-cloud-white rounded-full transition-all text-alloy-grey hover:text-deep-space">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-10 space-y-10 bg-white">
                {/* Logo & Identity */}
                <div className="flex flex-col items-center gap-6 p-8 rounded-[2rem] bg-cloud-white border border-zinc-100 group relative">
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-28 h-28 rounded-3xl bg-white border border-zinc-100 shadow-sm flex items-center justify-center text-zinc-300 overflow-hidden cursor-pointer hover:border-tech-teal transition-all relative group/logo"
                  >
                    {formData.logo ? (
                      <img src={formData.logo} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-10 h-10 opacity-20" />
                    )}
                    <div className="absolute inset-0 bg-deep-space/40 opacity-0 group-hover/logo:opacity-100 flex items-center justify-center transition-opacity">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-deep-space">Organisation Identity Visual</p>
                    <p className="text-[10px] text-alloy-grey font-black uppercase tracking-widest mt-1">Click to modify brand logo</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12 pb-6">
                  {/* Basic Info */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-tech-teal rounded-full" />
                      <h3 className="text-lg font-bold text-deep-space uppercase tracking-tight">Identity & Communication</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Organisation Name</label>
                        <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space" placeholder="Legal Entity Name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Contact Person</label>
                        <input required value={formData.contactPerson} onChange={e => setFormData({...formData, contactPerson: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space" placeholder="Full Name" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Email Address</label>
                        <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space" placeholder="admin@domain.com" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Phone Number</label>
                        <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space" placeholder="+XX XXX XXX XXXX" />
                      </div>
                    </div>
                  </div>

                  {/* Location Info */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-electric-cyan rounded-full" />
                      <h3 className="text-lg font-bold text-deep-space uppercase tracking-tight">Geographic Hub</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Address Line 1</label>
                        <input required value={formData.addressLine1} onChange={e => setFormData({...formData, addressLine1: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:border-tech-teal outline-none text-sm font-semibold text-deep-space" placeholder="Street number & name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Address Line 2 (Optional)</label>
                        <input value={formData.addressLine2} onChange={e => setFormData({...formData, addressLine2: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:border-tech-teal outline-none text-sm font-semibold text-deep-space" placeholder="Suite, floor, etc." />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Post Code</label>
                        <input required value={formData.postCode} onChange={e => setFormData({...formData, postCode: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:border-tech-teal outline-none text-sm font-semibold text-deep-space" placeholder="Zip/Post code" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">City</label>
                        <input required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full px-4 py-3 bg-cloud-white border border-zinc-100 rounded-xl focus:border-tech-teal outline-none text-sm font-semibold text-deep-space" placeholder="City name" />
                      </div>
                    </div>
                  </div>

                  {/* System & Licensing */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-deep-space rounded-full" />
                      <h3 className="text-lg font-bold text-deep-space uppercase tracking-tight">System Provisioning</h3>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-deep-space text-white relative overflow-hidden shadow-2xl">
                       <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                          <div>
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-1">Generated License Authority</p>
                            <p className="text-3xl font-mono font-bold tracking-widest text-electric-cyan">{formData.licenseNumber}</p>
                          </div>
                          <button type="button" onClick={copyLicense} className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl text-xs font-black transition-all flex items-center gap-3 backdrop-blur-md">
                            {copied ? <Check className="w-4 h-4 text-tech-teal" /> : <Copy className="w-4 h-4" />}
                            COPY CODE
                          </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">License Validity (Start)</label>
                        <div className="relative">
                          <button 
                            type="button"
                            onClick={(e) => {
                              const input = e.currentTarget.nextElementSibling as HTMLInputElement;
                              input.showPicker();
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tech-teal hover:text-electric-cyan transition-colors z-10"
                          >
                            <Calendar className="w-full h-full" />
                          </button>
                          <input 
                            type="date" 
                            required 
                            value={formData.startDate} 
                            onChange={e => setFormData({...formData, startDate: e.target.value})} 
                            className="w-full pl-12 pr-4 py-4 bg-cloud-white border border-zinc-100 rounded-2xl focus:border-tech-teal outline-none text-sm font-bold text-deep-space appearance-none" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">License Validity (Expiry)</label>
                        <div className="relative">
                          <button 
                            type="button"
                            onClick={(e) => {
                              const input = e.currentTarget.nextElementSibling as HTMLInputElement;
                              input.showPicker();
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tech-teal hover:text-electric-cyan transition-colors z-10"
                          >
                            <Calendar className="w-full h-full" />
                          </button>
                          <input 
                            type="date" 
                            required 
                            value={formData.expiryDate} 
                            onChange={e => setFormData({...formData, expiryDate: e.target.value})} 
                            className="w-full pl-12 pr-4 py-4 bg-cloud-white border border-zinc-100 rounded-2xl focus:border-tech-teal outline-none text-sm font-bold text-deep-space appearance-none" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]">Device Limitation Limit</label>
                      <div className="relative">
                        <Monitor className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-alloy-grey pointer-events-none" />
                        <input type="number" required value={formData.devicesAllowed} onChange={e => setFormData({...formData, devicesAllowed: e.target.value})} className="w-full pl-12 pr-4 py-4 bg-cloud-white border border-zinc-100 rounded-2xl focus:border-tech-teal outline-none text-sm font-bold text-deep-space" placeholder="50" />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-8 flex gap-4 sticky bottom-0 bg-white/80 backdrop-blur-sm pb-2 z-30">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-10 py-5 bg-cloud-white hover:bg-zinc-100 text-alloy-grey rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">Discard Changes</button>
                    <button type="submit" className="flex-1 py-5 bg-deep-space text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-deep-space/90 transition-all shadow-xl shadow-deep-space/10 active:scale-[0.98]">
                      {modalMode === 'add' ? 'Finalize Registration' : 'Save Modifications'}
                      <ShieldCheck className="w-4 h-4 text-tech-teal" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Device List Modal */}
      <AnimatePresence>
        {isDeviceListOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsDeviceListOpen(false)} className="fixed inset-0 bg-deep-space/40 backdrop-blur-xl" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-5xl bg-white border border-zinc-100 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
              {/* Header */}
              <div className="bg-deep-space p-8 flex justify-between items-center text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-tech-teal">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{selectedOrg?.name} &bull; Infrastructure</h2>
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-0.5">Asset Monitoring Node</p>
                  </div>
                </div>
                <button onClick={() => setIsDeviceListOpen(false)} className="p-3 hover:bg-white/10 rounded-full transition-all text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Table Body */}
              <div className="flex-1 overflow-y-auto p-10 bg-white">
                <div className="border border-zinc-100 rounded-3xl overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-cloud-white">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-widest">Device Identity</th>
                        <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-widest">Network Config</th>
                        <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-widest">Live Status</th>
                        <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-widest">Deployment</th>
                        <th className="px-6 py-4 text-[10px] font-black text-alloy-grey uppercase tracking-widest text-right">Preview</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                      {mockDevices.map(device => (
                        <tr key={device.id} className="hover:bg-cloud-white/50 transition-colors">
                          <td className="px-6 py-5">
                            <p className="font-bold text-deep-space text-sm">{device.name}</p>
                            <p className="text-[10px] text-alloy-grey font-bold uppercase tracking-wider mt-0.5">ID: {device.id}</p>
                          </td>
                          <td className="px-6 py-5">
                            <div className="space-y-1">
                              <p className="text-xs font-mono text-deep-space flex items-center gap-2">
                                <Globe className="w-3 h-3 text-alloy-grey" /> {device.ipAddress}
                              </p>
                              <p className="text-[10px] font-mono text-alloy-grey">{device.macAddress}</p>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full ${device.status === 'Online' ? 'bg-tech-teal shadow-[0_0_8px_#06B6D4]' : 'bg-red-500'}`} />
                              <span className={`text-[10px] font-black uppercase tracking-widest ${device.status === 'Online' ? 'text-tech-teal' : 'text-red-500'}`}>
                                {device.status}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="space-y-1">
                              <p className="text-xs font-bold text-deep-space truncate max-w-[150px]">{device.currentContent}</p>
                              <p className="text-[10px] text-alloy-grey font-medium uppercase tracking-widest">P: {device.assignedPlaylist}</p>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-right">
                            <button className="px-4 py-2 bg-cloud-white hover:bg-zinc-100 border border-zinc-100 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 ml-auto transition-all">
                              <Eye className="w-3 h-3 text-tech-teal" />
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-8 bg-cloud-white border-t border-zinc-100 flex justify-end">
                <button onClick={() => setIsDeviceListOpen(false)} className="px-8 py-3 bg-deep-space text-white text-xs font-black rounded-xl uppercase tracking-widest active:scale-95 transition-all">
                  Close Dashboard
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
