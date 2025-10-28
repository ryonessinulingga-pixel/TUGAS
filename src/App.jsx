import React, { useState } from 'react'


export default function App() {
// Inisialisasi state count dengan nilai awal 0
const [count, setCount] = useState(0)


// Fungsi untuk menambah, mengurangi, dan mereset
const increment = () => setCount(prev => prev + 1)
const decrement = () => setCount(prev => prev - 1)
const reset = () => setCount(0)


return (
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '6rem', fontFamily: 'Arial, sans-serif' }}>
<h1>Counter App (useState)</h1>
<h2>{count}</h2>


<div style={{ display: 'flex', gap: '10px' }}>
<button onClick={decrement} style={{ padding: '10px 20px', fontSize: '16px' }}>-</button>
<button onClick={reset} style={{ padding: '10px 20px', fontSize: '16px' }}>Reset</button>
<button onClick={increment} style={{ padding: '10px 20px', fontSize: '16px' }}>+</button>
</div>


<p style={{ marginTop: '20px', color: '#666' }}>Klik tombol + untuk menambah, - untuk mengurangi, dan Reset untuk mengembalikan ke 0.</p>
</div>
)
}