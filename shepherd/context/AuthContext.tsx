import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User } from '@supabase/supabase-js';
import { authService } from '@/services/auth.service';
import { personService } from '@/services/person.service';
import { rolesService } from '@/services/roles.service';
import { Tables } from '@/src/types/database';

export interface PersonRole {
  id: string;
  person_id: string;
  role_id: number;
  scope_type: string;
  scope_id: string;
  is_active: boolean;
  assigned_at: string;
  roles?: {
    code: string;
    name_ar: string;
  } | null;
}

interface AuthContextType {
  user: User | null;
  person: Tables<'persons'> | null;
  roles: PersonRole[];
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (
    email: string,
    password: string,
    fullName: string,
    phone?: string,
    gender?: string,
    classId?: string | null
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  hasRole: (roleCode: string, scopeType?: string, scopeId?: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [person, setPerson] = useState<Tables<'persons'> | null>(null);
  const [roles, setRoles] = useState<PersonRole[]>([]);
  const [loading, setLoading] = useState(true);

  // Core helper to retrieve person and role details for a given auth user
  const checkAuth = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setUser(null);
      setPerson(null);
      setRoles([]);
      setLoading(false);
      return;
    }

    try {
      setUser(currentUser);

      // 1. Fetch the user's person profile
      const personResult = await personService.getCurrentPerson(currentUser.id);
      if (personResult.success && personResult.person) {
        setPerson(personResult.person);

        // 2. Fetch roles for this person
        const rolesResult = await rolesService.getPersonRoles(personResult.person.id);
        if (rolesResult.success && rolesResult.roles) {
          // Cast the roles response to fit our local type
          setRoles(rolesResult.roles as unknown as PersonRole[]);
        } else {
          setRoles([]);
        }
      } else {
        setPerson(null);
        setRoles([]);
      }
    } catch (error) {
      console.error('Error in checkAuth:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Set up authentication listeners on mount
  useEffect(() => {
    let isMounted = true;

    const initSessionCheck = async () => {
      try {
        const session = await authService.getSession();
        if (isMounted) {
          if (session?.user) {
            await checkAuth(session.user);
          } else {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error('Error during initial session check:', error);
        if (isMounted) setLoading(false);
      }
    };

    initSessionCheck();

    // Listen to changes in authentication state
    const { data: { subscription } } = authService.onAuthStateChange(
      async (event, session) => {
        if (isMounted) {
          if (session?.user) {
            await checkAuth(session.user);
          } else {
            setUser(null);
            setPerson(null);
            setRoles([]);
            setLoading(false);
          }
        }
      }
    );

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [checkAuth]);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const data = await authService.login(email, password);
      if (data.user) {
        await checkAuth(data.user);
      }
      return { success: true };
    } catch (error: any) {
      console.error('Login failed:', error);
      return { success: false, error: error.message || 'فشل تسجيل الدخول. يرجى التحقق من البيانات.' };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    phone: string = '',
    gender: string = 'male',
    classId: string | null = null
  ) => {
    try {
      setLoading(true);
      const data = await authService.signUp(email, password);

      if (data.user) {
        // Create corresponding person record in the database
        const personResult = await personService.createPerson({
          auth_user_id: data.user.id,
          full_name: fullName.trim(),
          phone: phone.trim() ? phone.trim() : null,
          gender: gender || 'male',
          class_id: classId || null,
          status: 'active',
        });

        if (!personResult.success) {
          console.error("Person creation error:", personResult.error);
          throw new Error(
            typeof personResult.error === "string"
              ? personResult.error
              : "فشل إنشاء بيانات الشماس/المخدوم."
          );
        }
        await checkAuth(data.user);
      }
      return { success: true };
    } catch (error: any) {
      console.error('Sign up failed:', error);
      return { success: false, error: error.message || 'فشل إنشاء الحساب.' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await authService.logout();
      setUser(null);
      setPerson(null);
      setRoles([]);
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshAuth = async () => {
    try {
      setLoading(true);
      const currentUser = await authService.getCurrentUser();
      await checkAuth(currentUser);
    } catch (error) {
      console.error('Refresh auth failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasRole = useCallback((roleCode: string, scopeType?: string, scopeId?: string) => {
    if (!roles || roles.length === 0) return false;
    return roles.some(pr => {
      const codeMatch = pr.roles?.code === roleCode;
      const scopeTypeMatch = !scopeType || pr.scope_type === scopeType;
      const scopeIdMatch = !scopeId || pr.scope_id === scopeId;
      return codeMatch && scopeTypeMatch && scopeIdMatch;
    });
  }, [roles]);

  return (
    <AuthContext.Provider
      value={{
        user,
        person,
        roles,
        loading,
        login,
        signUp,
        logout,
        refreshAuth,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
