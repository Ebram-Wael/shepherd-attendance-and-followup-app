import { supabase } from "@/src/lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const personService = {
    async getPerson(personId: string) {
        try {
            const { data, error } = await supabase
                .from("persons")
                .select("*")
                .eq("id", personId)
                .single();
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async getCurrentPerson(authUserId: string) {
        try {
            const { data, error } = await supabase
                .from("persons")
                .select("*")
                .eq("auth_user_id", authUserId)
                .single();
            if (error) throw error;
            await AsyncStorage.setItem("current_person", JSON.stringify(data));
            return { success: true, person: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async getClassMembers(classId: string) {
        try {
            const { data, error } = await supabase.rpc(
                "get_class_members_for_attendance",
                {
                    p_class_id: classId,
                },
            );
            if (error) throw error;
            return { success: true, members: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async createPerson(personData: any) {
        try {
            const { data, error } = await supabase
                .from("persons")
                .insert([personData]);
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async updatePerson(personId: string, personData: any) {
        try {
            const { data, error } = await supabase
                .from("persons")
                .update(personData)
                .eq("id", personId);
            if (error) throw error;
            return { success: true, person: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async deletePerson(personId: string) {
        try {
            const { error } = await supabase
                .from("persons")
                .update({ status: "inactive" })
                .eq("id", personId);
            if (error) throw error;
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async searchPersons(query: string, classId = null) {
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
            return { success: true, results: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async getFrequentAbsentees(daysBack = 60) {
        try {
            const { data, error } = await supabase
                .from("frequent_absentees")
                .select("*")
                .limit(20);
            if (error) throw error;
            return { success: true, absentees: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },
};
