import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jybkpksmrxnvdmewixdl.supabase.co";
const supabaseAnonKey = "sb_publishable__iaLC1zvfTaFDY6-c7iT9A_ZtkRhT9K";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
