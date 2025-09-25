import React from 'react'
import ReactDOM from 'react-dom/client'
import '../src/styles.css'
import ExampleUsage from './usage.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ExampleUsage />
  </React.StrictMode>,
)
