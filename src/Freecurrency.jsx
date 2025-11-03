import React, { useEffect, useState } from 'react'
import useFetch from './useFetch'
import './Freecurrency.css'

function Freecurrency() {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('TRY')
  const [toCurrency, setToCurrency] = useState('USD')
  const [result, setResult] = useState('')

  const { data, error } = useFetch()

  useEffect(() => {
    if (!data || !amount) return
    const fromRate = data[fromCurrency]
    const toRate = data[toCurrency]
    const converted = (amount / fromRate) * toRate
    setResult(converted.toFixed(2))
  }, [amount, fromCurrency, toCurrency, data])

  if (error) return <p>Hata oluştu: {error.message}</p>
  if (!data) return <p>Veriler yükleniyor...</p>

  const currencyKeys = Object.keys(data)

  return (
    <div className="card">
      <h2>Döviz Çevirici</h2>

      <div className="converter">
        <div className="input-group">
          <input
            type="number"
            placeholder="Miktar giriniz"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            {currencyKeys.map((code) => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>

        <div className="output-group">
          <input type="number" placeholder="Sonuç" value={result} readOnly />
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            {currencyKeys.map((code) => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default Freecurrency
