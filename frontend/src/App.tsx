import { useEffect, useState } from 'react';

interface HealthStatus {
  status: string;
  database: string;
  environment: string;
}

export default function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: HealthStatus) => setHealth(data))
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main className="container">
      <h1>Digital Wallet &amp; Payment System</h1>
      <p>Milestone 1: Base Stack &amp; Health Check</p>
      {health && (
        <div className="card">
          <p><strong>API Status:</strong> {health.status}</p>
          <p><strong>Database:</strong> {health.database}</p>
          <p><strong>Environment:</strong> {health.environment}</p>
        </div>
      )}
      {error && <p className="error">Backend unreachable: {error}</p>}
    </main>
  );
}
