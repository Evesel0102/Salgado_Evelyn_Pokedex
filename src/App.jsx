import { HashRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import PokemonList from "./pages/PokemonList";
import PokemonDetail from "./pages/PokemonDetail";

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<PokemonList />} />
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
