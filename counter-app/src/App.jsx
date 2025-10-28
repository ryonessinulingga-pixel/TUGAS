
import React, { useState } from 'react'


export default function App() {
// inisialisasi state count dengan nilai awal 0
const [count, setCount] = useState(0)


// fungsi-fungsi untuk mengubah state
const increment = () => setCount(prev => prev + 1)
const decrement = () => setCount(prev => prev - 1)
const reset = () => setCount(0)


return (
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '6rem', fontFamily: 'Arial, sans-serif' }}>
<h1>Simple Counter (useState)</h1>
<div style={{ fontSize: '2rem', margin: '1rem 0' }}>{count}</div>


<div style={{ display: 'flex', gap: '0.5rem' }}>
<button onClick={decrement} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>-</button>
<button onClick={reset} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>Reset</button>
<button onClick={increment} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>+</button>
</div>


<p style={{ marginTop: '1.5rem', color: '#666' }}>
Tekan tombol + untuk menambah, - untuk mengurangi, Reset untuk kembali ke 0.
</p>
</div>
)
}
