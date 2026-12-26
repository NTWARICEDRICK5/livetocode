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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          code: string
          id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          code?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          kind: string
          ref_id: string
          title: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          ref_id: string
          title: string
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          ref_id?: string
          title?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          course_id: string
          course_name: string
          id: string
          issued_at: string
          learner_name: string
          score: number
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          course_name: string
          id?: string
          issued_at?: string
          learner_name: string
          score: number
          total: number
          user_id: string
        }
        Update: {
          course_id?: string
          course_name?: string
          id?: string
          issued_at?: string
          learner_name?: string
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      challenge_completions: {
        Row: {
          challenge_day: string
          challenge_id: string
          code: string
          completed_at: string
          output: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_day: string
          challenge_id: string
          code: string
          completed_at?: string
          output: string
          user_id: string
        }
        Update: {
          challenge_day?: string
          challenge_id?: string
          code?: string
          completed_at?: string
          output?: string
          user_id?: string
        }
        Relationships: []
      }
      learning_activity: {
        Row: {
          course_id: string | null
          created_at: string
          id: string
          kind: string
          label: string | null
          lesson_id: string | null
          minutes: number
          score: number | null
          user_id: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          course_id?: string | null
          created_at?: string
          id?: string
          kind: string
          label?: string | null
          lesson_id?: string | null
          minutes?: number
          score?: number | null
          user_id: string
          xp?: number
        }
        Update: {
          course_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          label?: string | null
          lesson_id?: string | null
          minutes?: number
          score?: number | null
          user_id?: string
          xp?: number
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_stages: string[]
          course_id: string
          created_at: string
          id: string
          lesson_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_stages?: string[]
          course_id: string
          created_at?: string
          id?: string
          lesson_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_stages?: string[]
          course_id?: string
          created_at?: string
          id?: string
          lesson_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          content: string
          course_id: string | null
          created_at: string
          id: string
          lesson_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          course_id?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          course_id?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      portfolios: {
        Row: {
          bio: string
          display_name: string
          id: string
          is_public: boolean
          show_certificates: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio?: string
          display_name?: string
          id?: string
          is_public?: boolean
          show_certificates?: boolean
          user_id: string
        }
        Update: {
          bio?: string
          display_name?: string
          id?: string
          is_public?: boolean
          show_certificates?: boolean
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string
          daily_goal_minutes: number
          display_name: string | null
          email: string | null
          full_name: string | null
          id: string
          learning_goal: string | null
          preferred_language: string
          preferred_study_time: string | null
          skill_level: string
          time_zone: string | null
          updated_at: string
          username: string | null
          weekly_goal_minutes: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          daily_goal_minutes?: number
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          learning_goal?: string | null
          preferred_language?: string
          preferred_study_time?: string | null
          skill_level?: string
          time_zone?: string | null
          updated_at?: string
          username?: string | null
          weekly_goal_minutes?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          daily_goal_minutes?: number
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          learning_goal?: string | null
          preferred_language?: string
          preferred_study_time?: string | null
          skill_level?: string
          time_zone?: string | null
          updated_at?: string
          username?: string | null
          weekly_goal_minutes?: number
        }
        Relationships: []
      }
      project_progress: {
        Row: {
          completed_steps: number[]
          is_shared: boolean
          project_id: string
          solution: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_steps?: number[]
          is_shared?: boolean
          project_id: string
          solution?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_steps?: number[]
          is_shared?: boolean
          project_id?: string
          solution?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      study_plans: {
        Row: {
          course_id: string
          study_days: number[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id?: string
          study_days?: number[]
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          study_days?: number[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      read_public_portfolio: { Args: { portfolio_id: string }; Returns: Json }
      verify_certificate: {
        Args: { certificate_id: string }
        Returns: {
          course_name: string
          id: string
          issued_at: string
          learner_name: string
          score: number
          total: number
        }[]
      }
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
