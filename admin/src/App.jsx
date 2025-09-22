import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useAdminContext } from "./context/AdminContext";
import Login from "./pages/Login";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import Agent from "./pages/Agent";

function App() {
  const { token } = useAdminContext();
  return (
    <main>
      <ToastContainer />
      {!token ? (
        <Login />
      ) : (
        <section>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/agent" element={<Agent />} />
          </Routes>
        </section>
      )}
    </main>
  );
}

export default App;
