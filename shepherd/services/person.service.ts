import { supabase } from "@/src/lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tables, TablesInsert, TablesUpdate, Database } from "@/src/types/database";

type ClassMember = Database["public"]["Functions"]["get_class_members_for_attendance"]["Returns"];

export const personService = {
    async getPerson(personId: string): Promise<{ success: true; person: Tables<"persons"> } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase
                .from("persons")
                .select("*")
                .eq("id", personId)
                .single();
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async getCurrentPerson(authUserId: string): Promise<{ success: true; person: Tables<"persons"> } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase
                .from("persons")
                .select("*")
                .eq("auth_user_id", authUserId)
                .single();
            if (error) throw error;
            await AsyncStorage.setItem("current_person", JSON.stringify(data));
            return { success: true, person: data };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async getClassMembers(classId: string): Promise<{ success: true; members: ClassMember } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase.rpc(
                "get_class_members_for_attendance",
                {
                    p_class_id: classId,
                },
            );
            if (error) throw error;
            return { success: true, members: data ?? [] };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async createPerson(personData: TablesInsert<"persons">): Promise<{ success: true; person: Tables<"persons">[] | null } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase
                .from("persons")
                .insert([personData])
                .select();
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async updatePerson(personId: string, personData: TablesUpdate<"persons">): Promise<{ success: true; person: Tables<"persons">[] | null } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase
                .from("persons")
                .update(personData)
                .eq("id", personId);
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async deletePerson(personId: string): Promise<{ success: true } | { success: false; error: string }> {
        try {
            const { error } = await supabase
                .from("persons")
                .update({ status: "inactive" })
                .eq("id", personId);
            if (error) throw error;
            return { success: true };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async searchPersons(query: string, classId: string | null = null): Promise<{ success: true; results: Tables<"persons">[] } | { success: false; error: string }> {
        try {
            let qry = supabase
                .from("persons")
                .select("*")
                .ilike("full_name", `%${query}%`)
                .eq("status", "active");

            if (classId) {
                qry = qry.eq("class_id", classId);
            }

            const { data, error } = await qry.limit(20);
            if (error) throw error;
            return { success: true, results: data ?? [] };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },

    async getFrequentAbsentees(daysBack: number = 60): Promise<{ success: true; absentees: Tables<"frequent_absentees">[] } | { success: false; error: string }> {
        try {
            const { data, error } = await supabase
                .from("frequent_absentees")
                .select("*")
                .limit(20);
            if (error) throw error;
            return { success: true, absentees: data ?? [] };
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : String(error);
            return { success: false, error: message };
        }
    },
};

