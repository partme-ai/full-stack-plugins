// Keep the original Node command and receipt contract. The source skill owns DOM checks.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const script = path.join(root, 'skills/ui-design-preview/assets/device-preview/frontend/verify_antd.py');
const output = path.resolve(process.env.PREVIEW_EVIDENCE_DIR || path.join(root, 'dist/preview-evidence'));
const python = process.env.PYTHON_EXECUTABLE || (process.platform === 'win32' ? 'python' : 'python3');
fs.mkdirSync(output, { recursive: true });
const run = fs.mkdtempSync(path.join(output, 'run-'));
const receipt = path.join(output, 'receipt.json');
function record(result, data = {}) {
  fs.writeFileSync(receipt, JSON.stringify({
    result, scope: 'Bundled preview example only', output: run, ...data
  }, null, 2) + '\n');
}
record('PENDING');
try {
  const proc = spawnSync(python, ['-B', script, '--output', run], { stdio: 'inherit' });
  if (proc.error) throw proc.error;
  if (proc.status !== 0) throw Error('Preview failed. Check Python Playwright and browser selection.');
  const data = JSON.parse(fs.readFileSync(path.join(run, 'verification.json'), 'utf8'));
  if (data.passed !== true || data.scene_theme_pairs !== 56 ||
      data.standalone.join() !== '390x884,768x1024,1280x1024' ||
      data.page_errors.length || data.missing_resources.length) throw Error('Incomplete preview');
  for (const view of ['phone', 'pad', 'desktop']) {
    if (!fs.statSync(path.join(run, view + '.png')).size) throw Error('Missing screenshot: ' + view);
  }
  record('PASS', data);
  console.log(receipt);
} catch (error) {
  record('FAIL');
  console.error(error.message);
  process.exitCode = 1;
}
