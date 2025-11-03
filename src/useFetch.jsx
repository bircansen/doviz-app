import { useState, useEffect } from 'react'
import axios from 'axios'

function useFetch() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_KEY = import.meta.env.VITE_FREECURRENCY_KEY
        if (!API_KEY) throw new Error('API key bulunamadı')
        
        const response = await axios.get(
          `https://api.freecurrencyapi.com/v1/latest?apikey=${API_KEY}`
        )
        setData(response.data.data)
      } catch (err) {
        console.error('Fetch hatası:', err)
        setError(err)
      }
    }

    fetchData()
  }, [])

  return { data, error }
}

export default useFetch
