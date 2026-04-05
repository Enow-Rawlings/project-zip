import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Logo } from "../components/Logo";
import { FormInput } from "../components/FormInput";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { GlassmorphismCard } from "../components/GlassmorphismCard";
import { DecorativeShapes } from "../components/DecorativeShapes";
import { useFormValidation } from "../hooks/useFormValidation";

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { errors, validateSignUp, clearFieldError } = useFormValidation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateSignUp({ name, email, password, confirmPassword })) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsLoading(false);
    setSubmitSuccess(true);

    // Reset success state after animation
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="w-full max-w-md">
          <Logo />

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl lg:text-[2.75rem] font-bold text-gray-900 dark:text-white leading-tight mb-3"
          >
            Start your journey
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400 text-lg mb-8"
          >
            Create your free account today
          </motion.p>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Name Field */}
            <FormInput
              id="name"
              label="Full Name"
              type="text"
              value={name}
              onChange={(value) => {
                setName(value);
                clearFieldError("name");
              }}
              placeholder="Enter your full name"
              error={errors.name}
              icon="user"
            />

            {/* Email Field */}
            <FormInput
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(value) => {
                setEmail(value);
                clearFieldError("email");
              }}
              placeholder="Enter your email"
              error={errors.email}
              icon="email"
            />

            {/* Password Field */}
            <FormInput
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(value) => {
                setPassword(value);
                clearFieldError("password");
              }}
              placeholder="Create a password"
              error={errors.password}
            />

            {/* Confirm Password Field */}
            <FormInput
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(value) => {
                setConfirmPassword(value);
                clearFieldError("confirmPassword");
              }}
              placeholder="Confirm your password"
              error={errors.confirmPassword}
            />

            {/* Password Requirements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xs text-gray-500 dark:text-gray-400 space-y-1"
            >
              <p className="font-medium mb-2">Password must contain:</p>
              <div className="grid grid-cols-2 gap-2">
                <PasswordRequirement met={password.length >= 8} text="8+ characters" />
                <PasswordRequirement met={/[A-Z]/.test(password)} text="Uppercase letter" />
                <PasswordRequirement met={/[a-z]/.test(password)} text="Lowercase letter" />
                <PasswordRequirement met={/[0-9]/.test(password)} text="Number" />
              </div>
            </motion.div>

            {/* Sign Up Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-2 font-semibold py-4 px-6 rounded-xl transition-all duration-200 ${
                submitSuccess
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              } text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-70 disabled:cursor-not-allowed`}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Creating account...</span>
                </>
              ) : submitSuccess ? (
                <>
                  <motion.svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                  <span>Account Created!</span>
                </>
              ) : (
                "Create Account"
              )}
            </motion.button>

            {/* Terms and Privacy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-center text-gray-500 dark:text-gray-400"
            >
              By creating an account, you agree to our{" "}
              <button type="button" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Terms of Service
              </button>{" "}
              and{" "}
              <button type="button" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Privacy Policy
              </button>
            </motion.p>
          </motion.form>

          {/* Sign In Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-6 text-gray-500 dark:text-gray-400"
          >
            Already have an account?{" "}
            <Link
              to="/"
              className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors"
            >
              Sign in
            </Link>
          </motion.p>
        </div>
      </div>

      {/* Right Panel - Gradient Background with Glassmorphism */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <AnimatedBackground />
        <GlassmorphismCard />
        <DecorativeShapes />
      </div>
    </div>
  );
}

function PasswordRequirement({ met, text }: { met: boolean; text: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <motion.div
        initial={false}
        animate={{
          scale: met ? [1, 1.2, 1] : 1,
          backgroundColor: met ? "#22c55e" : "#d1d5db",
        }}
        transition={{ duration: 0.2 }}
        className="w-3 h-3 rounded-full flex items-center justify-center"
      >
        {met && (
          <motion.svg
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-2 h-2 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </motion.svg>
        )}
      </motion.div>
      <span className={met ? "text-green-600 dark:text-green-400" : ""}>{text}</span>
    </div>
  );
}
