import { useState, useEffect } from 'react'

function App() {
  //Set default value here, and will change depending on the response from the API health check
  const [status, setStatus] = useState('Checking the API')

  useEffect(() => {
    fetch('/api/health')
    .then((res) => res.json())
    .then((data: { ok: boolean}) => setStatus(data.ok ? 'API is healthy' : 'API is down, check server-side') )
    .catch(() => setStatus('API is down, check server-side'));
  }, []);

  return (
    <>
      <h1>RouteDesk</h1>
      <p>{status}</p>
    </>
  )
}

export default App
