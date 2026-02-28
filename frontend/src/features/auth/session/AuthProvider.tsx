import React, { useEffect, useMemo, useState } from 'react';
import type { User } from '@/features/auth/model/auth.schema';
import { parseWithSchema } from '@/lib/zod-parse';
import { userSchema } from '@/features/auth/model/auth.schema';
import { AuthContext } from '@/features/auth/session/auth-context';
import {
  clearStoredUser,
  getStoredUser,
  setStoredUser,
} from '@/features/auth/session/storage';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const setUser = (nextUser: User | null) => {
    setUserState(nextUser);
    if (nextUser) {
      setStoredUser(nextUser);
      return;
    }
    clearStoredUser();
  };

  const refresh = async () => {
    const stored = getStoredUser();
    if (!stored) {
      setUserState(null);
      setLoading(false);
      return;
    }

    try {
      setUserState(parseWithSchema(userSchema, stored));
    } catch {
      setUserState(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      setUser,
      refresh,
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
