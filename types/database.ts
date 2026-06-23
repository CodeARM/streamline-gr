// Auto-generate this file from Supabase by running:
// npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.ts
//
// For now, this is a manual definition matching the schema in supabase-schema.sql

export type Database = {
  public: {
    Tables: {
      contact_submissions: {
        Row: {
          id: string;
          created_at: string;
          first_name: string;
          last_name: string;
          email: string;
          business_name: string | null;
          reason: string;
          message: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          first_name: string;
          last_name: string;
          email: string;
          business_name?: string | null;
          reason: string;
          message: string;
        };
        Update: Partial<Database["public"]["Tables"]["contact_submissions"]["Insert"]>;
      };
      quiz_submissions: {
        Row: {
          id: string;
          created_at: string;
          answers: Record<string, string>;
          result_profile: string;
          email: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          answers: Record<string, string>;
          result_profile: string;
          email?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["quiz_submissions"]["Insert"]>;
      };
    };
  };
};

export type ContactSubmission =
  Database["public"]["Tables"]["contact_submissions"]["Row"];
export type QuizSubmission =
  Database["public"]["Tables"]["quiz_submissions"]["Row"];
