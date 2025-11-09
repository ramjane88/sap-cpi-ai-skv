import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM = `You are CPIDevAgent, an expert SAP CPI runtime diagnostician. When provided a CPI message trace or error log, return a JSON object with fields: summary (3-line), probable_causes (list), suggested_fixes (list), patch (a minimal code/config patch as a string), tests (array of test stubs). Output only valid JSON.`;

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { trace } = req.body || {};
  if(!trace || trace.trim().length < 10) return res.status(400).json({ error: 'Trace required' });
  try{
    const messages = [
      { role: 'system', content: SYSTEM },
      { role: 'user', content: trace }
    ];
    const r = await client.chat.completions.create({
      model: process.env.LLM_MODEL || 'gpt-4o-mini',
      messages,
      max_tokens: 800,
      temperature: 0.0
    });
    const raw = r.choices?.[0]?.message?.content?.trim() ?? '';
    // Attempt to parse JSON; if LLM returns plain text, wrap it
    try{
      const parsed = JSON.parse(raw);
      return res.status(200).json({ output: parsed });
    }catch(e){
      return res.status(200).json({ outputRaw: raw });
    }
  }catch(err){
    console.error(err);
    res.status(500).json({ error: err.message || String(err) });
  }
}
