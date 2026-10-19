'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const pkg = require('../package.json');
const folder = path.resolve(__dirname, '../../outputs/vsix');
const expected = path.join(folder, `${pkg.name}-${pkg.version}.vsix`);
const files = process.argv.slice(2);
if (!files.length) files.push(expected);
for (const file of files) {
  if (path.resolve(file) !== expected) throw new Error('VSIX must use the shared directory and package-name/version filename: ' + expected);
  const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  const line = `${hash}  ${path.basename(file)}\n`;
  fs.writeFileSync(file + '.sha256', line);
  process.stdout.write(line);
}
