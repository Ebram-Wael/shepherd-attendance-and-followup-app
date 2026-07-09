import { supabase } from "@/src/lib/supabase";

export const sessionsService = {

    async getOrCreateTodaySession(classId: string) {
        try {
            const today = new Date().toISOString().slice(0, 10);

            const { data: existing, error: fetchError } = await supabase
                .from('sessions')
                .select('id')
                .eq('class_id', classId)
                .eq('session_date', today)
                .maybeSingle();

            if (existing) {
                return { success: true, session: existing };
            }


            const { data: newSession, error: createError } = await supabase
                .from('sessions')
                .insert([
                    {
                        class_id: classId,
                        session_date: today,
                        session_type: 'meeting',
                    },
                ])
                .select()
                .single();

            if (createError) throw createError;
            return { success: true, session: newSession };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async getSession(sessionId: string) {
        try {
            const { data, error } = await supabase
                .from('sessions')
                .select('*')
                .eq('id', sessionId)
                .single();
            if (error) throw error;
            return { success: true, session: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async getClassSessions(classId: string, limit = 30) {
        try {
            const { data, error } = await supabase
                .from('sessions')
                .select('*')
                .eq('class_id', classId)
                .order('session_date', { ascending: false })
                .limit(limit);
            if (error) throw error;
            return { success: true, sessions: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },
};