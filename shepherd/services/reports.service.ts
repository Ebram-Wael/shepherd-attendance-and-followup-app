import { supabase } from "@/src/lib/supabase";

export const reportsService = {
  // نسبة حضور الفصل
  async getClassAttendanceRate(classId: string) {
    try {
      const { data, error } = await supabase
        .from("class_attendance_summary")
        .select("*")
        .eq("class_id", classId)
        .single();

      if (error) throw error;
      return { success: true, report: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  // الأكثر انقطاعاً
  async getFrequentAbsentees() {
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

  // ملخص يومي للحضور
  async getDailyAttendanceSummary(date: string) {
    try {
      const { data, error } = await supabase
        .from("attendance_summary_today")
        .select("*")
        .eq("session_date", date);

      if (error) throw error;
      return { success: true, summary: data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  // توزيع الحضور حسب الفصل
  async getAttendanceByClass(startDate: string, endDate: string) {
    try {
      const { data, error } = await supabase
        .from("attendance_records")
        .select(
          `
          status,
          sessions(class_id, classes(name))
        `,
        )
        .gte("recorded_at", startDate)
        .lte("recorded_at", endDate);

      if (error) throw error;

      // معالجة البيانات
      type AttendanceGroup = Record<
        string,
        { present: number; absent: number; excused: number }
      >;
      const grouped: AttendanceGroup = {};
      data.forEach((r: any) => {
        const className = r.sessions?.classes?.name || "Unknown";
        if (!grouped[className]) {
          grouped[className] = { present: 0, absent: 0, excused: 0 };
        }
        const status = r.status as "present" | "absent" | "excused";
        if (
          status === "present" ||
          status === "absent" ||
          status === "excused"
        ) {
          grouped[className][status]++;
        }
      });

      return { success: true, data: grouped };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
