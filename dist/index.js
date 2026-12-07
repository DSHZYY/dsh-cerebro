import { Store } from './shared/store.js';
import { TimerManager } from './agent/timerManager.js';
import { registerAllTools } from './agent/tools.js';
import { createI18n, DEFAULT_LOCALE } from './shared/i18n/index.js';
import { DEFAULT_NOTIFY_SETTINGS } from './shared/settings.js';
import { detectPlatform } from './shared/paths.js';
export async function apply(ctx, config) {
    const platform = config.platform ?? detectPlatform();
    const store = new Store(config.dataPath);
    await store.init();
    const emit = (e, p) => ctx.emit(e, p);
    const i18n = createI18n(store.get('i18n:locale') ?? DEFAULT_LOCALE, async (l) => {
        await store.set('i18n:locale', l);
        ctx.emit('i18n.changed', { locale: l });
    });
    const settings = store.get('settings:notify') ?? DEFAULT_NOTIFY_SETTINGS;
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
    let notifier;
    if (platform !== 'android') {
        const { notifyDesktop } = await import('./desktop/notify.js');
        notifier = createNotifier({
            platform, settings,
            desktop: { notify: notifyDesktop, startLoading: () => { }, stopLoading: () => { } },
        });
    }
    else {
        const { notifyAndroid } = await import('./android/notify.js');
        notifier = createNotifier({ platform, settings, android: { notify: notifyAndroid } });
    }
    ctx.on('cerebro:task-start', () => notifier.onTaskStart());
    ctx.on('cerebro:task-cancel', () => notifier.onTaskCancel());
    ctx.on('cerebro:task-done', (p) => {
        const { title, body } = p;
        notifier.onTaskEnd(title, body);
    });
}
//# sourceMappingURL=index.js.map