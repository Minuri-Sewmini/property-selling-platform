
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    House,
    Mail,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                { email, password }
            );

            const storage = rememberMe ? localStorage : sessionStorage;

            storage.setItem('token', response.data.token);
            storage.setItem(
                'user',
                JSON.stringify(response.data.user)
            );

            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Login failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        'w-full bg-white border border-[#DCE5DA] px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#356B45] focus:ring-2 focus:ring-[#356B45]/10 transition';

    const labelClass =
        'block text-sm font-medium text-gray-700 mb-2';

    return (
        <div className="min-h-screen bg-[#F7F9F6] flex flex-col">

            {/* Header */}
            <header className="w-full bg-[#F5F8F3] border-b border-[#E1E9DF]">
                <div className="w-full px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between">

                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-10 h-10 bg-[#356B45] flex items-center justify-center text-white">
                            <House size={22} />
                        </div>

                        <span className="text-xl font-bold text-[#285638]">
                            Houseobay
                        </span>
                    </Link>

                    <Link
                        to="/"
                        className="text-sm text-gray-600 hover:text-[#356B45]"
                    >
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* Login Content */}
            <main className="flex-1 flex items-center justify-center px-4 py-10">

                <div className="w-full max-w-md bg-white border border-[#E1E9DF] p-7 sm:p-10">

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome Back
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Sign in to your Houseobay account.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="login-email"
                                className={labelClass}
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="login-email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="login-password"
                                className={labelClass}
                            >
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`${inputClass} pl-11 pr-12`}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#356B45]"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center justify-between">

                            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 accent-[#356B45]"
                                />
                                Remember me
                            </label>

                        </div>

                        {/* Error */}
                        {error && (
                            <p
                                role="alert"
                                className="text-sm text-red-600 bg-red-50 border border-red-200 p-3"
                            >
                                {error}
                            </p>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#356B45] text-white py-3 text-sm font-semibold hover:bg-[#285638] transition disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    {/* Register Link */}
                    <div className="border-t border-[#E8EDE6] mt-7 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Don't have an account?{' '}

                            <Link
                                to="/register"
                                className="text-[#356B45] font-semibold hover:underline"
                            >
                                Create an account
                            </Link>
                        </p>
                    </div>

                </div>
            </main>

            {/* Footer */}
            <footer className="text-center py-5 border-t border-[#E1E9DF] bg-[#F5F8F3]">
                <p className="text-xs text-gray-500">
                    © 2026 Houseobay. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Login;
