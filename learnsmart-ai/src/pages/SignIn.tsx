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

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { errors, validateSignIn, clearFieldError } = useFormValidation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateSignIn({ email, password })) {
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
      {/* Left Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="w-full max-w-md">
          <Logo />

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl lg:text-[2.75rem] font-bold text-gray-900 dark:text-white leading-tight mb-3"
          >
            Learning that adapts to you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400 text-lg mb-10"
          >
            AI-powered personalized education
          </motion.p>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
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
              placeholder="Enter your password"
              error={errors.password}
              rightElement={
                <Link
                  to="/forgot-password"
                  className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              }
            />

            {/* Sign In Button */}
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
                  <span>Signing in...</span>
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
                  <span>Success!</span>
                </>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </motion.form>

          {/* Sign Up Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center mt-8 text-gray-500 dark:text-gray-400"
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors"
            >
              Sign up for free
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
