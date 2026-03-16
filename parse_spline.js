import fs from 'fs';
fetch('https://unpkg.com/@splinetool/viewer@1.9.59/build/spline-viewer.js')
  .then(res => res.text())
  .then(text => {
    fs.writeFileSync('spline-source.js', text);
  });
