import { useState, useEffect, useContext } from "react"
import { useRouter } from "next/router"
import { toast } from "react-toastify"
import { AuthContext } from "@/context/AuthContext"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const { error, isAuthenticated, login, clearErrors } =
    useContext(AuthContext)

  useEffect(() => {
    if (error) {
      toast.error(error)
      clearErrors()
      setIsLoading(false)
    }

    if (isAuthenticated && !isLoading) {
      router.push("/")
    }
  }, [isAuthenticated, error, isLoading])

  const submitHandler = (e) => {
    e.preventDefault()
    setIsLoading(true)
    login({ email, password })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form
        onSubmit={submitHandler}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 border border-gray-300 rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  )
}

