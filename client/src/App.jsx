import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  // State to hold our data
  const [subscriptions, setSubscriptions] = useState([])
  const [loading, setLoading] = useState(true)

  // 1. READ: Fetch data when the component loads
  useEffect(() => {
    fetchSubscriptions()
  }, [])

  const fetchSubscriptions = async () => {
    try {
      // This hits the GET route you just tested in Postman!
      const response = await axios.get('http://localhost:5000/api/subscriptions')
      setSubscriptions(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      setLoading(false)
    }
  }

  if (loading) return <h2>Loading...</h2>

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>My Subscriptions</h1>
      
      {subscriptions.length === 0 ? (
        <p>No subscriptions found. We need to build the Create form!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {subscriptions.map((sub) => (
            <div key={sub._id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
              <h3>{sub.name}</h3>
              <p>Cost: ${sub.cost} / {sub.billing_cycle}</p>
              <p>Category: {sub.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App