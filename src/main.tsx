import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from "react-router-dom";
import { CandidateProvider } from './hooks/Candidate.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CandidateProvider>
        <App />
      </CandidateProvider>
    </BrowserRouter>
  </StrictMode>,
)
