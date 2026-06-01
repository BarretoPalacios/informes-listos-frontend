import { useEffect, useState } from "react";
import { API, ROUTES } from "../utils/Variables";
import axios from "axios";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ CRÍTICO: Axios debe enviar cookies automáticamente
    axios.defaults.withCredentials = true;

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API.BASE_URL}${ROUTES.PROFILE}`, {
          withCredentials: true, // ✅ Incluye cookies en la petición
        });
        console.log("✅ Usuario autenticado:", res.data);
        setUser(res.data);
      } catch (err) {
        console.error("❌ Error al obtener el usuario:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, loading };
};