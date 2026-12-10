// Shared, injectable runner for the `winget upgrade` command.
// Callers keep their own error, cache, and notification policies;
// this module only builds the command/options and delegates to `exec`.
function runWingetUpgradeCheck(exec, callback, { disableInteractivity = false, maxBuffer } = {}) {
  const interactivityFlag = disableInteractivity ? ' --disable-interactivity' : '';
  const command = `powershell -NoProfile -Command "winget upgrade --accept-source-agreements${interactivityFlag}"`;

  const options = { encoding: 'utf8', timeout: 120000 };
  if (maxBuffer !== undefined) {
    options.maxBuffer = maxBuffer;
  }

  exec(command, options, callback);
}

module.exports = { runWingetUpgradeCheck };
