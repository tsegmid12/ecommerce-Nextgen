import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import avatar from "../../assets/avatar.png";

const ForgotPassword = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedEmail = email.trim();

        // Email хоосон эсэх
        if (!trimmedEmail) {
            setMessage("И-мэйл хаягаа оруулна уу");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            // Backend рүү verification code хүсэх
            const response = await axios.put(
                `${API_URL}/api/forgot-password`,
                {
                    email: trimmedEmail
                }
            );

            console.log("Forgot password response:", response.data);

            navigate("/verify-email", {
                state: {
                    email: trimmedEmail,
                    type: "forgot"
                }
            });

        } catch (error) {
            console.error(
                "Forgot password error:",
                error.response?.data || error.message
            );

            setMessage(
                error.response?.data?.message ||
                "Алдаа гарлаа. Дахин оролдоно уу."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f7f7f7] px-4 py-40 lg:py-30 md:py-50 sm:py-46">

            <form
                onSubmit={handleSubmit}
                className="w-md max-w-full bg-white rounded-3xl shadow-xl p-8 sm:p-10 flex flex-col gap-5"
            >

                {/* Avatar + Title */}
                <div className="text-center">

                    <div className="h-40 w-40 p-4 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-5">
                        <img
                            src={avatar}
                            alt="avatar"
                            className="w-full h-full"
                        />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Нууц үг сэргээх
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Бүртгэлтэй и-мэйл хаягаа оруулна уу
                    </p>

                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">

                    <label className="text-sm font-medium text-gray-700">
                        И-мэйл
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setMessage("");
                        }}
                        placeholder="И-мэйл хаяг"
                        className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />

                </div>

                {/* Error message */}
                {message && (
                    <p className="text-red-500 text-sm text-center">
                        {message}
                    </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full rounded-2xl py-3 mt-2 font-semibold text-white duration-200 ${
                        loading
                            ? "bg-blue-300 cursor-not-allowed"
                            : "bg-blue-500 hover:bg-blue-600 active:scale-95"
                    }`}
                >
                    {loading ? "Илгээж байна..." : "Нууц үг солих"}
                </button>

            </form>

        </div>
    );
};

export default ForgotPassword;
