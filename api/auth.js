export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    
    const SUPABASE_URL = "https://dcvuoyzeotsprvhijiyk.supabase.co"; 
    const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRjdnVveXplb3RzcHJ2aGlqaXlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNjE4MDcsImV4cCI6MjExMjczNzgwN30.3WhxPw0p5YrM08O_Nmx0nZrBE_-Emxzs4JgWJOufO-M";

    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/web_config?select=*`, {
            headers: { "apikey": SUPABASE_KEY, "Authorization": `Bearer ${SUPABASE_KEY}` }
        });
        
        const data = await response.json();
        return res.status(200).json({ debug_data: data });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
