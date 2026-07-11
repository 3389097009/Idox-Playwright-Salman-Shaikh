import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import signin from "../signIn/signIn";
const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div
            className="min-h-screen bg-slate-100 flex items-center justify-center px-4"
            data-testid="signup-page"
        >
            <div
                className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
                data-testid="signup-card"
            >
                {/* Logo */}
                <div className="flex items-center flex-shrink-0">
                    <img className="h-10 w-10 mr-2" src="https://www.idoxgroup.com/wp-content/uploads/2020/08/NewLogoDefault.png" alt="Logo" />

                </div>

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1
                        className="text-3xl font-bold text-slate-800"
                        data-testid="signup-heading"
                    >
                        Create Account
                    </h1>

                    <p
                        className="text-slate-500 mt-2"
                        data-testid="signup-subheading"
                    >
                        Create your account to continue.
                    </p>
                </div>

                <form
                    className="space-y-5"
                    data-testid="signup-form"
                    noValidate
                >
                    {/* Full Name */}
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium mb-2 text-slate-700"
                        >
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            autoComplete="name"
                            data-testid="name-input"
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium mb-2 text-slate-700"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            autoComplete="email"
                            data-testid="email-input"
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium mb-2 text-slate-700"
                        >
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password"
                                autoComplete="new-password"
                                data-testid="password-input"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            />

                            <button
                                type="button"
                                aria-label="Toggle password visibility"
                                data-testid="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="block text-sm font-medium mb-2 text-slate-700"
                        >
                            Confirm Password
                        </label>

                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm password"
                                autoComplete="new-password"
                                data-testid="confirm-password-input"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                            />

                            <button
                                type="button"
                                aria-label="Toggle confirm password visibility"
                                data-testid="toggle-confirm-password"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Terms */}
                    <div
                        className="flex items-start gap-3"
                        data-testid="terms-section"
                    >
                        <input
                            id="terms"
                            type="checkbox"
                            data-testid="terms-checkbox"
                            className="mt-1 h-4 w-4 accent-blue-600"
                        />

                        <label
                            htmlFor="terms"
                            className="text-sm text-slate-600"
                        >
                            I agree to the{" "}
                            <a
                                href="#"
                                data-testid="terms-link"
                                className="text-blue-600 hover:underline"
                            >
                                Terms & Conditions
                            </a>{" "}
                            and{" "}
                            <a
                                href="#"
                                data-testid="privacy-link"
                                className="text-blue-600 hover:underline"
                            >
                                Privacy Policy
                            </a>
                            .
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        data-testid="signup-button"
                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg"
                    >
                        Create Account
                    </button>
                </form>

                {/* Divider */}
                <div
                    className="flex items-center my-6"
                    data-testid="divider"
                >
                    <div className="flex-1 border-t"></div>
                    <span className="mx-3 text-sm text-slate-400">OR</span>
                    <div className="flex-1 border-t"></div>
                </div>

                {/* Google Button */}
                <button
                    type="button"
                    data-testid="google-signup-button"
                    className="w-full border text-yellow-500 border-slate-300 rounded-lg py-3 font-medium hover:bg-slate-50 transition"
                >
                    Continue with Google
                </button>

                {/* Footer */}
                <p
                    className="text-center text-sm text-slate-600 mt-8"
                    data-testid="login-redirect-text"
                >
                    Already have an account?{" "}
                    <Link
                        to="/signin"
                        data-testid="login-link"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;