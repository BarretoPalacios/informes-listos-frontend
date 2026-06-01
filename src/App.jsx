import { BrowserRouter, Routes, Route } from "react-router-dom";
import GoogleLoginButton from "./pages/Login/Login";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import Plantillas from "./pages/Plantillas/Plantillas";
import Revisor from "./pages/Revisor/Revisor";
import Constructor from "./pages/Constructor/Constructor";
import Configuraciones from "./pages/Configuraciones/Configuraciones";
import Comunidad from "./pages/Comunidad/Comunidad";
import Navbar from "./components/common/Navbar/Navbar";
import "./index.css";
import Creditos from "./pages/Creditos/Creditos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GoogleLoginButton />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/plantillas"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Plantillas />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/revisor"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Revisor />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/creditos"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Creditos />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/constructor"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Constructor />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuraciones"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Configuraciones />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/comunidad"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Comunidad />
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

// Layout principal para las páginas protegidas
const MainLayout = ({ children }) => {
  return (
      <div className="min-h-screen bg-black flex">
      <Navbar />
      <main className="flex-1 lg:ml-0 min-h-screen overflow-x-hidden bg-black">
        {children}
      </main>
    </div>
  );
};

export default App;