
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

export const supabase = createClient(
  'PASTE_SUPABASE_URL',
  'PASTE_SUPABASE_ANON_KEY'
)

export async function signUp(email,password){
 return await supabase.auth.signUp({ email, password })
}
export async function signIn(email,password){
 return await supabase.auth.signInWithPassword({ email, password })
}
export async function signOut(){
 return await supabase.auth.signOut()
}
export async function resetPassword(email){
 return await supabase.auth.resetPasswordForEmail(email)
}
