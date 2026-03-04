import { useEffect, useState } from "react"
import SearchBar from "../components/SearchBar"
import CustomerCard from "../components/CustomerCard"
import "../styles/dashboard.css"

function Dashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        )

        if (!response.ok) {
          throw new Error("Error fetching users")
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) return <p className="status">Loading users...</p>
  if (error) return <p className="status error">{error}</p>

  return (
    <div className="dashboard">
      <h1>Customer Management</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="card-container">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <CustomerCard key={user.id} user={user} />
          ))
        ) : (
          <p className="status">No customers found.</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard