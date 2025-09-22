import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useAgentContext } from "./context/AgentContext";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import CreatePlayer from "./pages/newPlayer";

function App() {
  const { token } = useAgentContext();
  return (
    <main>
      <ToastContainer />
      {!token ? (
        <Login />
      ) : (
        <div>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePlayer />} />
          </Routes>
        </div>
      )}
    </main>
  );
}

export default App;
