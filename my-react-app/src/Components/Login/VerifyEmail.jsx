import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import mail from "../../assets/mail-phone.png";

const API_URL = import.meta.env.VITE_API_URL;

const VerifyEmail = () => {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const userId = location.state?.userId;
  const email = location.state?.email;
  const type = location.state?.type;

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${API_URL}/api/verify-email`,
        {
          userId,
          email,
          code,
          type
        }
      );
      

      setMessage(response.data.message);
      if(type === "register") navigate("/login");
      if(type === "forgot") navigate("/change-password", { state: {email}  });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Алдаа гарлаа"
      );
    }
  };

  const handleResendCode = async () => {
    try{
      await axios.put(`${API_URL}/api/resend-code`, {
        userId,
        email,
        type
      });
    }
    catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Алдаа гарлаа"
      );
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center pt-30">
      <form
        onSubmit={handleVerify}
        className="h-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 px-10 shadow-2xl "
      >
        <div className='h-40 w-40 p-4 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-5'>
          <img
            src={mail}alt="mail" className="mx-auto h-full w-full"
          />
        </div>
        <h2 className="mb-2 text-2xl font-bold">
          Email баталгаажуулалт
        </h2>

        <p className="mb-5 text-sm text-gray-500">
          Таны <span className="font-semibold text-blue-500">{email}</span> хаяг руу 6 оронтой код илгээсэн.
        </p>

        <input
          type="text"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="6 оронтой код"
          className="mb-4 w-full rounded-xl border border-gray-300 px-4 py-3"
        />

        <button
          type="submit"
          className="w-full rounded-2xl bg-blue-500 py-3 font-semibold text-white hover:bg-blue-600 active:scale-95 duration-200"
        >
          Баталгаажуулах
        </button>

        <button
        type="button"
        onClick={handleResendCode}
        className="mt-5 w-full border-2 border-green-500 rounded-2xl py-3  font-semibold text-green-600 hover:bg-green-500 hover:text-white active:scale-95 duration-200"
      >
          Дахин код илгээх
        </button>

        {message && (
          <p className="mt-4 text-center text-gray-500 text-sm">
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default VerifyEmail;