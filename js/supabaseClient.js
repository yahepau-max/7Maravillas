// Inicialización de Supabase para el frontend
// Usa el CDN de supabase-js v2 en las páginas que necesiten conexión

const SUPABASE_URL = 'https://kolndqzxxcnhwcnuacvt.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvbG5kcXp4eGNuaHdjbnVhY3Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzMjE0MTMsImV4cCI6MjA4MDg5NzQxM30.VKBKjwgLb17pYIF3Z4pNcsvawNmrA_Sx9OX671Pv-Uk';

if (!window.supabase) {
  console.error('supabase-js no está cargado. Asegúrate de incluir el script CDN antes de supabaseClient.js');
}

const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

window.supabaseClient = supabaseClient;
