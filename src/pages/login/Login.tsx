// src/pages/login/Login.tsx

/* eslint-disable react-hooks/incompatible-library */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link, useNavigate } from "react-router";
import { useLoginMutation } from "../../redux/features/auth/authApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/features/auth/authSlice";

// 1. Zod Schema 
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must agree to the Terms and Conditions",
    }),
});

// Zod type 
type LoginInputs = z.infer<typeof loginSchema>;

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const [login, { isLoading }] = useLoginMutation();

  // 2. React Hook Form
    const { register, handleSubmit, watch, formState: { errors } } = useForm<LoginInputs>({
    resolver: zodResolver(loginSchema),
    });

    const isChecked = watch("rememberMe");

  // 3. submit form handler
  const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
    setServerError('');
    
    try {
      const response = await login(data).unwrap();
      dispatch(setCredentials({ user: response.user }));
      navigate('/');
    } catch (err) {
      setServerError("Invalid credentials. Please try again.");
    } 
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            Hi, Welcome Back!
          </h1>
          <p className="text-center text-gray-500 mb-8">
            Login to your account to enjoy
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email address
              </label>
              <div className="relative">
                <input
                  {...register("email")}
                  type="email"
                  placeholder="john@example.com"
                  className={`w-full px-4 py-2 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                />
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`w-full px-4 py-2 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                />
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {serverError}
              </div>
            )}

            <div className="flex flex-col">
            <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                <input
                    {...register("rememberMe")}
                    type="checkbox"
                    className={`h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 ${
                    errors.rememberMe ? "border-red-500" : ""
                    }`}
                />
                <span className="ml-2 text-sm text-gray-700">Remember me</span>
                </label>
                <Link to="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Forgot your password?
                </Link>
            </div>
            {errors.rememberMe && (
                <p className="mt-1 text-xs text-red-500">{errors.rememberMe.message}</p>
            )}
            </div>

            <button
            type="submit"
            disabled={!isChecked || isLoading} 
            className={`w-full py-2.5 rounded-lg transition-all ${
                !isChecked || isLoading 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
            } text-white font-semibold`}
            >
            {isLoading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            Not registered yet?{' '}
            <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login;
