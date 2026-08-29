import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { User } from '../types';
import { Session } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  profile: User | null;
  isLoading: boolean;
  initialize: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  session: null,
  profile: null,
  isLoading: true,
  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();
          
        set({ session, profile: profile as User, isLoading: false });
      } else {
        set({ session: null, profile: null, isLoading: false });
      }

      // Listen for auth changes
      supabase.auth.onAuthStateChange(async (event, currentSession) => {
        if (currentSession) {
          const { data: profile } = await supabase
            .from('users')
            .select('*')
            .eq('id', currentSession.user.id)
            .single();
          set({ session: currentSession, profile: profile as User, isLoading: false });
        } else {
          set({ session: null, profile: null, isLoading: false });
        }
      });
    } catch (error) {
      console.error('Auth initialization error:', error);
      set({ session: null, profile: null, isLoading: false });
    }
  },
  signOut: async () => {
    await supabase.auth.signOut();
    set({ session: null, profile: null });
  },
}));
