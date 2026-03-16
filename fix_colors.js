import fs from 'fs';

let content = fs.readFileSync('index.html', 'utf8');

// Rename variables
content = content.replace(/--color-purple-mid/g, '--color-brand-mid');
content = content.replace(/--color-purple-soft/g, '--color-brand-soft');
content = content.replace(/--color-purple-glow/g, '--color-brand-glow');
content = content.replace(/--color-purple/g, '--color-brand');
content = content.replace(/--shadow-purple/g, '--shadow-brand');

// Fix variable values in :root
content = content.replace(/--color-brand: #7B2FBE;/g, '--color-brand: #000000;');
content = content.replace(/--color-brand-mid: #A855F7;/g, '--color-brand-mid: #3A3A3C;');
content = content.replace(/--color-brand-soft: #E9D5FF;/g, '--color-brand-soft: #E5E5EA;');
content = content.replace(/--color-brand-glow: rgba\(168, 85, 247, 0\.25\);/g, '--color-brand-glow: rgba(0, 0, 0, 0.15);');
content = content.replace(/--shadow-brand: 0 0 40px rgba\(123, 47, 190, 0\.25\), 0 0 80px rgba\(168, 85, 247, 0\.12\);/g, '--shadow-brand: 0 0 40px rgba(0, 0, 0, 0.15), 0 0 80px rgba(0, 0, 0, 0.08);');

// Replace specific hardcoded gradients and comments
content = content.replace(/rgba\(168, 85, 247, 0\.08\)/g, 'rgba(0, 0, 0, 0.05)');
content = content.replace(/rgba\(168, 85, 247, 0\.15\)/g, 'rgba(0, 0, 0, 0.1)'); // For the blob
content = content.replace(/MalcomOne Purple/g, 'MalcomOne Monochromatic');
content = content.replace(/Subtle purple/g, 'Subtle black');
content = content.replace(/light purple/g, 'light black');

fs.writeFileSync('index.html', content);
console.log("Replaced all purple with black/gray variants!");
