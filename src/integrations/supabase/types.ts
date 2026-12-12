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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      admins: {
        Row: {
          created_at: string
          email: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id: string
          role?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          role?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          anonymous_session_id: string
          approximate_region: string | null
          created_at: string
          device_category: string | null
          event_type: string
          id: string
          page: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id: string
          approximate_region?: string | null
          created_at?: string
          device_category?: string | null
          event_type: string
          id?: string
          page?: string | null
          source?: string | null
        }
        Update: {
          anonymous_session_id?: string
          approximate_region?: string | null
          created_at?: string
          device_category?: string | null
          event_type?: string
          id?: string
          page?: string | null
          source?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          admin_id: string | null
          created_at: string
          id: string
          resource_id: string | null
          resource_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          resource_type?: string | null
        }
        Update: {
          action?: string
          admin_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          resource_type?: string | null
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          role: string
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          anonymous_session_id: string
          created_at: string
          expires_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id: string
          created_at?: string
          expires_at?: string
          id?: string
        }
        Update: {
          anonymous_session_id?: string
          created_at?: string
          expires_at?: string
          id?: string
        }
        Relationships: []
      }
      contact_events: {
        Row: {
          anonymous_session_id: string
          created_at: string
          event_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id: string
          created_at?: string
          event_type: string
          id?: string
        }
        Update: {
          anonymous_session_id?: string
          created_at?: string
          event_type?: string
          id?: string
        }
        Relationships: []
      }
      faq: {
        Row: {
          answer: string
          answer_mr: string | null
          category: string | null
          created_at: string
          id: string
          is_active: boolean
          question: string
          question_mr: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          answer_mr?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          question: string
          question_mr?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          answer_mr?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          question?: string
          question_mr?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      knowledge_base: {
        Row: {
          approved: boolean
          category: string | null
          content: string
          created_at: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          category?: string | null
          content: string
          created_at?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          approved?: boolean
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string | null
          id: string
          location: string | null
          message: string | null
          name: string
          phone: string
          property_type: string | null
          requirement: string | null
          service: string | null
          source: string
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email?: string | null
          id?: string
          location?: string | null
          message?: string | null
          name: string
          phone: string
          property_type?: string | null
          requirement?: string | null
          service?: string | null
          source?: string
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string | null
          id?: string
          location?: string | null
          message?: string | null
          name?: string
          phone?: string
          property_type?: string | null
          requirement?: string | null
          service?: string | null
          source?: string
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Relationships: []
      }
      page_views: {
        Row: {
          anonymous_session_id: string
          created_at: string
          id: string
          page: string
        }
        ComputedFields: never
        Insert: {
          anonymous_session_id: string
          created_at?: string
          id?: string
          page: string
        }
        Update: {
          anonymous_session_id?: string
          created_at?: string
          id?: string
          page?: string
        }
        Relationships: []
      }
      privacy_requests: {
        Row: {
          created_at: string
          description: string | null
          email: string
          id: string
          request_type: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          email: string
          id?: string
          request_type: string
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          email?: string
          id?: string
          request_type?: string
          status?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          approved: boolean
          capacity_kw: number | null
          created_at: string
          description: string | null
          details: string | null
          id: string
          image_path: string | null
          image_url: string | null
          location: string | null
          project_type: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          capacity_kw?: number | null
          created_at?: string
          description?: string | null
          details?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          location?: string | null
          project_type?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          approved?: boolean
          capacity_kw?: number | null
          created_at?: string
          description?: string | null
          details?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          location?: string | null
          project_type?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      quotation_requests: {
        Row: {
          address: string
          admin_notes: string | null
          capacity_kw: number
          consumer_number: string | null
          created_at: string
          customer_type: string
          email: string | null
          id: string
          message: string | null
          name: string
          phone: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          admin_notes?: string | null
          capacity_kw: number
          consumer_number?: string | null
          created_at?: string
          customer_type: string
          email?: string | null
          id?: string
          message?: string | null
          name: string
          phone: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string
          admin_notes?: string | null
          capacity_kw?: number
          consumer_number?: string | null
          created_at?: string
          customer_type?: string
          email?: string | null
          id?: string
          message?: string | null
          name?: string
          phone?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      quotations: {
        Row: {
          capacity_kw: number | null
          created_at: string
          created_by: string | null
          customer_address: string | null
          customer_email: string | null
          customer_name: string
          customer_phone: string | null
          gst_amount: number
          gst_percent: number
          id: string
          items: NonNullable<Json>
          notes: string | null
          payable_amount: number
          quotation_number: string
          request_id: string | null
          sent_at: string | null
          status: string
          subsidy_amount: number
          subtotal: number
          total_amount: number
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          capacity_kw?: number | null
          created_at?: string
          created_by?: string | null
          customer_address?: string | null
          customer_email?: string | null
          customer_name: string
          customer_phone?: string | null
          gst_amount?: number
          gst_percent?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          payable_amount?: number
          quotation_number: string
          request_id?: string | null
          sent_at?: string | null
          status?: string
          subsidy_amount?: number
          subtotal?: number
          total_amount?: number
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          capacity_kw?: number | null
          created_at?: string
          created_by?: string | null
          customer_address?: string | null
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string | null
          gst_amount?: number
          gst_percent?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          payable_amount?: number
          quotation_number?: string
          request_id?: string | null
          sent_at?: string | null
          status?: string
          subsidy_amount?: number
          subtotal?: number
          total_amount?: number
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotations_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "quotation_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          label: string | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          label?: string | null
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          label?: string | null
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: { _uid: string }; Returns: boolean }
      purge_expired_data: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      lead_status:
        | "New"
        | "Contacted"
        | "Interested"
        | "Converted"
        | "Not Interested"
        | "Closed"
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
    Enums: {
      lead_status: [
        "New",
        "Contacted",
        "Interested",
        "Converted",
        "Not Interested",
        "Closed",
      ],
    },
  },
} as const
