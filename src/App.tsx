// 1. Importe o Navigate junto com Routes e Route
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/login";
import Cadastro from './pages/cadastro';
import Home from './pages/home';
import Erro from './pages/erro';

function App() {
  return (
    <div className= "min-h-screen">
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/home" element={<Home />} />
          <Route path="/*" element={<Erro />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;