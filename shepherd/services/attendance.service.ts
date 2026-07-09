import { supabase } from "@/src/lib/supabase";

export const attendanceService = {

    async recordAttendance(sessionId: string, personId: string, status: string) {
        try {
            const { error } = await supabase
                .from('attendance_records')
                .upsert(
                    {
                        session_id: sessionId,
                        person_id: personId,
                        status,
                        recorded_at: new Date().toISOString(),
                    },
                    { onConflict: 'session_id,person_id' }
                );

            if (error) throw error;
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async recordAttendanceBatch(sessionId: string, records: any[]) {
        try {
            const inserts = records.map(r => ({
                session_id: sessionId,
                person_id: r.personId,
                status: r.status,
                recorded_at: new Date().toISOString(),
            }));

            const { error } = await supabase
                .from('attendance_records')
                .upsert(inserts, {
                    onConflict: 'session_id,person_id',
                });

            if (error) throw error;
            return { success: true, count: records.length };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async getSessionAttendance(sessionId: string) {
        try {
            const { data, error } = await supabase
                .from('attendance_records')
                .select('*')
                .eq('session_id', sessionId);
            if (error) throw error;
            return { success: true, records: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async getAttendanceSummary(sessionId: string) {
        try {
            const { data, error } = await supabase
                .from('attendance_records')
                .select('status')
                .eq('session_id', sessionId);

            if (error) throw error;

            const summary = {
                total: data.length,
                present: data.filter(r => r.status === 'present').length,
                absent: data.filter(r => r.status === 'absent').length,
                excused: data.filter(r => r.status === 'excused').length,
            };

            return { success: true, summary };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async getPersonAttendanceHistory(personId: string, days = 60) {
        try {
          const startDate = new Date();
          startDate.setDate(startDate.getDate() - days);
    
          const { data, error } = await supabase
            .from('attendance_records')
            .select(
              `
              id,
              status,
              recorded_at,
              session_id,
              sessions(session_date)
            `
            )
            .eq('person_id', personId)
            .gte('recorded_at', startDate.toISOString())
            .order('recorded_at', { ascending: false });
    
          if (error) throw error;
          return { success: true, records: data };
        } catch (error: any) {
          return { success: false, error: error.message };
        }
      },

      async getAttendanceRate(personId: string, days = 30) {
          try {
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - days);
      
            const { data, error } = await supabase
              .from('attendance_records')
              .select('status')
              .eq('person_id', personId)
              .gte('recorded_at', startDate.toISOString());
      
            if (error) throw error;
      
            if (data.length === 0) {
              return { success: true, rate: 0, total: 0, present: 0 };
            }
      
            const present = data.filter(r => r.status === 'present').length;
            const rate = Math.round((present / data.length) * 100);
      
            return { success: true, rate, total: data.length, present };
          } catch (error: any) {
            return { success: false, error: error.message };
          }
        },
}