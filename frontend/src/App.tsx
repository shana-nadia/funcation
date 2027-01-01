import { Routes, Route } from 'react-router';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { TripDetailPage } from './pages/TripDetailPage';
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trips/:id" element={<TripDetailPage />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>}/>
      </Routes>
    </>
  )
}

export default App
