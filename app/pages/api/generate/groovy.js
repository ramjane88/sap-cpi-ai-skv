import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM = `You are CPIDevAgent - an expert SAP CPI developer. Output ONLY a single Groovy file implementing def Message processData(Message message). Include imports and minimal test stub. No extra commentary.`;

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error:'Method not allowed' });
  const { prompt } = req.body || {};
  if(!prompt || prompt.trim().length < 3) return res.status(400).json({ error:'Prompt required' });
  try{
    const messages = [
      { role:'system', content: SYSTEM },
      { role:'user', content: prompt }
    ];
    const r = await client.chat.completions.create({
      model: process.env.LLM_MODEL || 'gpt-4o-mini',
      messages,
      max_tokens: 1200,
      temperature: 0.2
    });
    const output = r.choices?.[0]?.message?.content?.trim() ?? '';
    res.status(200).json({ output });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: err.message || String(err) });
  }
}
