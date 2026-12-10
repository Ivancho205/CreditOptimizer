import { ref, computed } from 'vue';
import type { EntityUser } from '../types';
import userService from '../services/userService';

const STORAGE_KEY = 'creditoptimizer_current_user';

const loadStoredUser = (): EntityUser | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as EntityUser) : null;
  } catch {
    return null;
  }
};

const currentUser = ref<EntityUser | null>(loadStoredUser());
const authLoading = ref(false);
const authError = ref<string | null>(null);

export function useAuth() {
  const isAuthenticated = computed(() => currentUser.value !== null);

  const setUser = (user: EntityUser | null) => {
    currentUser.value = user;
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    authLoading.value = true;
    authError.value = null;
    try {
      const { data: users } = await userService.getAll();
      const matched = users.find(
        (u) =>
          u.email.toLowerCase() === email.trim().toLowerCase() &&
          (u.password === password || !u.password)
      );

      if (!matched) {
        authError.value = 'Invalid email or password.';
        return false;
      }

      const safeUser: EntityUser = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        user_type: matched.user_type,
      };
      setUser(safeUser);
      return true;
    } catch (err: any) {
      authError.value = err?.message || 'Unable to connect to the server.';
      return false;
    } finally {
      authLoading.value = false;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    authLoading.value = true;
    authError.value = null;
    try {
      const { data: existingUsers } = await userService.getAll();
      const alreadyExists = existingUsers.some(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (alreadyExists) {
        authError.value = 'An account with this email already exists.';
        return false;
      }

      const nextId =
        existingUsers.length > 0
          ? Math.max(...existingUsers.map((u) => u.id)) + 1
          : 1;

      const newUser: EntityUser = {
        id: nextId,
        name: name.trim(),
        email: email.trim(),
        user_type: 'user',
        password,
      };

      await userService.create(newUser);
      setUser({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        user_type: newUser.user_type,
      });
      return true;
    } catch (err: any) {
      authError.value = err?.message || 'Registration failed.';
      return false;
    } finally {
      authLoading.value = false;
    }
  };

  const logout = () => {
    setUser(null);
    authError.value = null;
  };

  return {
    currentUser,
    isAuthenticated,
    authLoading,
    authError,
    login,
    register,
    logout,
  };
}
