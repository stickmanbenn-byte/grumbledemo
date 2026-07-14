const fs = require('fs');
const path = require('path');

const slicedDir = 'E:\\grumble\\assets\\sliced';
const htmlFile = 'E:\\grumble\\debug_sliced.html';

try {
  const files = fs.readdirSync(slicedDir).filter(f => f.endsWith('.png'));
  console.log(`Found ${files.length} sliced files.`);

  let html = `<!DOCTYPE html>
<html>
<head>
  <title>Debug Sliced Assets</title>
  <style>
    body {
      background: #f0f0f0;
      font-family: sans-serif;
      padding: 20px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }
    .card {
      background: white;
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 8px;
      text-align: center;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.05);
    }
    .card img {
      max-width: 100%;
      max-height: 150px;
      object-fit: contain;
      background: #eee;
      border-radius: 4px;
    }
    .card p {
      font-size: 12px;
      word-break: break-all;
      margin-top: 8px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>Grumble Sliced Assets Debugger (${files.length} files)</h1>
  <div class="grid">
  `;

  files.forEach(f => {
    html += `
    <div class="card">
      <img src="assets/sliced/${f}">
      <p>${f}</p>
    </div>`;
  });

  html += `
  </div>
</body>
</html>`;

  fs.writeFileSync(htmlFile, html);
  console.log(`Successfully wrote debug_sliced.html with ${files.length} items.`);
} catch (err) {
  console.error('Failed to create debug page:', err);
}
