import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM = `You are CPIDevAgent - produce ONLY a valid SAP CPI iFlow XML file. Include IntegrationFlow, Process steps, GroovyScript references, and Resources as needed. Output only XML.`;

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
      max_tokens: 1600,
      temperature: 0.15
    });
    let xml = r.choices?.[0]?.message?.content?.trim() ?? '';
    xml = xml.replace(/^```(?:xml)?\n/, '').replace(/\n```$/, '');
    res.status(200).json({ output: xml });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: err.message || String(err) });
  }
}
