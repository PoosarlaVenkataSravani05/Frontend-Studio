import React, { useState, useEffect } from "react";
import "../components/Editor.css";

function CodeEditor() {

  const [html, setHtml] = useState("");
  const [css, setCss] = useState("");
  const [js, setJs] = useState("");
  const [srcDoc, setSrcDoc] = useState("");

  useEffect(() => {

    const timeout = setTimeout(() => {

      setSrcDoc(`
        <html>
          <style>${css}</style>
          <body>
            ${html}
            <script>${js}</script>
          </body>
        </html>
      `);

    }, 300);

    return () => clearTimeout(timeout);

  }, [html, css, js]);

  return (
    <div className="container">

<h2>Frontend Studio Editor</h2>

<div className="editor-container">

<div className="editor-box">
<h3>HTML</h3>
<textarea value={html} onChange={(e)=>setHtml(e.target.value)} />
</div>

<div className="editor-box">
<h3>CSS</h3>
<textarea value={css} onChange={(e)=>setCss(e.target.value)} />
</div>

<div className="editor-box">
<h3>JavaScript</h3>
<textarea value={js} onChange={(e)=>setJs(e.target.value)} />
</div>

</div>

<h3>Live Preview</h3>

<iframe srcDoc={srcDoc} title="preview" sandbox="allow-scripts"/>

</div>
  );
}

export default CodeEditor;