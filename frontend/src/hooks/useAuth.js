import { useAuthContext } from '../context/AuthContext';

// Thin re-export so components don't import from context directly
export const useAuth = () => useAuthContext();
