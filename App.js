import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // API se live crypto data lane ke liye
    axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false')
      .then(res => setCoins(res.data))
      .catch(err => console.log("API Error:", err));
  }, []);

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', padding: '20px', fontFamily: 'Arial' }}>
      <center>
        <h1 style={{ color: '#F3BA2F', fontSize: '2.5rem' }}>Crypto Tracker Live</h1>
        <input 
          type="text" 
          placeholder="Search coin (e.g. Bitcoin)..." 
          style={{ padding: '15px', width: '70%', borderRadius: '30px', border: 'none', marginBottom: '30px', outline: 'none', fontSize: '1rem' }}
          onChange={(e) => setSearch(e.target.value)}
        />
      </center>
      
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <table style={{ width: '90%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ borderBottom: '2px solid #F3BA2F' }}>
            <tr>
              <th style={{ padding: '15px' }}>Rank</th>
              <th>Coin</th>
              <th>Price (USD)</th>
              <th>24h Change</th>
            </tr>
          </thead>
          <tbody>
            {filteredCoins.map(coin => (
              <tr key={coin.id} style={{ borderBottom: '1px solid #222' }}>
                <td style={{ padding: '15px' }}>{coin.market_cap_rank}</td>
                <td style={{ display: 'flex', alignItems: 'center', padding: '15px' }}>
                  <img src={coin.image} alt={coin.name} style={{ width: '25px', marginRight: '10px' }} />
                  {coin.name}
                </td>
                <td style={{ fontWeight: 'bold' }}>${coin.current_price.toLocaleString()}</td>
                <td style={{ color: coin.price_change_percentage_24h > 0 ? '#00ffad' : '#ff4d4d' }}>
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;