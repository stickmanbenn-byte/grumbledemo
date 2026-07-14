const fs = require('fs');
const path = require('path');

const slicedDir = 'E:\\grumble\\assets\\sliced';

try {
  const files = fs.readdirSync(slicedDir);
  const groups = {};
  files.forEach(f => {
    // Prefix is everything before the last hyphen or the whole filename if no hyphen
    const hyphenIdx = f.lastIndexOf('-');
    const prefix = hyphenIdx !== -1 ? f.substring(0, hyphenIdx) : f.replace('.png', '');
    groups[prefix] = (groups[prefix] || 0) + 1;
  });

  console.log('Sliced Files Breakdown:');
  for (const [prefix, count] of Object.entries(groups)) {
    console.log(`- ${prefix}: ${count} files`);
  }
} catch (err) {
  console.error(err);
}
