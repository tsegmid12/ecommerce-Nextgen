import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import pass from "../../assets/change-password.png"
import eye from "../../assets/eye.png";
import eyeCrossed from "../../assets/eye-crossed.png";

const ChangePassword = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const [password, setPassword] = useState("");
    const [checkPassword, setCheckPassword] = useState("");
    const API_URL = import.meta.env.VITE_API_URL;
    const [showPassword, setShowPassword] = useState(false);
    const [checkShowPassword, setCheckShowPassword] = useState(false);   
    const [message, setMessage] = useState("");   

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if(password !== checkPassword) {
                setMessage("Нууц үг таарахгүй байна");
                return;
            }

            await axios.put(`${API_URL}/api/reset-password`, {
                email,
                newPassword: password
            });

            alert("Нууц үг амжилттай солигдлоо");
             navigate("/login");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Алдаа гарлаа. Дахин оролдоно уу."
            );
        }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f7f7] px-4 py-40 lg:py-30 md:py-50 sm:py-46">
      <form onSubmit={(e) => handleSubmit(e)} className='w-full max-w-md bg-white rounded-3xl shadow-xl p-8 sm:p-10 flex flex-col gap-5'>
        <div className='text-center'>
            <div className='h-40 w-40 p-4 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-5'>
                <img src={pass} alt="avatar" className='w-full h-full' />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Нууц үг солих</h1>
        </div>
        <div className='flex flex-col gap-2'>
            <label className="text-sm font-medium text-gray-700">Нууц үг</label>
            <div className='relative'>
                <input type={showPassword? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Нууц үг" className='border border-gray-300 w-full rounded-xl px-5 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'></input>
                <button type="button"
                    onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <img src={eyeCrossed} alt="eye" className='absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5' /> 
                    : <img src={eye} alt="eye" className='absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5' />}
                </button>
            </div>
        </div>
        <div className='flex flex-col gap-2'>
            <label className="text-sm font-medium text-gray-700">Нууц үг давтах</label>
            <div className='relative'>
                <input type={checkShowPassword ? "text" : "password"} value={checkPassword} onChange={(e) => setCheckPassword(e.target.value)} placeholder="Нууц үг давтах" className='border border-gray-300 w-full rounded-xl px-5 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'></input>
                <button
                    type="button"
                    onClick={() => setCheckShowPassword(!checkShowPassword)}>
                        {
                            checkShowPassword ? <img src={eyeCrossed} alt="eye" className='absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5' /> 
                            : <img src={eye} alt="eye" className='absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5' />
                        }
                </button>
            </div>
        </div>
        <p>
            {message && (
                <span className="text-sm text-red-500">
                    {message}
                </span>
            )}
        </p>
        
        <button type="submit" className="w-full rounded-2xl bg-blue-500 py-3 mt-5 font-semibold text-white hover:bg-blue-600 active:scale-95 duration-200">Нууц үг солих</button>
      </form>
    </div>
  )
}

export default ChangePassword
