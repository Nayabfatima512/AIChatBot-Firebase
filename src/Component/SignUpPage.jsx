import React ,{useState}from 'react'
import { Mail, Lock } from "lucide-react";
import { signupUser ,loginWithGoogle} from '@/firebase/auth';


export const SignUpPage = ({signIn}) => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async(e)=>{
    e.preventDefault();

    setError("");
    if(password !== confirmPassword ){
        setError("Password do not match");
        return;
    }
    if(password.length < 8){
        setError("Password must be at least 8 character");
        return;
    }
    setLoading(true);
    try{
        const user = await signupUser(email,password);
        console.log("signup successfully :", user);
        
    }catch(error){
        setError(error.message);
        console.log("sign up error", error.message);
        
    }
    finally{
        setLoading(false);
    }
  }

const handleGoogleSignup = async () => {
  try {
    const user = await loginWithGoogle();
    console.log("Google authentication successful:", user);
  } catch (error) {
    console.log(error.message);
  }
};


    return (
        <>
            <div className='w-[50%]'>

                <div className="w-full max-w-md">
                   

                    {/* Signup Card */}
                    <div className="bg-[#18181b] border border-zinc-800 rounded-2xl p-4 shadow-2xl">

                        <h2 className="text-2xl font-semibold text-white text-center">
                            Create an account
                        </h2>

                        <p className="text-zinc-400 text-sm text-center mt-2 mb-8">
                            Start your conversation with AI today.
                        </p>
                          <div className="mb-5">
                            <label className="text-sm text-zinc-300 mb-2 block">
                                User Name
                            </label>

                            <div className="flex items-center gap-3 bg-[#09090b] border border-zinc-700 rounded-lg px-4">
                                <Mail size={18} className="text-zinc-500" />

                                <input
                                    value={name}
                                    onChange={(e)=>setName(e.target.value)}
                                    type="text"
                                    placeholder="Enter your UserName"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 text-sm"
                                />
                            </div>
                        </div>
                        {/* Email */}
                        <div className="mb-5">
                            <label className="text-sm text-zinc-300 mb-2 block">
                                Email address
                            </label>

                            <div className="flex items-center gap-3 bg-[#09090b] border border-zinc-700 rounded-lg px-4">
                                <Mail size={18} className="text-zinc-500" />

                                <input
                                    value={email}
                                    onChange={(e)=>setEmail(e.target.value)}
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 text-sm"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label className="text-sm text-zinc-300 mb-2 block">
                                Password
                            </label>

                            <div className="flex items-center gap-3 bg-[#09090b] border border-zinc-700 rounded-lg px-4">
                                <Lock size={18} className="text-zinc-500" />

                                <input
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                    type="password"
                                    placeholder="Create a password"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 text-sm"
                                />
                            </div>
                        </div>
                         <div className="mb-6">
                            <label className="text-sm text-zinc-300 mb-2 block">
                                Confirm Password 
                            </label>

                            <div className="flex items-center gap-3 bg-[#09090b] border border-zinc-700 rounded-lg px-4">
                                <Lock size={18} className="text-zinc-500" />

                                <input
                                    value={confirmPassword}
                                    onChange={(e)=>setConfirmPassword(e.target.value)}
                                    type="password"
                                    placeholder="Create password"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 text-sm"
                                />
                            </div>
                        </div>

                        {/* Signup Button */}
                        <button
                        onClick={handleSignup}
                        disabled= {loading}
                        className="w-full bg-violet-600 hover:bg-violet-700 transition-colors text-white font-medium py-3 rounded-lg">
                            Create Account
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3 my-6">
                            <div className="h-px bg-zinc-700 flex-1"></div>
                            <span className="text-xs text-zinc-500">OR CONTINUE WITH</span>
                            <div className="h-px bg-zinc-700 flex-1"></div>
                        </div>

                        {/* Google Signup */}
                        <button
                        onClick={handleGoogleSignup}
                        className="w-full flex items-center justify-center gap-3 border border-zinc-700 hover:bg-zinc-800 transition-colors text-white py-3 rounded-lg">
                            <span className="text-sm font-medium">
                                Sign up with Google
                            </span>
                        </button>

                        {/* Login Link */}
                        <p className="text-center text-sm text-zinc-400 mt-7">
                            Already have an account?
                            <button onClick={()=>signIn(true)} className="text-violet-400 hover:text-violet-300 cursor-pointer ml-1">
                                Sign In
                            </button>
                        </p>

                    </div>
                </div>
            </div>
        </>
    )
}
