import { createClient, User } from '@supabase/supabase-js';
import { StudentProgress } from '../types/chemistry';

const SUPABASE_URL = 'https://zhkvvxrntbeyensfxykk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8YdN8Bkw9bV5W8BYinbtCw_P-QeX8Fz';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Google ilə daxil olmaq funksiyası (Google Sign-In)
export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
    },
  });
  if (error) {
    console.error('Google ilə giriş xətası:', error.message);
    throw error;
  }
}

// Hesabdan çıxış funksiyası
export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Çıxış xətası:', error.message);
    throw error;
  }
}

// Şagirdin nəticələrini Supabase buludundan oxumaq
export async function fetchProgressFromCloud(userId: string): Promise<StudentProgress | null> {
  try {
    const { data, error } = await supabase
      .from('student_progress')
      .select('progress_data')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.warn('Buluddan məlumat oxunarkən xəta:', error.message);
      return null;
    }

    if (data && data.progress_data) {
      return data.progress_data as StudentProgress;
    }
  } catch (err) {
    console.warn('Bulud məlumatı yüklənmədi:', err);
  }
  return null;
}

// Şagirdin nəticələrini Supabase buludunda yadda saxlamaq
export async function saveProgressToCloud(user: User, progress: StudentProgress): Promise<void> {
  try {
    const { error } = await supabase.from('student_progress').upsert({
      user_id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Tələbə',
      avatar_url: user.user_metadata?.avatar_url || '',
      progress_data: progress,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      console.warn('Buludda yadda saxlanarkən xəta:', error.message);
    }
  } catch (err) {
    console.warn('Buluda yazılmadı:', err);
  }
}
