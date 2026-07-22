export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      attendance_records: {
        Row: {
          absence_reason: string | null
          id: string
          notes: string | null
          person_id: string
          recorded_at: string
          recorded_by: string | null
          session_id: string
          status: string
        }
        Insert: {
          absence_reason?: string | null
          id?: string
          notes?: string | null
          person_id: string
          recorded_at?: string
          recorded_by?: string | null
          session_id: string
          status: string
        }
        Update: {
          absence_reason?: string | null
          id?: string
          notes?: string | null
          person_id?: string
          recorded_at?: string
          recorded_by?: string | null
          session_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      branches: {
        Row: {
          address: string | null
          church_id: string
          created_at: string
          id: string
          name: string
        }
        Insert: {
          address?: string | null
          church_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          address?: string | null
          church_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "branches_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      churches: {
        Row: {
          address: string | null
          created_at: string
          id: string
          name: string
          phone: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          name: string
          phone?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      class_transfers: {
        Row: {
          from_class_id: string | null
          id: string
          person_id: string
          reason: string | null
          to_class_id: string
          transfer_date: string
        }
        Insert: {
          from_class_id?: string | null
          id?: string
          person_id: string
          reason?: string | null
          to_class_id: string
          transfer_date?: string
        }
        Update: {
          from_class_id?: string | null
          id?: string
          person_id?: string
          reason?: string | null
          to_class_id?: string
          transfer_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_transfers_from_class_id_fkey"
            columns: ["from_class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_transfers_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_transfers_to_class_id_fkey"
            columns: ["to_class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      classes: {
        Row: {
          academic_year: string | null
          branch_id: string
          created_at: string
          id: string
          name: string
          stage_order: number
        }
        Insert: {
          academic_year?: string | null
          branch_id: string
          created_at?: string
          id?: string
          name: string
          stage_order: number
        }
        Update: {
          academic_year?: string | null
          branch_id?: string
          created_at?: string
          id?: string
          name?: string
          stage_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "classes_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          recipient_person_id: string
          title: string
          type: string | null
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          recipient_person_id: string
          title: string
          type?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          recipient_person_id?: string
          title?: string
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_recipient_person_id_fkey"
            columns: ["recipient_person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      person_roles: {
        Row: {
          assigned_at: string
          id: string
          is_active: boolean
          person_id: string
          role_id: number
          scope_id: string
          scope_type: string
        }
        Insert: {
          assigned_at?: string
          id?: string
          is_active?: boolean
          person_id: string
          role_id: number
          scope_id: string
          scope_type: string
        }
        Update: {
          assigned_at?: string
          id?: string
          is_active?: boolean
          person_id?: string
          role_id?: number
          scope_id?: string
          scope_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_roles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_roles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      persons: {
        Row: {
          address: string | null
          auth_user_id: string | null
          birth_date: string | null
          class_id: string | null
          created_at: string
          full_name: string
          gender: string | null
          id: string
          join_date: string | null
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
          image_url: string | null
          image_storage_path: string | null
          image_upload_date: string | null
          has_image: boolean | null
        }
        Insert: {
          address?: string | null
          auth_user_id?: string | null
          birth_date?: string | null
          class_id?: string | null
          created_at?: string
          full_name: string
          gender?: string | null
          id?: string
          join_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          image_url?: string | null
          image_storage_path?: string | null
          image_upload_date?: string | null
          has_image?: boolean | null
        }
        Update: {
          address?: string | null
          auth_user_id?: string | null
          birth_date?: string | null
          class_id?: string | null
          created_at?: string
          full_name?: string
          gender?: string | null
          id?: string
          join_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
          image_url?: string | null
          image_storage_path?: string | null
          image_upload_date?: string | null
          has_image?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "persons_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          code: string
          id: number
          name_ar: string
        }
        Insert: {
          code: string
          id?: number
          name_ar: string
        }
        Update: {
          code?: string
          id?: number
          name_ar?: string
        }
        Relationships: []
      }
      servant_assignments: {
        Row: {
          class_id: string
          end_date: string | null
          id: string
          is_active: boolean
          servant_id: string
          served_id: string
          start_date: string
        }
        Insert: {
          class_id: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          servant_id: string
          served_id: string
          start_date?: string
        }
        Update: {
          class_id?: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          servant_id?: string
          served_id?: string
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "servant_assignments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "servant_assignments_servant_id_fkey"
            columns: ["servant_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "servant_assignments_served_id_fkey"
            columns: ["served_id"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      sessions: {
        Row: {
          class_id: string
          created_at: string
          created_by: string | null
          id: string
          session_date: string
          session_type: string
          title: string | null
        }
        Insert: {
          class_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          session_date: string
          session_type?: string
          title?: string | null
        }
        Update: {
          class_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          session_date?: string
          session_type?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sessions_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "persons"
            referencedColumns: ["id"]
          },
        ]
      }
      class_attendance_summary: {
        Row: {
          class_id: string
          attendance_rate: number
        }
        Insert: {
          class_id: string
          attendance_rate: number
        }
        Update: {
          class_id?: string
          attendance_rate?: number
        }
        Relationships: []
      }
      frequent_absentees: {
        Row: {
          person_id: string
          full_name: string
          absences_count: number
        }
        Insert: {
          person_id: string
          full_name: string
          absences_count: number
        }
        Update: {
          person_id?: string
          full_name?: string
          absences_count?: number
        }
        Relationships: []
      }
      attendance_summary_today: {
        Row: {
          session_date: string
          total_present: number
          total_absent: number
        }
        Insert: {
          session_date: string
          total_present: number
          total_absent: number
        }
        Update: {
          session_date?: string
          total_present?: number
          total_absent?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_class_members_for_attendance: {
        Args: { p_class_id: string }
        Returns: {
          id: string
          full_name: string
          status: string
          attendance_status: string | null
        }[]
      }
      has_access_to_class: {
        Args: { target_class_id: string }
        Returns: boolean
      }
      is_servant_of: { Args: { target_person_id: string }; Returns: boolean }
      my_person_id: { Args: never; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
