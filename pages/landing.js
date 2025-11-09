import Head from 'next/head'
export default function Landing(){
  return (
    <>
      <Head>
        <title>SAP CPI AI — SKV · iFlow & Groovy Generator</title>
        <meta name="description" content="SAP CPI AI — SKV by Sandeep Kumar Vattipally. Generate iFlows, Groovy scripts, debug CPI traces and deploy faster. The AI agent for SAP Cloud Integration." />
        <meta property="og:title" content="SAP CPI AI — SKV" />
        <meta property="og:description" content="Generate iFlows, Groovy scripts, debug CPI traces and deploy faster. Built by Sandeep Kumar Vattipally." />
        <meta property="og:image" content="/social.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SAP CPI AI — SKV" />
        <meta name="twitter:description" content="AI agent for SAP Cloud Integration — iFlow generation, Groovy scripts, trace debugging, CI integration." />
      </Head>
      <main style={{maxWidth:980, margin:'40px auto', padding:24}}>
        <section style={{display:'flex',gap:24,alignItems:'center'}}>
          <div style={{width:120}}>
            <img src="/logo.svg" alt="SAP CPI AI — SKV" style={{width:'100%'}}/>
          </div>
          <div>
            <h1 style={{margin:0}}>SAP CPI AI — SKV</h1>
            <p style={{color:'#9fb3c8', marginTop:6}}>Built by <strong>Sandeep Kumar Vattipally</strong></p>
            <p style={{fontSize:18, lineHeight:1.4, marginTop:12}}>
              The world's first AI Agent for SAP Cloud Integration — design iFlows from plain language, generate production-ready Groovy scripts, debug runtime traces, create PRs and deploy with confidence.
            </p>
            <div style={{marginTop:18, display:'flex', gap:12}}>
              <a href="/"><button style={{padding:'10px 16px', background:'#0ea5e9', color:'#021025', border:'none', borderRadius:8}}>Try the Demo</button></a>
              <a href="#contact"><button style={{padding:'10px 16px', background:'transparent', color:'#9fb3c8', border:'1px solid #1f2a44', borderRadius:8}}>Contact Sales</button></a>
            </div>
          </div>
        </section>

        <section style={{marginTop:36}}>
          <h2>Why SKV for SAP CPI?</h2>
          <ul>
            <li>Natural language → Valid iFlow XML and Groovy generation.</li>
            <li>Runtime trace analysis that suggests code patches and unit tests.</li>
            <li>One-click GitHub PR creation and CPI deploy workflows.</li>
            <li>Enterprise-grade security, on-premise option, and audit logs.</li>
          </ul>
        </section>

        <section style={{marginTop:28}}>
          <h2>Get early access</h2>
          <p>Deploy the demo to your account or request a private trial for enterprise integration.</p>
          <div style={{marginTop:12}}>
            <a href="mailto:sandeep@example.com?subject=SKV%20Early%20Access"><button style={{padding:'10px 16px', background:'#2563eb', color:'#fff', borderRadius:8}}>Request Trial</button></a>
          </div>
        </section>

        <footer id="contact" style={{marginTop:40, borderTop:'1px solid #122033', paddingTop:18, color:'#94a3b8'}}>
          <div>© {new Date().getFullYear()} SAP CPI AI — SKV</div>
          <div>Founder: Sandeep Kumar Vattipally</div>
        </footer>
      </main>
    </>
  )
}
