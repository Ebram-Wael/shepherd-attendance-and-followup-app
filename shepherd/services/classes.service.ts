import { supabase } from "@/src/lib/supabase";

export const classesService = {

  async getBranchClasses(branchId: string) {
    try {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .eq('branch_id', branchId)
        .order('stage_order');
      if (error) throw error;
      return { success: true, classes: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },


  async getClass(classId: string) {
    try {
      const { data, error } = await supabase
        .from("classes")
        .select("*")
        .eq("id", classId)
        .single();
      if (error) throw error;
      return { success: true, class: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },


  async getClassDetail(classId: string) {
    try {
      const { data: classData, error: classError } = await supabase
        .from('classes')
        .select('*')
        .eq('id', classId)
        .single();

      if (classError) throw classError;

      // احسب الإحصائيات
      const { data: members, error: membersError } = await supabase
        .from('persons')
        .select('id')
        .eq('class_id', classId)
        .eq('status', 'active');

      if (membersError) throw membersError;

      return {
        success: true,
        class: {
          ...classData,
          memberCount: members.length,
        },
      };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async createClass(classData: any) {
    try {
      const { data, error } = await supabase
        .from('classes')
        .insert([classData])
        .select()
        .single();
      if (error) throw error;
      return { success: true, class: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },


  async updateClass(classId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('classes')
        .update(updates)
        .eq('id', classId)
        .select()
        .single();
      if (error) throw error;
      return { success: true, class: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

}