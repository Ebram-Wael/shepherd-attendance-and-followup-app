import { supabase } from "@/src/lib/supabase";


export const rolesService = {

  async getPersonRoles(personId: string) {
    try {
      const { data, error } = await supabase
        .from('person_roles')
        .select(
          `
          *,
          roles(code, name_ar)
        `
        )
        .eq('person_id', personId)
        .eq('is_active', true);

      if (error) throw error;
      return { success: true, roles: data };
    } catch (error : any) {
      return { success: false, error: error.message };
    }
  },


  async assignRole(personId: string, roleId: string, scopeType: string, scopeId: string) {
    try {
      const { data, error } = await supabase
        .from('person_roles')
        .insert([
          {
            person_id: personId,
            role_id: roleId,
            scope_type: scopeType,
            scope_id: scopeId,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return { success: true, role: data };
    } catch (error : any) {
      return { success: false, error: error.message };
    }
  },


  async removeRole(personId: string, roleId: string, scopeId: string) {
    try {
      const { error } = await supabase
        .from('person_roles')
        .update({ is_active: false })
        .eq('person_id', personId)
        .eq('role_id', roleId)
        .eq('scope_id', scopeId);

      if (error) throw error;
      return { success: true };
    } catch (error : any) {
      return { success: false, error: error.message };
    }
  },


  async hasRole(personId: string, roleCode: string, scopeType: string, scopeId: string) {
    try {
      const { data, error } = await supabase
        .from('person_roles')
        .select('id')
        .eq('person_id', personId)
        .eq('is_active', true);


      if (error) throw error;
      return { success: true, hasRole: !!data?.length };
    } catch (error : any) {
      return { success: false, error: error.message };
    }
  },
};