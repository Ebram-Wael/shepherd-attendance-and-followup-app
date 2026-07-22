import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { Tables } from '@/src/types/database';
import { supabase } from '@/src/lib/supabase';

interface AppContextType {
  selectedClassId: string | null;
  selectedBranchId: string | null;
  selectedSessionId: string | null;
  accessibleClasses: Tables<'classes'>[];
  loadingClasses: boolean;
  selectClass: (classId: string | null) => void;
  selectBranch: (branchId: string | null) => void;
  selectSession: (sessionId: string | null) => void;
  refreshAccessibleClasses: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const { person, roles, hasRole } = useAuth();
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [accessibleClasses, setAccessibleClasses] = useState<Tables<'classes'>[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(false);

  const fetchAccessibleClasses = useCallback(async () => {
    if (!person) {
      setAccessibleClasses([]);
      setSelectedClassId(null);
      setSelectedBranchId(null);
      setSelectedSessionId(null);
      return;
    }

    setLoadingClasses(true);
    try {
      // 1. Check if the user is a system admin, manager, or priest
      const isSystemAdmin = hasRole('admin') || hasRole('priest') || hasRole('general_manager');
      
      let classesList: Tables<'classes'>[] = [];

      if (isSystemAdmin) {
        // Fetch all classes in the database
        const { data, error } = await supabase
          .from('classes')
          .select('*')
          .order('stage_order');
        
        if (error) throw error;
        if (data) classesList = data;
      } else {
        // 2. Retrieve classes based on branch scope roles
        const branchScopeIds = roles
          .filter(r => r.scope_type === 'branch' && r.is_active)
          .map(r => r.scope_id);

        if (branchScopeIds.length > 0) {
          const { data, error } = await supabase
            .from('classes')
            .select('*')
            .in('branch_id', branchScopeIds)
            .order('stage_order');
          
          if (error) throw error;
          if (data) classesList = data;
        } else {
          // 3. Retrieve classes based on class scope roles
          const classScopeIds = roles
            .filter(r => r.scope_type === 'class' && r.is_active)
            .map(r => r.scope_id);

          // Always allow access to their own assigned class
          if (person.class_id && !classScopeIds.includes(person.class_id)) {
            classScopeIds.push(person.class_id);
          }

          if (classScopeIds.length > 0) {
            const { data, error } = await supabase
              .from('classes')
              .select('*')
              .in('id', classScopeIds)
              .order('stage_order');
            
            if (error) throw error;
            if (data) classesList = data;
          }
        }
      }

      setAccessibleClasses(classesList);

      // Default Selection Logic:
      // - If previously selected class is still in accessible list, keep it.
      // - If not, try default person class.
      // - Otherwise, select the first class in the list.
      if (classesList.length > 0) {
        const hasPrevious = selectedClassId && classesList.some(c => c.id === selectedClassId);
        if (!hasPrevious) {
          const defaultClass = classesList.find(c => c.id === person.class_id) || classesList[0];
          setSelectedClassId(defaultClass.id);
          setSelectedBranchId(defaultClass.branch_id);
        }
      } else {
        setSelectedClassId(null);
        setSelectedBranchId(null);
      }
    } catch (error) {
      console.error('Error fetching accessible classes:', error);
    } finally {
      setLoadingClasses(false);
    }
  }, [person, roles, hasRole, selectedClassId]);

  // Refetch classes whenever the authenticated person or their roles change
  useEffect(() => {
    fetchAccessibleClasses();
  }, [person, roles]);

  const selectClass = useCallback((classId: string | null) => {
    setSelectedClassId(classId);
    const targetClass = accessibleClasses.find(c => c.id === classId);
    if (targetClass) {
      setSelectedBranchId(targetClass.branch_id);
    } else {
      setSelectedBranchId(null);
    }
  }, [accessibleClasses]);

  const selectBranch = useCallback((branchId: string | null) => {
    setSelectedBranchId(branchId);
  }, []);

  const selectSession = useCallback((sessionId: string | null) => {
    setSelectedSessionId(sessionId);
  }, []);

  return (
    <AppContext.Provider
      value={{
        selectedClassId,
        selectedBranchId,
        selectedSessionId,
        accessibleClasses,
        loadingClasses,
        selectClass,
        selectBranch,
        selectSession,
        refreshAccessibleClasses: fetchAccessibleClasses,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}