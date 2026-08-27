import React, { useState, useEffect } from 'react';
import './App.css';

interface Dataset {
  id: number;
  name: string;
  description: string;
  recordCount: number;
  uploadedAt: string;
}

function App() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/datasets`);
        const data = await response.json();
        setDatasets(data);
      } catch (error) {
        console.error('Error fetching datasets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDatasets();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎉 CheapData</h1>
        <p>Explore, Visualize, and Share Datasets</p>
      </header>

      <main className="App-main">
        <section className="datasets-section">
          <h2>Available Datasets</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="datasets-grid">
              {datasets.length === 0 ? (
                <p>No datasets available yet. Upload one to get started!</p>
              ) : (
                datasets.map((dataset) => (
                  <div key={dataset.id} className="dataset-card">
                    <h3>{dataset.name}</h3>
                    <p>{dataset.description}</p>
                    <p>Records: {dataset.recordCount}</p>
                    <p className="uploaded-at">Uploaded: {new Date(dataset.uploadedAt).toLocaleDateString()}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;