import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ggbvsrdvtykpqnqpungt.supabase.co"
const supabaseAnonKey = "sb_publishable_-PBdp9akRdtSj4L1cXK9_A_VG8jPMyv"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)