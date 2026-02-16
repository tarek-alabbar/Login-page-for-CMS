import React, { useState } from "react";
import { LoginForm } from "./components/LoginForm";
import { DashboardLayout } from "./components/DashboardLayout";
import { Toaster } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import logo from "figma:asset/5710bb47d60663e22c0d55e891297082e22bc146.png";

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-cloud-white font-sans selection:bg-tech-teal/20 selection:text-deep-space">
      <Toaster position="top-right" richColors />
      
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div
            key="login-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
          >
            {/* Soft Animated Background */}
            <div className="absolute inset-0 z-0 bg-cloud-white">
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
                <img src={logo} alt="" className="w-[80%] max-w-4xl grayscale" />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 50, 0], y: [0, -30, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-tech-teal/10 rounded-full blur-[120px]" 
              />
              <motion.div 
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2], x: [0, -40, 0], y: [0, 40, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] bg-electric-cyan/10 rounded-full blur-[140px]" 
              />
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                   style={{ backgroundImage: 'radial-gradient(#0F172A 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} 
              />
            </div>

            <main className="relative z-10 w-full flex flex-col items-center">
              <LoginForm onSuccess={handleLoginSuccess} />
              <div className="mt-10 flex flex-col items-center gap-1">
                <p className="text-alloy-grey text-xs font-semibold uppercase tracking-[0.2em]">Damatech Secure Portal</p>
                <div className="h-px w-12 bg-zinc-200 mt-2" />
              </div>
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <DashboardLayout onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
