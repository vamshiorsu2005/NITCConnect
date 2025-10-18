import React, { createContext, useContext, useState } from 'react'


const AuthContext = createContext()


// NOTE: For hackathon/demo purposes this uses a simple client-side stub.
// Replace with server-side verification (NITC SSO/OIDC) for production.
const demoUsers = [
{ email: 'student@nitc.ac.in', name: 'Demo Student', role: 'student' },
{ email: 'admin@nitc.ac.in', name: 'Demo Admin', role: 'admin' }
]


export function AuthProvider({ children }){
const [user, setUser] = useState(null)
function login(email){
const found = demoUsers.find(u => u.email === email)
if(found){ setUser(found); return true }
return false
}
function logout(){ setUser(null) }
return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}


export function useAuth(){ return useContext(AuthContext) }