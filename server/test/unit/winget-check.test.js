const { runWingetUpgradeCheck } = require('../../lib/winget-check');

describe('runWingetUpgradeCheck', () => {
  it('builds the default command without --disable-interactivity', () => {
    const exec = vi.fn();
    const callback = vi.fn();

    runWingetUpgradeCheck(exec, callback);

    expect(exec).toHaveBeenCalledTimes(1);
    const [command, options, cb] = exec.mock.calls[0];
    expect(command).toBe('powershell -NoProfile -Command "winget upgrade --accept-source-agreements"');
    expect(options).toEqual({ encoding: 'utf8', timeout: 120000 });
    expect(cb).toBe(callback);
  });

  it('appends --disable-interactivity and maxBuffer when requested', () => {
    const exec = vi.fn();
    const callback = vi.fn();

    runWingetUpgradeCheck(exec, callback, { disableInteractivity: true, maxBuffer: 1024 * 1024 * 5 });

    const [command, options] = exec.mock.calls[0];
    expect(command).toBe(
      'powershell -NoProfile -Command "winget upgrade --accept-source-agreements --disable-interactivity"'
    );
    expect(options).toEqual({ encoding: 'utf8', timeout: 120000, maxBuffer: 1024 * 1024 * 5 });
  });

  it('passes exec results through to the callback untouched', () => {
    const exec = vi.fn((_cmd, _opts, cb) => cb(null, 'stdout output', ''));
    const callback = vi.fn();

    runWingetUpgradeCheck(exec, callback);

    expect(callback).toHaveBeenCalledWith(null, 'stdout output', '');
  });
});
