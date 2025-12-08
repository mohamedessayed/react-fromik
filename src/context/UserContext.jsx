import { createContext, useState } from "react";

export const userContext = createContext();



export default function UserContextProvider({children}){
    const [user,setUser] = useState('Mohamed');

    return <userContext.Provider value={{user,setUser}}>
        {children}
    </userContext.Provider>
}