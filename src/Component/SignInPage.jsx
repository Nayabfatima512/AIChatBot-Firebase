import { loginUser,loginWithGoogle } from '@/firebase/auth';
import React, { useState } from 'react'

export const SignInPage = ({ signIn }) => {

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const [Loading,setLoading] = useState(false);

    const handleSignin = async(e)=>{
          console.log("Email:", JSON.stringify(email));

        e.preventDefault();
        setError("");
        setLoading(true);
        try{
            const user = await loginUser(email.trim(), password);
            console.log("login successfully",user);
            
        }catch(error){
            setError(error.message);
            console.log("login error:", error.message);   
             console.log("Error code:", error.code);

        }finally{
            setLoading(false);
        }
    }

    const handleGoogleSignIn = async () => {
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
                            Sign In
                        </h2>
                        {/* Email */}
                        <div className="mb-5">
                            <label className="text-sm text-zinc-300 mb-2 block">
                                Email address
                            </label>

                            <div className="flex items-center gap-3 bg-[#09090b] border border-zinc-700 rounded-lg px-4">
                                {/* <Mail size={18} className="text-zinc-500" /> */}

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
                                {/* <Lock size={18} className="text-zinc-500" /> */}

                                <input
                                     value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                    type="password"
                                    placeholder="Create a password"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 text-sm"
                                />
                            </div>
                        </div>

                        {/* Signup Button */}
                        <button 
                        onClick={handleSignin}
                        className="w-full bg-violet-600 hover:bg-violet-700 transition-colors text-white font-medium py-3 rounded-lg">
                            Sign In
                        </button>

                         <button
                        onClick={handleGoogleSignIn}
                        className="mt-3 w-full flex items-center justify-center gap-3 border border-zinc-700 hover:bg-zinc-800 transition-colors text-white py-3 rounded-lg">
                            <span className="text-sm font-medium ">
                                SignIn with Google
                            </span>
                        </button>

                        <p className="text-center text-sm text-zinc-400 mt-6">
                            Don't have an account?

                            <span
                                onClick={() => signIn(false)}
                                className="text-violet-400 cursor-pointer ml-1"
                            >
                                Sign up
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}
