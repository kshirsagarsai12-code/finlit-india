import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  CheckCircle,
  Eye,
  EyeOff,
  Globe,
  IndianRupee,
  Loader2,
  Lock,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";

/* ── Animated count-up number ──────────────────────────────────────── */
function CountUp({
  target,
  suffix = "",
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const steps = 60;
    const inc = target / steps;
    let current = 0;
    ref.current = setInterval(() => {
      current += inc;
      if (current >= target) {
        setCount(target);
        if (ref.current) clearInterval(ref.current);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => {
      if (ref.current) clearInterval(ref.current);
    };
  }, [target, duration]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ── Trust badge ────────────────────────────────────────────────────── */
function TrustBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1.5 bg-muted/70 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground border border-border">
      {icon}
      <span>{label}</span>
    </div>
  );
}

/* ── Main Component ─────────────────────────────────────────────────── */
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const { login } = useAuth();
  const navigate = useNavigate();

  /* Pre-fill remembered email on mount */
  useEffect(() => {
    const saved = localStorage.getItem("finlit-remember-email");
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!email) errs.email = "Email is required";
    if (!password) errs.password = "Password is required";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);

    if (ok) {
      if (rememberMe) {
        localStorage.setItem("finlit-remember-email", email);
      } else {
        localStorage.removeItem("finlit-remember-email");
      }
      toast.success("Welcome back! 🎉");
      navigate({ to: "/dashboard" });
    } else {
      toast.error("Invalid email or password. Please try again.");
    }
  };

  const handleForgotPassword = () => {
    toast.info(
      "Password reset — contact admin at kshiirsagar@gmail.com or call +91 96579 26280",
      { duration: 6000 },
    );
  };

  const benefits = [
    "Track your learning progress across all 15 modules",
    "Earn Beginner, Intermediate & Advanced certificates",
    "Save quiz scores and review history anytime",
    "Bookmark your favourite financial tips",
    "Access live Travel Finance & currency tools",
    "Multi-language support (EN / हिं / मरा)",
    "Personalised dashboard with progress insights",
    "Free forever — no subscription, no hidden fees",
  ];

  const stats = [
    { label: "Learners", value: 10000, suffix: "+", icon: Users },
    { label: "Modules", value: 15, suffix: "", icon: BookOpen },
    { label: "Tools", value: 30, suffix: "+", icon: TrendingUp },
    { label: "Languages", value: 3, suffix: "", icon: Globe },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ── Mobile top bar (hidden on lg+) ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-800 px-6 py-5 flex items-center gap-3"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/20">
          <IndianRupee className="h-5 w-5 text-orange-300" />
        </div>
        <div>
          <h1 className="text-white font-display font-bold text-lg leading-tight">
            cashindia.com
          </h1>
          <p className="text-blue-200 text-xs">
            Master Your Money. Secure Your Future.
          </p>
        </div>
      </motion.div>

      {/* ── Left branding panel (desktop only) ─────────────────────── */}
      <motion.aside
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden lg:flex lg:w-[52%] xl:w-[55%] flex-col justify-between relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.12 265) 0%, oklch(0.18 0.1 280) 40%, oklch(0.15 0.08 300) 100%)",
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 55) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.2 265) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.8 0.15 55) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 flex flex-col h-full p-10 xl:p-14">
          {/* Logo + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                <IndianRupee className="h-7 w-7 text-orange-300" />
              </div>
              <div>
                <h1 className="text-white font-display font-bold text-3xl leading-none">
                  cashindia.com
                </h1>
                <p className="text-blue-300 text-sm mt-1 font-medium">
                  Financial Literacy Platform
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-white font-display font-bold text-4xl xl:text-5xl leading-tight">
                Master Your Money.
              </h2>
              <h2
                className="font-display font-bold text-4xl xl:text-5xl leading-tight"
                style={{ color: "oklch(0.8 0.18 55)" }}
              >
                Secure Your Future.
              </h2>
            </div>

            <p className="mt-4 text-blue-200 text-base leading-relaxed max-w-sm">
              India&apos;s most comprehensive financial literacy platform —
              built by students, for every Indian citizen.
            </p>
          </motion.div>

          {/* Animated stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-4 gap-3 mb-10"
          >
            {stats.map(({ label, value, suffix, icon: Icon }) => (
              <div
                key={label}
                className="bg-white/8 border border-white/12 rounded-xl p-3 text-center backdrop-blur-sm"
              >
                <Icon className="h-5 w-5 text-orange-300 mx-auto mb-1" />
                <div className="text-white font-bold text-xl font-display">
                  <CountUp target={value} suffix={suffix} />
                </div>
                <div className="text-blue-300 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>

          {/* Feature benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex-1"
          >
            <h3 className="text-white/70 uppercase tracking-widest text-xs font-semibold mb-4">
              What you get with a free account
            </h3>
            <ul className="space-y-3">
              {benefits.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle
                    className="h-4.5 w-4.5 text-emerald-400 flex-shrink-0 mt-0.5"
                    style={{ height: "18px", width: "18px" }}
                  />
                  <span className="text-blue-100 text-sm leading-relaxed">
                    {b}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Official affiliations strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-8 border-t border-white/10 pt-6"
          >
            <p className="text-white/40 text-xs uppercase tracking-widest mb-3">
              Trusted resources from
            </p>
            <div className="flex flex-wrap gap-2">
              {["RBI", "SEBI", "NPCI", "PMJDY", "Income Tax", "UIDAI"].map(
                (org) => (
                  <span
                    key={org}
                    className="px-3 py-1 rounded-full text-xs font-medium border border-white/15 text-white/60"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    {org}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          {/* Testimonial card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-6 rounded-2xl p-5 border border-white/15 backdrop-blur-sm"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="h-4 w-4 fill-current"
                  style={{ color: "oklch(0.8 0.18 55)" }}
                />
              ))}
            </div>
            <p className="text-blue-100 text-sm leading-relaxed italic">
              &ldquo;This platform helped me understand SIP and mutual funds in
              just 2 hours! The modules are perfectly structured for beginners
              like me. I earned my Intermediate certificate within a
              week.&rdquo;
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ background: "oklch(0.47 0.18 265)" }}
              >
                P
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Priya M.</p>
                <p className="text-blue-300 text-xs">Pune, Maharashtra</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* VCACS credit at very bottom */}
        <div className="relative z-10 px-10 xl:px-14 pb-6">
          <p className="text-white/30 text-xs">
            Developed by{" "}
            <span className="text-white/50 font-semibold">VCACS Students</span>
            {" — "}
            Vishwakarma College of Arts, Commerce &amp; Science, Pune
          </p>
        </div>
      </motion.aside>

      {/* ── Right form panel ────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col justify-center bg-background px-6 py-10 sm:px-10 lg:px-14 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
          className="w-full max-w-md mx-auto"
        >
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-primary text-xs font-semibold tracking-wide">
                Free Financial Education
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl text-foreground leading-tight">
              Welcome Back 👋
            </h1>
            <p className="text-muted-foreground mt-2 text-base">
              Sign in to your{" "}
              <span className="text-primary font-semibold">cashindia.com</span>{" "}
              account and continue your learning journey.
            </p>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-2 mb-7"
          >
            <TrustBadge
              icon={<Shield className="h-3.5 w-3.5 text-emerald-500" />}
              label="256-bit Secure"
            />
            <TrustBadge
              icon={<CheckCircle className="h-3.5 w-3.5 text-blue-500" />}
              label="Free Forever"
            />
            <TrustBadge
              icon={<Lock className="h-3.5 w-3.5 text-orange-500" />}
              label="No Ads"
            />
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-2xl p-7 shadow-card"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  data-ocid="login.email_input"
                  placeholder="you@example.com"
                  value={email}
                  autoComplete="email"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  className={
                    errors.email
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      key="email-err"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      data-ocid="login.email_error"
                      className="text-xs text-destructive"
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    data-ocid="login.forgot_password_button"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPw ? "text" : "password"}
                    data-ocid="login.password_input"
                    placeholder="••••••••"
                    value={password}
                    autoComplete="current-password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors((p) => ({ ...p, password: undefined }));
                    }}
                    className={`pr-10 ${errors.password ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    data-ocid="login.password_toggle"
                  >
                    {showPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <AnimatePresence>
                  {errors.password && (
                    <motion.p
                      key="pw-err"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      data-ocid="login.password_error"
                      className="text-xs text-destructive"
                    >
                      {errors.password}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(v) => setRememberMe(!!v)}
                  data-ocid="login.remember_checkbox"
                />
                <Label
                  htmlFor="remember"
                  className="text-sm text-muted-foreground cursor-pointer select-none"
                >
                  Remember me on this device
                </Label>
              </div>

              {/* Submit */}
              <Button
                data-ocid="login.submit_button"
                type="submit"
                disabled={loading}
                className="w-full h-11 text-base font-semibold"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In to My Account"
                )}
              </Button>
            </form>

            {/* Loading state indicator */}
            <AnimatePresence>
              {loading && (
                <motion.div
                  key="loading-bar"
                  data-ocid="login.loading_state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-center text-xs text-muted-foreground"
                >
                  Verifying your credentials...
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-3 my-6"
          >
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
              New here?
            </span>
            <Separator className="flex-1" />
          </motion.div>

          {/* Register CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="bg-gradient-to-r from-primary/5 to-indigo-500/5 border border-primary/15 rounded-2xl p-5 text-center"
          >
            <h3 className="font-display font-bold text-foreground text-lg mb-1">
              Start Learning for Free 🚀
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Join 10,000+ Indians mastering personal finance. No credit card.
              No subscription. Just knowledge.
            </p>
            <Button
              variant="outline"
              asChild
              className="w-full h-11 font-semibold border-primary/30 hover:bg-primary/5"
              data-ocid="login.register_button"
            >
              <Link to="/signup">Create Free Account →</Link>
            </Button>
          </motion.div>

          {/* What you'll unlock section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="mt-6 grid grid-cols-2 gap-3"
          >
            {[
              {
                icon: BookOpen,
                label: "15 Learning Modules",
                sub: "Beginner to Advanced",
              },
              {
                icon: Award,
                label: "3 Certificates",
                sub: "Printable & shareable",
              },
              {
                icon: TrendingUp,
                label: "30+ Tools",
                sub: "Budget, Quiz, Travel",
              },
              { icon: Globe, label: "3 Languages", sub: "EN / हिं / मरा" },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-start gap-3 bg-muted/50 rounded-xl p-3.5 border border-border"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg flex-shrink-0">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Security note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mt-6 flex items-start gap-2.5 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/30 rounded-xl p-4"
          >
            <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed">
              <strong>Your data is safe.</strong> All information is stored
              locally on your device using 256-bit encryption. We never share
              your personal data with third parties.
            </p>
          </motion.div>

          {/* Admin link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-center text-xs text-muted-foreground mt-6"
          >
            Admin access?{" "}
            <Link
              to="/admin"
              className="text-primary hover:underline font-medium"
              data-ocid="login.admin_link"
            >
              → Admin Panel
            </Link>
          </motion.p>
        </motion.div>
      </main>
    </div>
  );
}
