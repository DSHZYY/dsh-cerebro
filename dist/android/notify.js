export function notifyAndroid(title, body, settings) {
    if (!settings.notifyOnDone)
        return;
    const bridge = globalThis.__cerebroBridge;
    if (bridge?.notify) {
        bridge.notify(title, body);
        return;
    }
    if (typeof Notification !== 'undefined') {
        if (Notification.permission === 'granted')
            new Notification(title, { body });
    }
}
//# sourceMappingURL=notify.js.map