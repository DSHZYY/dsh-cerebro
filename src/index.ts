import type { Context } from '@deepseek-ai/cordis';
import { Store } from './shared/store.js';
import { TimerManager } from './agent/timerManager.js';
import { registerAllTools } from './agent/tools.js';
import { createI18n, DEFAULT_LOCALE, type Locale } from './shared/i18n/index.js';
import { DEFAULT_NOTIFY_SETTINGS, type NotifySettings, type RuntimePlatform } from './shared/settings.js';
import { detectPlatform } from './shared/paths.js';

export interface PluginConfig {
  dataPath: string; installPath: string; exportPath: string;
  mode: 'manual' | 'auto' | 'hybrid'; threshold: number;
  platform?: RuntimePlatform;
  getRecentTurns: (sessionId: string) => Promise<{ ref: string; excerpts: string[] }>;
}

export async function apply(ctx: Context, config: PluginConfig): Promise<void> {
  const platform = config.platform ?? (detectPlatform() as RuntimePlatform);
  const store = new Store(config.dataPath);
  await store.init();

  const emit = (e: string, p: unknown) => ctx.emit(e, p);
  const i18n = createI18n(store.get<Locale>('i18n:locale') ?? DEFAULT_LOCALE, async l => {
    await store.set('i18n:locale', l); ctx.emit('i18n.changed', { locale: l });
  });

  const settings = store.get<NotifySettings>('settings:notify') ?? DEFAULT_NOTIFY_SETTINGS;
  const timerManager = new TimerManager({ store, emit, ctx });
  await timerManager.init();

  registerAllTools({
    ctx, store, emit, timerManager,
    consolidationDeps: {
      store, emit, mode: config.mode, threshold: config.threshold, i18n,
      getRecentTurns: config.getRecentTurns,
      installPath: config.installPath, dataPath: config.dataPath,
      exportPath: config.exportPath, platform,
    },
  });

  const { createNotifier } = await import('./shared/notifyRouter.js');
  let notifier: ReturnType<typeof createNotifier>;
  if (platform !== 'android') {
    const { notifyDesktop } = await import('./desktop/notify.js');
    notifier = createNotifier({
      platform, settings,
      desktop: { notify: notifyDesktop, startLoading: () => {}, stopLoading: () => {} },
    });
  } else {
    const { notifyAndroid } = await import('./android/notify.js');
    notifier = createNotifier({ platform, settings, android: { notify: notifyAndroid } });
  }

  ctx.on('cerebro:task-start', () => notifier.onTaskStart());
  ctx.on('cerebro:task-cancel', () => notifier.onTaskCancel());
  ctx.on('cerebro:task-done', (p: unknown) => {
    const { title, body } = p as { title: string; body: string };
    notifier.onTaskEnd(title, body);
  });
}
