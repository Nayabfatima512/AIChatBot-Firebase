import { checkAuthState } from "@/firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";


export const AuthContext = createContext();

//create a provider
export const AuthPorvider = ({children})=>{
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);
//    check firebase authentication
    useEffect(()=>{
        const unsubscribe = checkAuthState((currentUser)=>{
            setUser(currentUser);
            setLoading(false);
        })
        return ()=> unsubscribe();
    },[]);

    return(
        <AuthContext.Provider value={{user,loading}}>
            {children}
        </AuthContext.Provider>
    )

}

export const useAuth = ()=> useContext(AuthContext)