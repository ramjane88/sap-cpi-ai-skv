import dynamic from 'next/dynamic'
import { useState, useRef } from 'react'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

export default function Home(){
  const [mode,setMode] = useState('iflow');
  const [prompt,setPrompt] = useState('');
  const [loading,setLoading] = useState(false);
  const [result,setResult] = useState('');
  const [error,setError] = useState('');
  const editorRef = useRef(null);

  function handleEditorMount(editor, monaco) {
    editorRef.current = editor;
  }

  async function generate(e){
    e?.preventDefault();
    setLoading(true); setResult(''); setError('');
    try{
      const res = await fetch('/api/generate/'+(mode==='groovy'?'groovy':'iflow'), {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if(data.error) setError(data.error);
      else setResult(data.output || data.warning || '');
    }catch(err){
      setError(err.message);
    } finally { setLoading(false); }
  }

  function copyOutput(){
    const text = editorRef.current ? editorRef.current.getValue() : result;
    navigator.clipboard.writeText(text || '');
  }

  function downloadOutput(){
    const text = editorRef.current ? editorRef.current.getValue() : result;
    const blob = new Blob([text||''],{type:'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = mode==='groovy'?'generated.groovy':'iflow.xml';
    a.click(); URL.revokeObjectURL(url);
  }

  const language = mode==='groovy' ? 'groovy' : 'xml';

  return (
    <div className="container">
      <div className="card">
        <div className="topbar">
          <div className="brand">
            <div style={{width:48,height:48,background:'#042433',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>SKV</div>
            <div>
              <h1>SAP CPI AI — SKV</h1>
              <div className="credit">Built by Sandeep Kumar Vattipally</div>
            </div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:12,color:'#9fb3c8'}}>Enterprise-ready • iFlow + Groovy + Debug</div>
            <div style={{fontSize:12,color:'#9fb3c8'}}>Deploy: Vercel | CI: GitHub Actions</div>
          </div>
        </div>

        <form onSubmit={generate}>
          <label style={{display:'block',marginBottom:8}}>Mode</label>
          <div className="modes">
            <button type="button" className={'modeBtn '+(mode==='iflow'?'active':'')} onClick={()=>setMode('iflow')}>iFlow</button>
            <button type="button" className={'modeBtn '+(mode==='groovy'?'active':'')} onClick={()=>setMode('groovy')}>Groovy</button>
            <button type="button" className={'modeBtn '+(mode==='debug'?'active':'')} onClick={()=>setMode('debug')}>Debug Trace</button>
          </div>

          <label style={{display:'block',marginTop:12}}>Prompt</label>
          <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={mode==='iflow'? 'E.g., "Create iFlow to accept JSON orders, transform to XML, call downstream HTTP endpoint with OAuth."':'E.g., "Groovy: JSON->XML convert, set CamelHttpMethod POST, throw if missing orderLines."'} />

          <div style={{marginTop:12,display:'flex',gap:8}}>
            <button type="submit" disabled={loading}>{loading? 'Generating...':'Generate'}</button>
            <button type="button" onClick={copyOutput}>Copy</button>
            <button type="button" onClick={downloadOutput}>Download</button>
          </div>
        </form>

        <h3 style={{marginTop:18}}>Output</h3>
        <div style={{height:420, borderRadius:8, overflow:'hidden', border:'1px solid #122033'}}>
          <MonacoEditor
            height="420px"
            defaultLanguage={language}
            language={language}
            defaultValue={result || '// result will appear here'}
            value={result}
            theme="vs-dark"
            onMount={handleEditorMount}
            options={{
              minimap:{enabled:false},
              fontSize:12,
              automaticLayout:true,
            }}
          />
        </div>

        <div style={{marginTop:12,fontSize:12,color:'#99afc4'}}>Product: SAP CPI AI — SKV • Creator: Sandeep Kumar Vattipally</div>
      </div>
    </div>
  )
}
