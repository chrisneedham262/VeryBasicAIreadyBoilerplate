import { createContext, useState, useCallback } from "react"
import axios from "axios"
import { useRouter } from "next/router"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const router = useRouter()

  const clearErrors = () => {
    setError(null)
  }

  const register = useCallback(
    async ({ firstName, lastName, email, password }) => {
      try {
        setLoading(true)

        const res = await axios.post(
          `${process.env.API_URL}/api/auth/register/`,
          {
            first_name: firstName,
            last_name: lastName,
            email,
            password,
          }
        )

        if (res.data.message) {
          setLoading(false)
          router.push("/login")
        }
      } catch (error) {
        console.log(error.response)
        setLoading(false)
        setError(
          error.response &&
            (error.response.data.detail || error.response.data.error)
        )
      }
    },
    [router]
  )

  const login = useCallback(
    async ({ email, password }) => {
      try {
        setLoading(true)

        const res = await axios.post(
          `${process.env.API_URL}/api/auth/login/`,
          {
            email,
            password,
          }
        )

        if (res.data.access) {
          setLoading(false)
          setIsAuthenticated(true)
          router.push("/")
        }
      } catch (error) {
        console.log(error.response)
        setLoading(false)
        setError(
          error.response &&
            (error.response.data.detail || error.response.data.error)
        )
      }
    },
    [router]
  )
  
  const logout = useCallback(async () => {
    // Clear state immediately to prevent loading spinners
    setIsAuthenticated(false);
    setLoading(false);


}, [router]);


  return (
    <AuthContext.Provider
      value={{
        loading,
        error,
        isAuthenticated,
        register,
        login,
        logout,
        clearErrors,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

