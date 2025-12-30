import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
        const res = await API.post("/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        navigate("/dashboard");
        } catch (err) {
        alert(err.response?.data?.message || "Login failed");
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded shadow w-80">
            <h2 className="text-xl font-semibold mb-4 text-center">Login</h2>

            <div className="mb-3">
            <label>Email</label>
            <input
                className="w-full p-2 border rounded"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            </div>

            <div className="mb-4">
            <label>Password</label>
            <input
                type="password"
                className="w-full p-2 border rounded"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            </div>

            <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-2 rounded
                transition-all duration-200
                hover:bg-blue-700 hover:shadow-lg
                active:bg-blue-800 active:translate-y-0 active:shadow-md
                focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
            Login
            </button>

            <p className="text-sm text-center mt-3">
            New user?{" "}
            <Link to="/signup" className="text-blue-600">
                Signup
            </Link>
            </p>
        </div>
        </div>
    );
}
