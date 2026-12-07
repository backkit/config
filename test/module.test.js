const assert = require('node:assert/strict');
const test = require('node:test');

test('loads YAML and interpolates environment values', t => {
  const fs = require('node:fs');
  const dir = fs.mkdtempSync('/tmp/backkit-config-');
  const previous = process.cwd();
  process.chdir(dir);
  t.after(() => {process.chdir(previous); fs.rmSync(dir, {recursive: true, force: true});});
  process.env.BACKKIT_TEST_SETTING = 'works';
  fs.mkdirSync('config');
  fs.writeFileSync('config/my-service.yml', 'name: "{{ENV.BACKKIT_TEST_SETTING}}"');
  assert.deepEqual(new (require('..'))({logger: {info() {}}}).get('myService'), {name: 'works'});
});
