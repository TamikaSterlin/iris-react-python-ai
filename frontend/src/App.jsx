import React, { useState } from 'react'

const API_URL = 'http://localhost:8000'

export default function App() {
  const [form, setForm] = useState({
    sepal_length: 5.1,
    sepal_width: 3.5,
    petal_length: 1.4,
    petal_width: 0.2,
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: Number(value) }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Iris Classifier</h1>
      <p>Enter the four measurements and get a predicted species.</p>

      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        {Object.entries(form).map(([key, value]) => (
          <label key={key} style={{ display: 'grid', gap: 6 }}>
            <span style={{ textTransform: 'capitalize' }}>{key.replace('_', ' ')}:</span>
            <input
              type="number"
              step="0.1"
              name={key}
              value={value}
              onChange={onChange}
              required
            />
          </label>
        ))}
        <button type="submit" disabled={loading}>{loading ? 'Predicting…' : 'Predict'}</button>
      </form>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {result && (
        <div style={{ marginTop: 16 }}>
          <h3>Prediction</h3>
          <p>
            Species: <strong>{result.klass}</strong>
            <br />
            Confidence: {(result.proba * 100).toFixed(1)}%
          </p>
        </div>
      )}

      <hr style={{ margin: '24px 0' }} />
      <details>
        <summary>How it works</summary>
        <p>
          The backend trains a Random Forest on the classic Iris dataset (scikit-learn). The frontend sends your inputs
          to <code>/predict</code> and displays the predicted class and its probability.
        </p>
      </details>
    </div>
  )
}
