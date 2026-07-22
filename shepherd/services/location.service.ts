import { supabase } from "@/src/lib/supabase";

export const locationsService = {
  async getChurches() {
    try {
      const { data, error } = await supabase
        .from('churches')
        .select('*')
        .order('name');
      if (error) throw error;
      return { success: true, churches: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async getChurchBranches(churchId: string) {
    try {
      const { data, error } = await supabase
        .from('branches')
        .select('*')
        .eq('church_id', churchId)
        .order('name');
      if (error) throw error;
      return { success: true, branches: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async getBranchWithStats(branchId: string) {
    try {
      const { data: branch, error: branchError } = await supabase
        .from('branches')
        .select('*')
        .eq('id', branchId)
        .single();

      if (branchError) throw branchError;


      const { data: classes, error: classesError } = await supabase
        .from('classes')
        .select('id')
        .eq('branch_id', branchId);

      if (classesError) throw classesError;

      return {
        success: true,
        branch: {
          ...branch,
          classCount: classes.length,
        },
      };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async createBranch(branchData: any) {
    try {
      const { data, error } = await supabase
        .from('branches')
        .insert([branchData])
        .select()
        .single();
      if (error) throw error;
      return { success: true, branch: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async updateBranch(branchId: string, branchData: any) {
    try {
      const { data, error } = await supabase
        .from('branches')
        .update(branchData)
        .eq('id', branchId)
        .select()
        .single();
      if (error) throw error;
      return { success: true, branch: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },



}