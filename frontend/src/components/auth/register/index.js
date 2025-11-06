import { useState, useEffect, useContext } from "react"
import { useRouter } from "next/router"
import { toast } from "react-toastify"
import { AuthContext } from "@/context/AuthContext"

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const { error, isAuthenticated, register, clearErrors } =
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

  const submitHandler = async (e) => {
    e.preventDefault()
    console.log("Registering user with data:", { firstName, lastName, email, password })
    setIsLoading(true)
    await register({ firstName, lastName, email, password })
    setIsLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form
        onSubmit={submitHandler}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Create an Account
        </h1>

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg"
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg"
        />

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
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  )
}

