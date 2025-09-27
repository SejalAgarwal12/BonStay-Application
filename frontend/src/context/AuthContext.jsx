import { createContext, useEffect, useState, useContext } from "react";


const AuthContext = createContext();

export function AuthProvider({children}){
    const [authUser, setAuthUser] = useState(null);
    
    const login = (user) =>{
        setAuthUser(user);
        localStorage.setItem("authUser-BonStay", JSON.stringify(user));
    }

    const logout = () => {
        setAuthUser(null);
        localStorage.removeItem("authUser-BonStay");
        window.location.href = '/login'; //redirect to login page
    }

    useEffect(() => {
        const savedUser = localStorage.getItem("authUser-BonStay");
        if(savedUser){
            setAuthUser(JSON.parse(savedUser))
        }
    },[]);

    return(
        <AuthContext.Provider value={{authUser,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
  return useContext(AuthContext);
}