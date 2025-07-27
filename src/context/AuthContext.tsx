import { setStore } from "../services/asyncStorage";
import React, { createContext, SetStateAction, useState, Dispatch, useContext } from "react";

interface UserDetails {
    name?: string,
    token?: string,
    type?: string,
    id?: string
}
interface UserContextProps {
    users: UserDetails,
    settingUsers: (users: UserDetails) => void
}

const AuthContext = createContext<UserContextProps>({
    users: {},
    settingUsers: () => {}
})

const useAuth = () => useContext(AuthContext)

let logoutFn: any = () => ''

const AuthProvider = ({children}:any) => {
    
    const [users, setUsers] = useState<UserDetails>({
        name: '',
        token: '',
        type: '',
        id: ''
    })
    
    const settingUsers = (users: UserDetails) => {
        setUsers((prev) => ({...prev, ...users}))
    }
    
    const logoutState = async () => {
        console.log("Calling logout from authcontext....")
        setUsers({name: '', token: '', type: '', id: ''})
        await setStore("userdetails", {token: '', type: '', name: '', id: ''})
        logoutFn = () => {}
    }
    
    logoutFn = logoutState
    
    return (
        <AuthContext.Provider value={{users: users, settingUsers: settingUsers}}>
            {children}
        </AuthContext.Provider>
    )
}

const getLogoutFn = () => logoutFn
export { useAuth, getLogoutFn }
export default AuthProvider
