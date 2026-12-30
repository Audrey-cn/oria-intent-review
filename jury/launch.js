(() => {
  'use strict';
  const panel = document.querySelector('#run.launch');
  if (!panel) return;
  const platforms = {
    mac: ['./macos-arm64/oria-p55', 'Apple silicon · Ad hoc signed developer build'],
    win: ['.\\windows-x86_64\\oria-p55.exe', 'Windows 11 x64 · PowerShell · Unsigned developer build'],
    linux: ['./linux-x86_64/oria-p55', 'Linux x64 · Tested on Ubuntu 24.04 under WSL'],
    py: ['python -IB candidate.py', 'CPython 3.12 · Standard library only']
  };
  const outcomes = {
    '--jury': 'Look for PASS after the six simulated decisions. This verifies the examples only. No tools run.',
    '--host-review': 'Inspect the draft. Press Enter to decline (one read, no write). Run again and type the displayed phrase within two minutes to approve (one read, one write). Temporary files are removed on exit.'
  };
  const os = navigator.userAgentData?.platform || navigator.platform || '';
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(os) && navigator.maxTouchPoints > 1);
  const suggested = mobile ? 'py' : /^win/i.test(os) ? 'win' : /^mac/i.test(os) ? 'mac' :
    /^linux/i.test(os) && !/arm|aarch/i.test(os) ? 'linux' : 'py';
  let selected = suggested;
  let flag = '--jury';
  const command = panel.querySelector('#run-command');
  const copy = panel.querySelector('[data-copy="run-command"]');
  const status = panel.querySelector('.launch-feedback');
  function refresh() {
    for (const b of panel.querySelectorAll('[data-plat]')) b.setAttribute('aria-pressed', b.dataset.plat === selected);
    for (const b of panel.querySelectorAll('[data-flag]')) b.setAttribute('aria-pressed', b.dataset.flag === flag);
    const [binary, description] = platforms[selected];
    const hint = selected !== suggested ? '' : mobile ? 'On a computer · ' : selected === 'py' ? '' : 'Suggested OS · ';
    panel.querySelector('#run-platform').textContent = hint + description;
    command.textContent = binary + ' ' + flag;
    panel.querySelector('#run-expected').textContent = outcomes[flag];
    copy.textContent = 'Copy';
    status.textContent = '';
  }
  for (const b of panel.querySelectorAll('[data-plat],[data-flag]')) {
    b.addEventListener('click', () => {
      selected = b.dataset.plat || selected;
      flag = b.dataset.flag || flag;
      refresh();
    });
  }
  for (const b of panel.querySelectorAll('[data-copy]')) {
    b.hidden = false;
    let reset;
    b.addEventListener('click', async () => {
      const node = panel.querySelector('#' + b.dataset.copy);
      const value = node.textContent;
      try {
        await navigator.clipboard.writeText(value);
        if (node.textContent !== value) return;
        b.textContent = 'Copied';
        status.textContent = node === command ? 'Command copied.' : 'SHA-256 copied.';
      } catch {
        if (node.textContent !== value) return;
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        b.textContent = 'Selected';
        status.textContent = 'Selected. Use your device’s copy action.';
      }
      clearTimeout(reset);
      reset = setTimeout(() => { b.textContent = 'Copy'; }, 2200);
    });
  }
  refresh();
  panel.querySelector('.launch-select').hidden = false;
})();
