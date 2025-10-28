import { createClient } from '@supabase/supabase-js'
 
const SUPABASS_URL = process.env.REACT_SUPABASS_URL
const REACT_SUPABASE_KEY = process.env.REACT_SUPABASE_KEY
 
export const supabase = createClient(supabaseUrl, supabaseKey)
 