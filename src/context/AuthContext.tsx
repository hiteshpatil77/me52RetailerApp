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
    
    return (
        <AuthContext.Provider value={{users: users, settingUsers: settingUsers}}>
            {children}
        </AuthContext.Provider>
    )
}

export { useAuth }
export default AuthProvider
