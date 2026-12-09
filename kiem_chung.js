'use strict';
const path = require('path');
const { spawnSync } = require('child_process');

const checks = [
  {
    name: 'npm test đạt 4/4 test cũ',
    cmd: 'npm test',
    expect: (out, code) => code === 0 && /pass 4/.test(out) && /fail 0/.test(out),
  },
  {
    name: 'Lệnh cũ: báo cáo riêng Nam vẫn có - Gửi báo cáo tuần · Nam · 09/12',
    cmd: 'node src/app.js 2026-12-11 Nam',
    expect: (out, code) => code === 0 && out.includes('- Gửi báo cáo tuần · Nam · 09/12'),
  },
  {
    name: 'Lệnh cũ: báo cáo tuần giữ nguyên phần đầu (Quá hạn: 4 và - Chuẩn bị demo · Bình · 14/12)',
    cmd: 'node src/app.js 2026-12-11',
    expect: (out, code) => code === 0 && out.includes('Quá hạn: 4') && out.includes('- Chuẩn bị demo · Bình · 14/12'),
  },
  {
    name: 'Mới: báo cáo tuần có mục Việc đã xong: ở cuối kèm - Duyệt giao diện · Hà · 07/12',
    cmd: 'node src/app.js 2026-12-11',
    expect: (out, code) => {
      if (code !== 0) return false;
      const lines = out.trimEnd().split(/\r?\n/);
      return lines.slice(-2).join('\n') === 'Việc đã xong:\n- Duyệt giao diện · Hà · 07/12';
    },
  },
  {
    name: 'Mới: mục Việc đã xong: không liệt kê việc chưa xong',
    cmd: 'node src/app.js 2026-12-11',
    expect: (out, code) => {
      if (code !== 0) return false;
      const idx = out.indexOf('Việc đã xong:');
      if (idx === -1) return false;
      const tail = out.slice(idx);
      return !tail.includes('Gửi báo cáo tuần') && !tail.includes('Cập nhật thư viện');
    },
  },
  {
    name: 'Mới: việc đã xong có owner null hiển thị Chưa giao',
    cmd: `node -e "const { weeklyReport } = require('./src/report'); const out = weeklyReport([{ id: 'X', title: 'Dọn kho', owner: null, due: '2026-12-08', done: true }], new Date(2026, 11, 11, 17, 0)); console.log(out);"`,
    expect: (out, code) => code === 0 && out.includes('Việc đã xong:\n- Dọn kho · Chưa giao · 08/12') || (code === 0 && out.trimEnd().endsWith('- Dọn kho · Chưa giao · 08/12') && out.includes('Việc đã xong:')),
  },
];

function runChecks(repoDir) {
  let passed = 0;
  if (process.stdout.setEncoding) process.stdout.setEncoding('utf8');
  for (const item of checks) {
    const res = spawnSync(item.cmd, { cwd: repoDir, shell: true, encoding: 'utf8' });
    const out = (res.stdout || '') + (res.stderr || '');
    const ok = Boolean(item.expect(out, res.status));
    if (ok) passed += 1;
    console.log(`${ok ? 'Đạt     ' : 'Chưa đạt'} | ${item.name}`);
  }
  console.log(`Tổng kết: ${passed}/${checks.length} lệnh đạt`);
  process.exitCode = passed === checks.length ? 0 : 1;
}

if (require.main === module) {
  const targetDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, 'todo-s1');
  runChecks(targetDir);
}

module.exports = { checks, runChecks };
