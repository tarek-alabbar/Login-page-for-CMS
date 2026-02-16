import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import logo from "figma:asset/5710bb47d60663e22c0d55e891297082e22bc146.png";

interface LoginFormProps {
  onSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    
    toast.success("Login Successful", {
      description: "Welcome back to Damatech Intelligent Systems.",
    });
    
    if (onSuccess) onSuccess();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-deep-space/10 border border-white/50 overflow-hidden"
    >
      <div className="px-8 pt-12 pb-8 text-center">
        <div className="flex justify-center mb-8">
          <img 
            src={logo} 
            alt="Damatech Logo" 
            className="h-16 w-auto object-contain"
          />
        </div>
        <p className="text-alloy-grey text-sm font-medium tracking-wide">Secure CMS Access Node</p>
      </div>

      <div className="px-10 pb-10">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em] ml-1" htmlFor="email">
              Admin Credential
            </label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-300 group-focus-within:text-tech-teal transition-colors" />
              <input
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                type="email"
                placeholder="admin@damatech.com"
                className={`w-full pl-12 pr-4 py-3.5 bg-cloud-white border ${
                  errors.email ? "border-red-500" : "border-zinc-100"
                } rounded-2xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space`}
              />
            </div>
            {errors.email && (
              <p className="text-[10px] font-bold text-red-500 mt-1 ml-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[10px] font-black text-alloy-grey uppercase tracking-[0.2em]" htmlFor="password">
                Authentication Key
              </label>
              <a href="#" className="text-[11px] font-bold text-tech-teal hover:text-electric-cyan transition-colors">
                Lost Key?
              </a>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-300 group-focus-within:text-tech-teal transition-colors" />
              <input
                {...register("password", { 
                  required: "Password is required",
                  minLength: { value: 6, message: "Minimum 6 characters" }
                })}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={`w-full pl-12 pr-12 py-3.5 bg-cloud-white border ${
                  errors.password ? "border-red-500" : "border-zinc-100"
                } rounded-2xl focus:ring-4 focus:ring-tech-teal/5 focus:border-tech-teal outline-none transition-all text-sm font-semibold text-deep-space`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-zinc-500 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[10px] font-bold text-red-500 mt-1 ml-1">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2 px-1">
            <input
              {...register("remember")}
              type="checkbox"
              id="remember"
              className="w-4 h-4 rounded-md border-zinc-200 text-tech-teal focus:ring-tech-teal cursor-pointer"
            />
            <label htmlFor="remember" className="text-[11px] font-bold text-alloy-grey uppercase tracking-widest cursor-pointer select-none">
              Maintain Connection
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 mt-2 bg-deep-space hover:bg-deep-space/95 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group shadow-xl shadow-deep-space/10"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Authorise Entry
                <ArrowRight className="w-5 h-5 text-tech-teal group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="px-8 py-4 bg-cloud-white border-t border-zinc-50 text-center">
        <p className="text-[9px] text-alloy-grey font-black uppercase tracking-[0.2em]">
          Damatech Intelligent Systems &bull; Unified CMS v4.2
        </p>
      </div>
    </motion.div>
  );
};
