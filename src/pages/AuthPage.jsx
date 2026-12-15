import React, { useState } from 'react'
import chatbot from '../assets/chatbot.png'
import { SignInPage } from '@/Component/SignInPage';
import { SignUpPage } from '@/Component/SignUpPage';


export const AuthPage = () => {
    const [isLogin,setIsLogin] = useState(false);
  return (
    <div className='  bg-[#09090b] min-h-screen '>
            <div className="flex justify-center items-center">
                <h1 className="text-2xl font-bold text-white">
                    ChatBot<span className="text-violet-500">AI</span>
                </h1>
            </div>
            <div className="flex justify-center items-center px-4">

                <div><img src={chatbot} alt="chatbot image" /></div>
                {isLogin?(
                    <SignInPage  signIn = {setIsLogin}/>
                ):(
                      <SignUpPage signIn = {setIsLogin} />
                )
            
            }
              
            </div>

        </div>
  )
}
