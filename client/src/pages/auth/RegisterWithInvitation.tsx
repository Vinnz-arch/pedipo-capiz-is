import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { 
  ShieldAlert, 
  Lock, 
  Mail, 
  User as UserIcon, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft,
  Loader2,
  Sparkles
} from "lucide-react";
import Logo from "@/assets/logo.jpg";
import { PATHS } from "@/routes/paths";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { notify } from "@/util/notify";
import { InvitationService, type VerifyTokenResponse } from "@/services/InvitationService";

export const RegisterWithInvitation: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();

  // Verification States
  const [isVerifying, setIsVerifying] = useState(true);
  const [verificationData, setVerificationData] = useState<VerifyTokenResponse | null>(null);
  const [verificationError, setVerificationError] = useState<string | null>(null);

  // Form States
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Verify token on load
  useEffect(() => {
    let isMounted = true;

    const verifyToken = async () => {
      if (!token) {
        setIsVerifying(false);
        setVerificationError("No registration token provided. Registration requires a valid invitation link from PEDIPO.");
        return;
      }

      setIsVerifying(true);
      setVerificationError(null);

      try {
        const response = await InvitationService.verify(token);
        if (isMounted) {
          setVerificationData(response);
          if (response.email) {
            setEmail(response.email);
          }
        }
      } catch (err: any) {
        if (isMounted) {
          const errMsg = err?.response?.data?.message || "This registration link is invalid, expired, or has already been used.";
          setVerificationError(errMsg);
        }
      } finally {
        if (isMounted) {
          setIsVerifying(false);
        }
      }
    };

    verifyToken();

    return () => {
      isMounted = false;
    };
  }, [token]);

  // Handle Fullname Input (Letters & Spaces Only)
  const handleFullnameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setFullname(cleaned);
  };

  // Password Strength Evaluation Helper
  const evaluatePasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "", color: "", bg: "", barPercent: 0, hasLength: false, hasUpper: false, hasLower: false, hasNumber: false, hasSpecial: false };

    const hasLength = pass.length >= 8;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[^A-Za-z0-9]/.test(pass);

    let score = 0;
    if (hasLength) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecial) score += 1;

    if (score <= 1) {
      return { score, label: "Weak", color: "text-red-500", bg: "bg-red-500", barPercent: 25, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    } else if (score === 2 || score === 3) {
      return { score, label: "Medium", color: "text-amber-500", bg: "bg-amber-500", barPercent: 65, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    } else {
      return { score, label: "Strong", color: "text-emerald-500", bg: "bg-emerald-500", barPercent: 100, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    }
  };

  const strength = evaluatePasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      notify.error("Error", "Missing registration token.");
      return;
    }

    if (!fullname.trim() || !username.trim() || !email.trim() || !password) {
      notify.warning("Required Fields", "Please fill in all registration fields.");
      return;
    }

    if (password !== passwordConfirmation) {
      notify.error("Password Mismatch", "The passwords you entered do not match.");
      return;
    }

    if (strength.score < 2) {
      notify.warning("Weak Password", "Please meet at least 3 password security criteria.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await InvitationService.register({
        token,
        fullname: fullname.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        password_confirmation: passwordConfirmation,
      });

      notify.success("Welcome to PEDIPO Capiz!", `Your account (${result.user.username}) has been created successfully.`);

      // Redirect depending on assigned role
      if (result.user.role === "staff") {
        navigate(PATHS.APP.DASHBOARD);
      } else {
        navigate(PATHS.PORTAL.DASHBOARD);
      }
    } catch (err) {
      // Error is automatically surfaced by ApiHandler
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-white flex items-center justify-center p-4 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      <div className="max-w-lg w-full py-8">
        {/* Branding & Logo Header */}
        <div className="text-center mb-6 space-y-2">
          <div className="flex justify-center mb-3">
            <div className="p-2.5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
              <img src={Logo} alt="PEDIPO Capiz Logo" className="h-14 w-14 object-contain rounded-xl" />
            </div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#E2B714] block">
            Province of Capiz • Official Economic Information System
          </span>
          <h1 className="text-2xl font-black text-white tracking-tight">PEDIPO Portal Account Registration</h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Authorized registration channel for verified investment partners, MSMEs, and PEDIPO staff.
          </p>
        </div>

        {/* 1. Loading State */}
        {isVerifying && (
          <Card className="border-slate-800 bg-slate-900/90 text-white backdrop-blur-xl shadow-2xl p-8 text-center space-y-4">
            <div className="flex justify-center">
              <Loader2 className="w-10 h-10 text-[#E2B714] animate-spin" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Verifying Registration Link...</h3>
              <p className="text-xs text-slate-400">Validating your security token against the PEDIPO system.</p>
            </div>
          </Card>
        )}

        {/* 2. Error / Invalid / Expired State */}
        {!isVerifying && verificationError && (
          <Card className="border-red-900/40 bg-slate-900/90 text-white backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="h-1.5 w-full bg-red-500" />
            <CardHeader className="text-center pb-2">
              <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto mb-3">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <CardTitle className="text-lg font-black text-white">Registration Link Invalid or Expired</CardTitle>
              <CardDescription className="text-xs text-slate-400 pt-2 leading-relaxed">
                {verificationError}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="font-bold text-amber-400 block text-[11px] uppercase tracking-wider">
                  Why am I seeing this?
                </span>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  To protect provincial records and avoid unauthorized registrations, accounts can only be created via a valid, single-use invitation link issued by PEDIPO administrators.
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => navigate(PATHS.HOME)}
                className="w-full text-xs font-bold border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-white cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Home
              </Button>
              <Button
                onClick={() => navigate(PATHS.USER_LOGIN)}
                className="w-full text-xs font-bold bg-[#002B66] hover:bg-[#003882] text-white cursor-pointer"
              >
                Sign In to Existing Account
              </Button>
            </CardFooter>
          </Card>
        )}

        {/* 3. Valid Registration Form */}
        {!isVerifying && !verificationError && (
          <Card className="border-slate-800 bg-slate-900/95 text-white backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="h-1.5 w-full bg-[#E2B714]" />
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" /> INVITATION VERIFIED
                </span>
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                  Role: <span className="text-[#E2B714] uppercase">{verificationData?.role === "staff" ? "PEDIPO Staff" : "Portal User"}</span>
                </span>
              </div>
              <CardTitle className="text-xl font-black text-white pt-2">Set Up Your Credentials</CardTitle>
              <CardDescription className="text-xs text-slate-400">
                Please complete your personal details and set a secure password for your account.
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="fullname" className="text-xs font-bold text-slate-300">
                    Full Name <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="fullname"
                      type="text"
                      placeholder="e.g. Juan Dela Cruz"
                      value={fullname}
                      onChange={handleFullnameChange}
                      required
                      className="pl-9 bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-[#E2B714] text-xs h-10"
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 block">Letters and spaces only.</span>
                </div>

                {/* Username */}
                <div className="space-y-1.5">
                  <Label htmlFor="username" className="text-xs font-bold text-slate-300">
                    Username <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">@</span>
                    <Input
                      id="username"
                      type="text"
                      placeholder="e.g. juandelacruz"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ""))}
                      required
                      className="pl-9 bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-[#E2B714] text-xs h-10"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email" className="text-xs font-bold text-slate-300">
                      Email Address <span className="text-red-400">*</span>
                    </Label>
                    {verificationData?.email && (
                      <span className="text-[10px] text-emerald-400 font-bold">Pre-assigned by Inviter</span>
                    )}
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={Boolean(verificationData?.email)}
                      required
                      className="pl-9 bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-[#E2B714] text-xs h-10 disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-xs font-bold text-slate-300">
                    Password <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-9 pr-10 bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-[#E2B714] text-xs h-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {password && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-400 font-medium">Strength:</span>
                        <span className={`font-bold ${strength.color}`}>{strength.label}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${strength.bg}`}
                          style={{ width: `${strength.barPercent}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[10px] pt-1 text-slate-400">
                        <span className={strength.hasLength ? "text-emerald-400 flex items-center gap-1" : "flex items-center gap-1"}>
                          {strength.hasLength ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3 text-slate-600" />} At least 8 characters
                        </span>
                        <span className={strength.hasUpper && strength.hasLower ? "text-emerald-400 flex items-center gap-1" : "flex items-center gap-1"}>
                          {strength.hasUpper && strength.hasLower ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3 text-slate-600" />} Upper & lower case
                        </span>
                        <span className={strength.hasNumber ? "text-emerald-400 flex items-center gap-1" : "flex items-center gap-1"}>
                          {strength.hasNumber ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3 text-slate-600" />} Number (0-9)
                        </span>
                        <span className={strength.hasSpecial ? "text-emerald-400 flex items-center gap-1" : "flex items-center gap-1"}>
                          {strength.hasSpecial ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3 text-slate-600" />} Special symbol
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="passwordConfirmation" className="text-xs font-bold text-slate-300">
                    Confirm Password <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                      id="passwordConfirmation"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      value={passwordConfirmation}
                      onChange={(e) => setPasswordConfirmation(e.target.value)}
                      required
                      className="pl-9 pr-10 bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600 focus:border-[#E2B714] text-xs h-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {passwordConfirmation && password !== passwordConfirmation && (
                    <span className="text-[10px] text-red-400 block">Passwords do not match.</span>
                  )}
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-xs font-black tracking-wider uppercase h-11 bg-[#E2B714] hover:bg-[#c9a310] text-slate-950 transition-all shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Complete Registration
                    </>
                  )}
                </Button>

                <p className="text-[11px] text-slate-500 text-center">
                  By completing registration, you agree to the PEDIPO Capiz Information System Terms and Data Privacy Policy.
                </p>
              </CardFooter>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
};

export default RegisterWithInvitation;
