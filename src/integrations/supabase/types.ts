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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      account_deletion_attempts: {
        Row: {
          attempted_at: string
          email: string
          id: string
          metadata: Json | null
          outcome: string
          provider: string | null
        }
        Insert: {
          attempted_at?: string
          email: string
          id?: string
          metadata?: Json | null
          outcome: string
          provider?: string | null
        }
        Update: {
          attempted_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          outcome?: string
          provider?: string | null
        }
        Relationships: []
      }
      account_deletions: {
        Row: {
          deleted_at: string
          email: string
          id: string
          provider: string | null
          reactivation_allowed_at: string | null
          user_id: string | null
        }
        Insert: {
          deleted_at?: string
          email: string
          id?: string
          provider?: string | null
          reactivation_allowed_at?: string | null
          user_id?: string | null
        }
        Update: {
          deleted_at?: string
          email?: string
          id?: string
          provider?: string | null
          reactivation_allowed_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_compatibility_insights: {
        Row: {
          computed_at: string
          created_at: string
          id: string
          inputs_signature: string | null
          match_user_id: string
          model: string
          payload: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          computed_at?: string
          created_at?: string
          id?: string
          inputs_signature?: string | null
          match_user_id: string
          model?: string
          payload: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          computed_at?: string
          created_at?: string
          id?: string
          inputs_signature?: string | null
          match_user_id?: string
          model?: string
          payload?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_rate_limits: {
        Row: {
          daily_limit: number
          feature_name: string
          id: string
          tier: string
          updated_at: string
        }
        Insert: {
          daily_limit: number
          feature_name: string
          id?: string
          tier: string
          updated_at?: string
        }
        Update: {
          daily_limit?: number
          feature_name?: string
          id?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_usage_log: {
        Row: {
          created_at: string
          error_code: string | null
          feature_name: string
          id: string
          model: string | null
          success: boolean
          token_estimate: number
          user_id: string
        }
        Insert: {
          created_at?: string
          error_code?: string | null
          feature_name: string
          id?: string
          model?: string | null
          success?: boolean
          token_estimate?: number
          user_id: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          feature_name?: string
          id?: string
          model?: string | null
          success?: boolean
          token_estimate?: number
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string
          event: string
          id: string
          properties: Json | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          event: string
          id?: string
          properties?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          properties?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      badges_catalog: {
        Row: {
          created_at: string
          criteria: Json | null
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          criteria?: Json | null
          description?: string | null
          icon?: string | null
          id: string
          name: string
        }
        Update: {
          created_at?: string
          criteria?: Json | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      blocks: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
          id: string
        }
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
          id?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      challenge_packs: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          name: string
          premium: boolean | null
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id: string
          name: string
          premium?: boolean | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          premium?: boolean | null
        }
        Relationships: []
      }
      challenge_questions: {
        Row: {
          created_at: string
          id: string
          meta: Json | null
          options: Json | null
          pack_id: string
          prompt: string
        }
        Insert: {
          created_at?: string
          id?: string
          meta?: Json | null
          options?: Json | null
          pack_id: string
          prompt: string
        }
        Update: {
          created_at?: string
          id?: string
          meta?: Json | null
          options?: Json | null
          pack_id?: string
          prompt?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_questions_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "challenge_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_results: {
        Row: {
          both_agree: boolean
          created_at: string
          id: string
          partner_id: string | null
          payment: string | null
          picks: Json
          reward: string | null
          user_id: string
        }
        Insert: {
          both_agree?: boolean
          created_at?: string
          id?: string
          partner_id?: string | null
          payment?: string | null
          picks?: Json
          reward?: string | null
          user_id: string
        }
        Update: {
          both_agree?: boolean
          created_at?: string
          id?: string
          partner_id?: string | null
          payment?: string | null
          picks?: Json
          reward?: string | null
          user_id?: string
        }
        Relationships: []
      }
      challenges: {
        Row: {
          active: boolean
          category: string
          created_at: string
          difficulty: number
          explanation: string | null
          id: string
          option_a: string | null
          option_b: string | null
          option_c: string | null
          question: string
        }
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          question: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          question?: string
        }
        Relationships: []
      }
      content_completions: {
        Row: {
          answer: string | null
          content_id: string
          content_type: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          answer?: string | null
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          answer?: string | null
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          last_message_at: string | null
          user_a: string
          user_b: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          user_a: string
          user_b: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          user_a?: string
          user_b?: string
        }
        Relationships: []
      }
      daily_answers: {
        Row: {
          answer: string
          created_at: string
          day_key: string
          id: string
          question_id: string
          user_id: string
        }
        Insert: {
          answer: string
          created_at?: string
          day_key?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          day_key?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "daily_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_questions: {
        Row: {
          active: boolean
          category: string
          created_at: string
          id: string
          options: Json
          prompt: string
          weight: number
        }
        Insert: {
          active?: boolean
          category: string
          created_at?: string
          id?: string
          options?: Json
          prompt: string
          weight?: number
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          id?: string
          options?: Json
          prompt?: string
          weight?: number
        }
        Relationships: []
      }
      date_plans: {
        Row: {
          created_at: string
          date_type: string
          id: string
          invitee_id: string
          location: string | null
          notes: string | null
          proposed_at: string | null
          proposer_id: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date_type: string
          id?: string
          invitee_id: string
          location?: string | null
          notes?: string | null
          proposed_at?: string | null
          proposer_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_type?: string
          id?: string
          invitee_id?: string
          location?: string | null
          notes?: string | null
          proposed_at?: string | null
          proposer_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          app_version: string | null
          created_at: string
          id: string
          last_seen_at: string
          platform: string
          token: string
          user_id: string
        }
        Insert: {
          app_version?: string | null
          created_at?: string
          id?: string
          last_seen_at?: string
          platform: string
          token: string
          user_id: string
        }
        Update: {
          app_version?: string | null
          created_at?: string
          id?: string
          last_seen_at?: string
          platform?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      failure_logs: {
        Row: {
          category: string
          context: Json | null
          created_at: string
          id: string
          message: string
          severity: string
          user_id: string | null
        }
        Insert: {
          category: string
          context?: Json | null
          created_at?: string
          id?: string
          message: string
          severity?: string
          user_id?: string | null
        }
        Update: {
          category?: string
          context?: Json | null
          created_at?: string
          id?: string
          message?: string
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          id: string
          kind: string
          message: string
          status: string
          subject: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          message: string
          status?: string
          subject?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          message?: string
          status?: string
          subject?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      first_impression_responses: {
        Row: {
          card_id: string
          created_at: string
          id: string
          pick: string
          user_id: string
        }
        Insert: {
          card_id: string
          created_at?: string
          id?: string
          pick: string
          user_id: string
        }
        Update: {
          card_id?: string
          created_at?: string
          id?: string
          pick?: string
          user_id?: string
        }
        Relationships: []
      }
      game_results: {
        Row: {
          archetype: string | null
          attempts: Json | null
          created_at: string
          emotional_score: number | null
          id: string
          logic_score: number | null
          memory_score: number | null
          pattern_score: number | null
          total_score: number | null
          user_id: string
        }
        Insert: {
          archetype?: string | null
          attempts?: Json | null
          created_at?: string
          emotional_score?: number | null
          id?: string
          logic_score?: number | null
          memory_score?: number | null
          pattern_score?: number | null
          total_score?: number | null
          user_id: string
        }
        Update: {
          archetype?: string | null
          attempts?: Json | null
          created_at?: string
          emotional_score?: number | null
          id?: string
          logic_score?: number | null
          memory_score?: number | null
          pattern_score?: number | null
          total_score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      gift_catalog: {
        Row: {
          active: boolean
          created_at: string
          default_message: string
          emoji: string
          gem_cost: number
          name: string
          slug: string
          sort_order: number
          tier: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          default_message?: string
          emoji: string
          gem_cost?: number
          name: string
          slug: string
          sort_order?: number
          tier?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          default_message?: string
          emoji?: string
          gem_cost?: number
          name?: string
          slug?: string
          sort_order?: number
          tier?: string
        }
        Relationships: []
      }
      gift_journey: {
        Row: {
          last_gift_at: string | null
          stage: string
          streak_days: number
          total_gifts: number
          updated_at: string
          user_a: string
          user_b: string
        }
        Insert: {
          last_gift_at?: string | null
          stage?: string
          streak_days?: number
          total_gifts?: number
          updated_at?: string
          user_a: string
          user_b: string
        }
        Update: {
          last_gift_at?: string | null
          stage?: string
          streak_days?: number
          total_gifts?: number
          updated_at?: string
          user_a?: string
          user_b?: string
        }
        Relationships: []
      }
      gift_sends: {
        Row: {
          conversation_id: string
          created_at: string
          gift_slug: string
          id: string
          message_id: string | null
          note: string | null
          recipient_id: string
          sender_id: string
        }
        Insert: {
          conversation_id: string
          created_at?: string
          gift_slug: string
          id?: string
          message_id?: string | null
          note?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          gift_slug?: string
          id?: string
          message_id?: string | null
          note?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_sends_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_sends_gift_slug_fkey"
            columns: ["gift_slug"]
            isOneToOne: false
            referencedRelation: "gift_catalog"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "gift_sends_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_weekly_usage: {
        Row: {
          sent_count: number
          updated_at: string
          user_id: string
          week_start: string
        }
        Insert: {
          sent_count?: number
          updated_at?: string
          user_id: string
          week_start: string
        }
        Update: {
          sent_count?: number
          updated_at?: string
          user_id?: string
          week_start?: string
        }
        Relationships: []
      }
      guided_date_progress: {
        Row: {
          completed_at: string
          id: string
          step_key: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          id?: string
          step_key: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          step_key?: string
          user_id?: string
        }
        Relationships: []
      }
      hidden_match_views: {
        Row: {
          created_at: string
          id: string
          kind: string
          target_user_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          target_user_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          target_user_id?: string
          user_id?: string
        }
        Relationships: []
      }
      journey_invites: {
        Row: {
          created_at: string
          from_user_id: string
          id: string
          journey_id: string
          responded_at: string | null
          role_offered: string
          status: string
          to_user_id: string
        }
        Insert: {
          created_at?: string
          from_user_id: string
          id?: string
          journey_id: string
          responded_at?: string | null
          role_offered: string
          status?: string
          to_user_id: string
        }
        Update: {
          created_at?: string
          from_user_id?: string
          id?: string
          journey_id?: string
          responded_at?: string | null
          role_offered?: string
          status?: string
          to_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_invites_journey_id_fkey"
            columns: ["journey_id"]
            isOneToOne: false
            referencedRelation: "journeys"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_logs: {
        Row: {
          activity: string
          created_at: string
          id: string
          journey_id: string
          logged_on: string
          miles: number
          steps: number | null
          user_id: string
        }
        Insert: {
          activity?: string
          created_at?: string
          id?: string
          journey_id: string
          logged_on?: string
          miles: number
          steps?: number | null
          user_id: string
        }
        Update: {
          activity?: string
          created_at?: string
          id?: string
          journey_id?: string
          logged_on?: string
          miles?: number
          steps?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_logs_journey_id_fkey"
            columns: ["journey_id"]
            isOneToOne: false
            referencedRelation: "journeys"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_participants: {
        Row: {
          joined_at: string
          journey_id: string
          role: string
          user_id: string
        }
        Insert: {
          joined_at?: string
          journey_id: string
          role: string
          user_id: string
        }
        Update: {
          joined_at?: string
          journey_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_participants_journey_id_fkey"
            columns: ["journey_id"]
            isOneToOne: false
            referencedRelation: "journeys"
            referencedColumns: ["id"]
          },
        ]
      }
      journeys: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string
          from_city: string
          from_country: string | null
          from_flag: string | null
          id: string
          landmarks: Json
          mode: string
          share_in_chat: boolean
          status: string
          to_city: string
          to_country: string | null
          to_flag: string | null
          total_km: number | null
          total_miles: number
          updated_at: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by: string
          from_city: string
          from_country?: string | null
          from_flag?: string | null
          id?: string
          landmarks?: Json
          mode: string
          share_in_chat?: boolean
          status?: string
          to_city: string
          to_country?: string | null
          to_flag?: string | null
          total_km?: number | null
          total_miles: number
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string
          from_city?: string
          from_country?: string | null
          from_flag?: string | null
          id?: string
          landmarks?: Json
          mode?: string
          share_in_chat?: boolean
          status?: string
          to_city?: string
          to_country?: string | null
          to_flag?: string | null
          total_km?: number | null
          total_miles?: number
          updated_at?: string
        }
        Relationships: []
      }
      location_verifications: {
        Row: {
          created_at: string
          current_country_code: string | null
          device_country_code: string | null
          device_timezone: string | null
          gps_country_code: string | null
          id: string
          ip_country_code: string | null
          match_result: string
          profile_country_code: string | null
          risk_level: string
          selfie_path: string | null
          user_confirmed_traveling: boolean
          user_id: string
          verified_at: string | null
          vpn_suspected: boolean
        }
        Insert: {
          created_at?: string
          current_country_code?: string | null
          device_country_code?: string | null
          device_timezone?: string | null
          gps_country_code?: string | null
          id?: string
          ip_country_code?: string | null
          match_result: string
          profile_country_code?: string | null
          risk_level: string
          selfie_path?: string | null
          user_confirmed_traveling?: boolean
          user_id: string
          verified_at?: string | null
          vpn_suspected?: boolean
        }
        Update: {
          created_at?: string
          current_country_code?: string | null
          device_country_code?: string | null
          device_timezone?: string | null
          gps_country_code?: string | null
          id?: string
          ip_country_code?: string | null
          match_result?: string
          profile_country_code?: string | null
          risk_level?: string
          selfie_path?: string | null
          user_confirmed_traveling?: boolean
          user_id?: string
          verified_at?: string | null
          vpn_suspected?: boolean
        }
        Relationships: []
      }
      match_day3_answers: {
        Row: {
          answer: string
          created_at: string
          id: string
          match_id: string
          user_id: string
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          match_id: string
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          match_id?: string
          user_id?: string
        }
        Relationships: []
      }
      match_intro_prompts: {
        Row: {
          created_at: string
          id: string
          match_id: string
          prompt_1: string | null
          prompt_2: string | null
          prompt_3: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          match_id: string
          prompt_1?: string | null
          prompt_2?: string | null
          prompt_3?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          match_id?: string
          prompt_1?: string | null
          prompt_2?: string | null
          prompt_3?: string | null
          user_id?: string
        }
        Relationships: []
      }
      matches: {
        Row: {
          active_day_count: number
          chemistry_score: number | null
          compatibility_score: number | null
          connection_score: number | null
          created_at: string
          date_unlocked_at: string | null
          id: string
          interaction_count: number | null
          last_active_day: string | null
          matched_user_id: string
          matched_user_interested: boolean | null
          meaningful_interactions: number
          mutual_interest: boolean | null
          passed: boolean
          reveal_celebration_seen_at: string | null
          saved: boolean
          share_matched_consent: boolean | null
          share_unlocked: boolean | null
          share_user_consent: boolean | null
          shared_activity_count: number
          sponsor_preference: string | null
          user_id: string
          user_interested: boolean | null
          veil_lifted_at: string | null
          voice_notes_peer: number
          voice_notes_user: number
        }
        Insert: {
          active_day_count?: number
          chemistry_score?: number | null
          compatibility_score?: number | null
          connection_score?: number | null
          created_at?: string
          date_unlocked_at?: string | null
          id?: string
          interaction_count?: number | null
          last_active_day?: string | null
          matched_user_id: string
          matched_user_interested?: boolean | null
          meaningful_interactions?: number
          mutual_interest?: boolean | null
          passed?: boolean
          reveal_celebration_seen_at?: string | null
          saved?: boolean
          share_matched_consent?: boolean | null
          share_unlocked?: boolean | null
          share_user_consent?: boolean | null
          shared_activity_count?: number
          sponsor_preference?: string | null
          user_id: string
          user_interested?: boolean | null
          veil_lifted_at?: string | null
          voice_notes_peer?: number
          voice_notes_user?: number
        }
        Update: {
          active_day_count?: number
          chemistry_score?: number | null
          compatibility_score?: number | null
          connection_score?: number | null
          created_at?: string
          date_unlocked_at?: string | null
          id?: string
          interaction_count?: number | null
          last_active_day?: string | null
          matched_user_id?: string
          matched_user_interested?: boolean | null
          meaningful_interactions?: number
          mutual_interest?: boolean | null
          passed?: boolean
          reveal_celebration_seen_at?: string | null
          saved?: boolean
          share_matched_consent?: boolean | null
          share_unlocked?: boolean | null
          share_user_consent?: boolean | null
          shared_activity_count?: number
          sponsor_preference?: string | null
          user_id?: string
          user_interested?: boolean | null
          veil_lifted_at?: string | null
          voice_notes_peer?: number
          voice_notes_user?: number
        }
        Relationships: []
      }
      message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: []
      }
      message_reads: {
        Row: {
          message_id: string
          read_at: string
          user_id: string
        }
        Insert: {
          message_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          message_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          delivered_at: string | null
          duration_seconds: number | null
          flagged: boolean | null
          id: string
          media_type: string | null
          media_url: string | null
          message_type: string | null
          sender_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          delivered_at?: string | null
          duration_seconds?: number | null
          flagged?: boolean | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_type?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          delivered_at?: string | null
          duration_seconds?: number | null
          flagged?: boolean | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_type?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_answers: {
        Row: {
          answers: Json
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          answers?: Json
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: Json
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      otp_rate_events: {
        Row: {
          bucket: string
          created_at: string
          id: number
          key_hash: string
        }
        Insert: {
          bucket: string
          created_at?: string
          id?: number
          key_hash: string
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: number
          key_hash?: string
        }
        Relationships: []
      }
      personality_blueprint: {
        Row: {
          attachment_style: string | null
          communication_style: string | null
          conflict_style: string | null
          leadership_style: string | null
          notes: Json
          relationship_style: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          attachment_style?: string | null
          communication_style?: string | null
          conflict_style?: string | null
          leadership_style?: string | null
          notes?: Json
          relationship_style?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          attachment_style?: string | null
          communication_style?: string | null
          conflict_style?: string | null
          leadership_style?: string | null
          notes?: Json
          relationship_style?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_restricted: boolean
          account_restricted_at: string | null
          account_restricted_reason: string | null
          age: number | null
          archetype: string | null
          avatar_generated_at: string | null
          avatar_style: string | null
          avatar_url: string | null
          badge_paid: boolean
          beta_member: boolean
          bio: string | null
          city: string | null
          communication_style: Json | null
          compatibility_score: number | null
          connection_score: number | null
          continent_code: string | null
          country: string | null
          country_code: string | null
          created_at: string
          curiosity_level: number | null
          current_city: string | null
          current_country_code: string | null
          current_country_name: string | null
          daily_message_count: number
          daily_message_reset_at: string
          discovery_mode: string
          discovery_radius_km: number
          emotional_rhythm: Json | null
          first_name: string | null
          game_complete: boolean | null
          gender: string | null
          home_city: string | null
          home_country_code: string | null
          home_country_name: string | null
          id: string
          intention: string | null
          interested_in: string | null
          interests: string[] | null
          journey_health_consent: boolean
          journey_health_consent_at: string | null
          lat_approx: number | null
          lng_approx: number | null
          location_enabled: boolean
          location_mismatch_count: number
          location_privacy: string
          location_risk_score: number
          location_updated_at: string | null
          message_pass_until: string | null
          onboarding_complete: boolean | null
          open_to_international: boolean
          personality_axes: Json
          phone_number: string | null
          phone_verified_at: string | null
          photo_url: string | null
          preferred_language: string | null
          premium_until: string | null
          profile_photo_url: string | null
          readiness_breakdown: Json
          readiness_score: number
          relationship_intent: string | null
          state_region: string | null
          subscription_tier:
            | Database["public"]["Enums"]["subscription_tier"]
            | null
          travel_claimed_country_code: string | null
          travel_expires_at: string | null
          travel_started_at: string | null
          travel_status: string
          travel_verified_at: string | null
          travel_warning_count: number
          trust_level: string
          trust_score: number | null
          updated_at: string
          verified: boolean | null
          verified_country_code: string | null
          verified_phone: string | null
        }
        Insert: {
          account_restricted?: boolean
          account_restricted_at?: string | null
          account_restricted_reason?: string | null
          age?: number | null
          archetype?: string | null
          avatar_generated_at?: string | null
          avatar_style?: string | null
          avatar_url?: string | null
          badge_paid?: boolean
          beta_member?: boolean
          bio?: string | null
          city?: string | null
          communication_style?: Json | null
          compatibility_score?: number | null
          connection_score?: number | null
          continent_code?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          curiosity_level?: number | null
          current_city?: string | null
          current_country_code?: string | null
          current_country_name?: string | null
          daily_message_count?: number
          daily_message_reset_at?: string
          discovery_mode?: string
          discovery_radius_km?: number
          emotional_rhythm?: Json | null
          first_name?: string | null
          game_complete?: boolean | null
          gender?: string | null
          home_city?: string | null
          home_country_code?: string | null
          home_country_name?: string | null
          id: string
          intention?: string | null
          interested_in?: string | null
          interests?: string[] | null
          journey_health_consent?: boolean
          journey_health_consent_at?: string | null
          lat_approx?: number | null
          lng_approx?: number | null
          location_enabled?: boolean
          location_mismatch_count?: number
          location_privacy?: string
          location_risk_score?: number
          location_updated_at?: string | null
          message_pass_until?: string | null
          onboarding_complete?: boolean | null
          open_to_international?: boolean
          personality_axes?: Json
          phone_number?: string | null
          phone_verified_at?: string | null
          photo_url?: string | null
          preferred_language?: string | null
          premium_until?: string | null
          profile_photo_url?: string | null
          readiness_breakdown?: Json
          readiness_score?: number
          relationship_intent?: string | null
          state_region?: string | null
          subscription_tier?:
            | Database["public"]["Enums"]["subscription_tier"]
            | null
          travel_claimed_country_code?: string | null
          travel_expires_at?: string | null
          travel_started_at?: string | null
          travel_status?: string
          travel_verified_at?: string | null
          travel_warning_count?: number
          trust_level?: string
          trust_score?: number | null
          updated_at?: string
          verified?: boolean | null
          verified_country_code?: string | null
          verified_phone?: string | null
        }
        Update: {
          account_restricted?: boolean
          account_restricted_at?: string | null
          account_restricted_reason?: string | null
          age?: number | null
          archetype?: string | null
          avatar_generated_at?: string | null
          avatar_style?: string | null
          avatar_url?: string | null
          badge_paid?: boolean
          beta_member?: boolean
          bio?: string | null
          city?: string | null
          communication_style?: Json | null
          compatibility_score?: number | null
          connection_score?: number | null
          continent_code?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          curiosity_level?: number | null
          current_city?: string | null
          current_country_code?: string | null
          current_country_name?: string | null
          daily_message_count?: number
          daily_message_reset_at?: string
          discovery_mode?: string
          discovery_radius_km?: number
          emotional_rhythm?: Json | null
          first_name?: string | null
          game_complete?: boolean | null
          gender?: string | null
          home_city?: string | null
          home_country_code?: string | null
          home_country_name?: string | null
          id?: string
          intention?: string | null
          interested_in?: string | null
          interests?: string[] | null
          journey_health_consent?: boolean
          journey_health_consent_at?: string | null
          lat_approx?: number | null
          lng_approx?: number | null
          location_enabled?: boolean
          location_mismatch_count?: number
          location_privacy?: string
          location_risk_score?: number
          location_updated_at?: string | null
          message_pass_until?: string | null
          onboarding_complete?: boolean | null
          open_to_international?: boolean
          personality_axes?: Json
          phone_number?: string | null
          phone_verified_at?: string | null
          photo_url?: string | null
          preferred_language?: string | null
          premium_until?: string | null
          profile_photo_url?: string | null
          readiness_breakdown?: Json
          readiness_score?: number
          relationship_intent?: string | null
          state_region?: string | null
          subscription_tier?:
            | Database["public"]["Enums"]["subscription_tier"]
            | null
          travel_claimed_country_code?: string | null
          travel_expires_at?: string | null
          travel_started_at?: string | null
          travel_status?: string
          travel_verified_at?: string | null
          travel_warning_count?: number
          trust_level?: string
          trust_score?: number | null
          updated_at?: string
          verified?: boolean | null
          verified_country_code?: string | null
          verified_phone?: string | null
        }
        Relationships: []
      }
      puzzle_content: {
        Row: {
          answer: string
          created_at: string
          difficulty: number | null
          id: string
          meta: Json | null
          options: Json | null
          prompt: string
          puzzle_type: string
        }
        Insert: {
          answer: string
          created_at?: string
          difficulty?: number | null
          id?: string
          meta?: Json | null
          options?: Json | null
          prompt: string
          puzzle_type: string
        }
        Update: {
          answer?: string
          created_at?: string
          difficulty?: number | null
          id?: string
          meta?: Json | null
          options?: Json | null
          prompt?: string
          puzzle_type?: string
        }
        Relationships: []
      }
      puzzle_scores: {
        Row: {
          id: string
          puzzle_id: string
          score: number
          updated_at: string
          user_id: string
        }
        Insert: {
          id?: string
          puzzle_id: string
          score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          puzzle_id?: string
          score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      puzzles: {
        Row: {
          active: boolean
          answer: string
          category: string
          created_at: string
          difficulty: number
          explanation: string | null
          id: string
          puzzle: string
        }
        Insert: {
          active?: boolean
          answer: string
          category: string
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          puzzle: string
        }
        Update: {
          active?: boolean
          answer?: string
          category?: string
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          puzzle?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          description: string | null
          id: string
          reason: string
          reported_user_id: string
          reporter_id: string
          status: Database["public"]["Enums"]["report_status"] | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          reason: string
          reported_user_id: string
          reporter_id: string
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          reason?: string
          reported_user_id?: string
          reporter_id?: string
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Relationships: []
      }
      saved_profiles: {
        Row: {
          created_at: string
          id: string
          target_user_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          target_user_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          target_user_id?: string
          user_id?: string
        }
        Relationships: []
      }
      shared_contacts: {
        Row: {
          created_at: string
          id: string
          instagram: string | null
          matched_user_id: string
          phone: string | null
          telegram: string | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          instagram?: string | null
          matched_user_id: string
          phone?: string | null
          telegram?: string | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          instagram?: string | null
          matched_user_id?: string
          phone?: string | null
          telegram?: string | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      spark_answers: {
        Row: {
          answer: string
          category: string
          created_at: string
          id: string
          question: string
          user_id: string
        }
        Insert: {
          answer: string
          category: string
          created_at?: string
          id?: string
          question: string
          user_id: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          id?: string
          question?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string | null
          product_id: string | null
          status: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          tier: Database["public"]["Enums"]["subscription_tier"] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string | null
          product_id?: string | null
          status?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: Database["public"]["Enums"]["subscription_tier"] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string | null
          product_id?: string | null
          status?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: Database["public"]["Enums"]["subscription_tier"] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      thoughts: {
        Row: {
          content: string
          created_at: string
          delivered_as_message_id: string | null
          id: string
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        Insert: {
          content: string
          created_at?: string
          delivered_as_message_id?: string | null
          id?: string
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          delivered_as_message_id?: string | null
          id?: string
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          description: string | null
          environment: string
          id: string
          kind: string
          price_id: string | null
          status: string
          stripe_invoice_id: string | null
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          stripe_subscription_id: string | null
          user_id: string
        }
        Insert: {
          amount_cents: number
          created_at?: string
          currency?: string
          description?: string | null
          environment?: string
          id?: string
          kind: string
          price_id?: string | null
          status: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          user_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          description?: string | null
          environment?: string
          id?: string
          kind?: string
          price_id?: string | null
          status?: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      typing_indicators: {
        Row: {
          conversation_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          conversation_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          id: string
          user_id: string
        }
        Insert: {
          badge_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      values_challenge_progress: {
        Row: {
          category: string
          completion_count: number
          id: string
          last_completed_at: string
          user_id: string
        }
        Insert: {
          category: string
          completion_count?: number
          id?: string
          last_completed_at?: string
          user_id: string
        }
        Update: {
          category?: string
          completion_count?: number
          id?: string
          last_completed_at?: string
          user_id?: string
        }
        Relationships: []
      }
      verification_payments: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          environment: string
          id: string
          status: string
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          amount_cents: number
          created_at?: string
          currency?: string
          environment?: string
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          environment?: string
          id?: string
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      verification_requests: {
        Row: {
          country: string | null
          created_at: string
          date_of_birth: string | null
          id: string
          id_back_url: string | null
          id_front_url: string | null
          id_type: string | null
          legal_first_name: string | null
          legal_last_name: string | null
          profile_photo_url: string | null
          reviewed_at: string | null
          reviewer_notes: string | null
          selfie_url: string | null
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          id?: string
          id_back_url?: string | null
          id_front_url?: string | null
          id_type?: string | null
          legal_first_name?: string | null
          legal_last_name?: string | null
          profile_photo_url?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          selfie_url?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          id?: string
          id_back_url?: string | null
          id_front_url?: string | null
          id_type?: string | null
          legal_first_name?: string | null
          legal_last_name?: string | null
          profile_photo_url?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          selfie_url?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_prompts: {
        Row: {
          audio_url: string
          created_at: string
          duration_seconds: number | null
          id: string
          prompt: string
          user_id: string
        }
        Insert: {
          audio_url: string
          created_at?: string
          duration_seconds?: number | null
          id?: string
          prompt: string
          user_id: string
        }
        Update: {
          audio_url?: string
          created_at?: string
          duration_seconds?: number | null
          id?: string
          prompt?: string
          user_id?: string
        }
        Relationships: []
      }
      waitlist: {
        Row: {
          approved_at: string | null
          country: string | null
          created_at: string
          email: string
          first_name: string | null
          gender: string | null
          id: string
          relationship_goal: string | null
          reviewed_at: string | null
          reviewer_notes: string | null
          source: string | null
          status: string
        }
        Insert: {
          approved_at?: string | null
          country?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          gender?: string | null
          id?: string
          relationship_goal?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          source?: string | null
          status?: string
        }
        Update: {
          approved_at?: string | null
          country?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          gender?: string | null
          id?: string
          relationship_goal?: string | null
          reviewed_at?: string | null
          reviewer_notes?: string | null
          source?: string | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      puzzle_content_public: {
        Row: {
          created_at: string | null
          difficulty: number | null
          id: string | null
          meta: Json | null
          options: Json | null
          prompt: string | null
          puzzle_type: string | null
        }
        Insert: {
          created_at?: string | null
          difficulty?: number | null
          id?: string | null
          meta?: Json | null
          options?: Json | null
          prompt?: string | null
          puzzle_type?: string | null
        }
        Update: {
          created_at?: string | null
          difficulty?: number | null
          id?: string | null
          meta?: Json | null
          options?: Json | null
          prompt?: string | null
          puzzle_type?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      admin_failure_stats: {
        Args: { _hours?: number }
        Returns: {
          category: string
          count: number
          last_at: string
          severity: string
        }[]
      }
      admin_list_trust_profiles: {
        Args: never
        Returns: {
          account_restricted: boolean
          current_country_code: string
          first_name: string
          home_country_code: string
          id: string
          location_mismatch_count: number
          location_risk_score: number
          travel_expires_at: string
          travel_status: string
          travel_warning_count: number
          trust_level: string
          verified: boolean
          verified_country_code: string
        }[]
      }
      admin_monetization_stats: {
        Args: never
        Returns: {
          active_message_passes: number
          active_premium_subs: number
          daily_passes_today: number
          messages_today: number
          verified_badges: number
        }[]
      }
      can_share_contacts: { Args: { _a: string; _b: string }; Returns: boolean }
      check_ai_rate_limit: {
        Args: { _feature: string; _uid: string }
        Returns: {
          allowed: boolean
          daily_limit: number
          remaining: number
          tier: string
          used: number
        }[]
      }
      check_email_cooldown: { Args: { _email: string }; Returns: string }
      check_puzzle: {
        Args: { _id: string; _pick: string }
        Returns: {
          answer: string
          correct: boolean
          explanation: string
        }[]
      }
      compute_compatibility: {
        Args: { _a: string; _b: string }
        Returns: {
          communication: number
          friction: string[]
          goals: number
          lifestyle: number
          overall: number
          strengths: string[]
          values_score: number
        }[]
      }
      compute_readiness_score: { Args: { _uid: string }; Returns: number }
      compute_why_we_match: {
        Args: { _a: string; _b: string }
        Returns: {
          challenges: string[]
          communication_dynamics: string
          complementary_score: number
          growth_opportunities: string[]
          shared_values: string[]
          similarity_score: number
          strengths: string[]
        }[]
      }
      consent_share_contact: {
        Args: { _match_user: string }
        Returns: {
          unlocked: boolean
        }[]
      }
      consume_otp_rate_limit: {
        Args: {
          _bucket: string
          _key_hash: string
          _max_count: number
          _window_seconds: number
        }
        Returns: Json
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      discover_hidden_matches: {
        Args: { _limit?: number }
        Returns: {
          age: number
          archetype: string
          bio: string
          city: string
          complementary_score: number
          country: string
          first_name: string
          growth_opportunities: string[]
          id: string
          photo_url: string
          shared_values: string[]
          similarity_score: number
        }[]
      }
      discover_profiles: {
        Args: {
          _age_max?: number
          _age_min?: number
          _country?: string
          _intent?: string
          _language?: string
          _limit?: number
          _nearby_only?: boolean
          _radius_km?: number
        }
        Returns: {
          age: number
          archetype: string
          bio: string
          city: string
          compatibility_score: number
          country: string
          curiosity_level: number
          distance_km: number
          emotional_rhythm: Json
          first_name: string
          gender: string
          id: string
          intention: string
          interested_in: string
          lat_approx: number
          lng_approx: number
          location_enabled: boolean
          location_privacy: string
          photo_url: string
          preferred_language: string
          relationship_intent: string
          strengths: string[]
          verified: boolean
        }[]
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      fn_is_meaningful_text: { Args: { _content: string }; Returns: boolean }
      get_ai_tier: { Args: { _uid: string }; Returns: string }
      get_effective_message_limit: { Args: { _uid: string }; Returns: number }
      get_message_quota: {
        Args: { _uid?: string }
        Returns: {
          daily_limit: number
          message_pass_until: string
          premium_until: string
          remaining: number
          resets_at: string
          unlimited: boolean
          used: number
        }[]
      }
      get_my_profile_extras: {
        Args: never
        Returns: {
          account_restricted_at: string
          account_restricted_reason: string
          location_mismatch_count: number
          location_risk_score: number
          subscription_tier: Database["public"]["Enums"]["subscription_tier"]
          trust_score: number
        }[]
      }
      get_pending_likes_count: { Args: never; Returns: number }
      get_public_match_profile: {
        Args: { _target: string }
        Returns: {
          age: number
          archetype: string
          avatar_url: string
          bio: string
          city: string
          country: string
          curiosity_level: number
          emotional_rhythm: Json
          first_name: string
          gender: string
          id: string
          intention: string
          interested_in: string
          location_enabled: boolean
          location_privacy: string
          photo_url: string
          preferred_language: string
          relationship_intent: string
          verified: boolean
        }[]
      }
      get_public_match_profiles: {
        Args: { _targets: string[] }
        Returns: {
          age: number
          archetype: string
          avatar_url: string
          bio: string
          city: string
          country: string
          curiosity_level: number
          emotional_rhythm: Json
          first_name: string
          gender: string
          id: string
          intention: string
          interested_in: string
          interests: string[]
          location_enabled: boolean
          location_privacy: string
          photo_url: string
          preferred_language: string
          profile_photo_url: string
          relationship_intent: string
          updated_at: string
          verified: boolean
        }[]
      }
      get_puzzle_round: {
        Args: { _category: string; _limit?: number }
        Returns: {
          category: string
          difficulty: number
          id: string
          options: Json
          puzzle: string
        }[]
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_email_approved: { Args: { _email: string }; Returns: boolean }
      is_email_in_cooldown: { Args: { _email: string }; Returns: boolean }
      is_journey_participant: {
        Args: { _journey_id: string; _user_id: string }
        Returns: boolean
      }
      like_profile: {
        Args: { _target: string }
        Returns: {
          conversation_id: string
          match_id: string
          mutual: boolean
        }[]
      }
      log_deletion_attempt: {
        Args: { _email: string; _outcome: string; _provider: string }
        Returns: undefined
      }
      mark_reveal_celebration_seen: {
        Args: { _peer: string }
        Returns: undefined
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      pass_profile: { Args: { _target: string }; Returns: undefined }
      profile_axes: { Args: { _uid: string }; Returns: Json }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      reveal_recheck_pair: {
        Args: { _a: string; _b: string }
        Returns: undefined
      }
      send_thought: {
        Args: { _content: string; _target: string }
        Returns: {
          conversation_id: string
          mutual: boolean
          thought_id: string
        }[]
      }
      set_sponsor_preference: {
        Args: { _peer: string; _pref: string }
        Returns: undefined
      }
      set_user_travel_mode: {
        Args: {
          _current_country_code: string
          _current_country_name: string
          _travelling: boolean
        }
        Returns: undefined
      }
      start_verified_travel: {
        Args: {
          _claimed_country_code: string
          _claimed_country_name: string
          _device_country_code: string
          _device_timezone: string
          _gps_country_code: string
          _ip_country_code: string
        }
        Returns: Json
      }
      user_has_unlimited_messaging: { Args: { _uid: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      report_status: "pending" | "reviewing" | "resolved" | "dismissed"
      subscription_tier: "free" | "unveil_plus" | "unveil_black"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
      report_status: ["pending", "reviewing", "resolved", "dismissed"],
      subscription_tier: ["free", "unveil_plus", "unveil_black"],
    },
  },
} as const
