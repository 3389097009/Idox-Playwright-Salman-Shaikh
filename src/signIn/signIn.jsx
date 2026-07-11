import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const SignIn = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div
            className="min-h-screen bg-slate-100 flex items-center justify-center px-4"
            data-testid="signin-page"
        >
            <div
                className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
                data-testid="signin-card"
            >
                    //logo
                <div className="flex items-center flex-shrink-0">
                    <img className="h-10 w-10 mr-2" src="https://www.idoxgroup.com/wp-content/uploads/2020/08/NewLogoDefault.png" alt="Logo" />

                </div>

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1
                        className="text-3xl font-bold text-slate-800"
                        data-testid="signin-heading"
                    >
                        Sign In
                    </h1>

                    <p
                        className="text-slate-500 mt-2"
                        data-testid="signin-subheading"
                    >
                        Sign in to your account to continue.
                    </p>
                </div>

                <form
                    className="space-y-5"
                    data-testid="signin-form"
                    noValidate
                >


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




                    {/* Submit */}
                    <button
                        type="submit"
                        data-testid="signin-button"
                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg"
                    >
                        Sign In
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
                    data-testid="google-signin-button"
                    className="w-full border text-yellow-500 border-slate-300 rounded-lg py-3 font-medium hover:bg-slate-50 transition"
                >
                    Continue with Google
                </button>

                {/* Footer */}
                <p
                    className="text-center text-sm text-slate-600 mt-8"
                    data-testid="login-redirect-text"
                >
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        data-testid="signup-link"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignIn;