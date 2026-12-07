import { isDesktop } from './settings.js';
export function createNotifier(deps) {
    const desktop = isDesktop(deps.platform);
    return {
        onTaskStart() { if (deps.settings.showLoadingIndicator && desktop)
            deps.desktop?.startLoading(); },
        onTaskEnd(title, body) {
            if (desktop) {
                deps.desktop?.stopLoading();
                deps.desktop?.notify(title, body, deps.settings);
            }
            else
                deps.android?.notify(title, body, deps.settings);
        },
        onTaskCancel() { if (desktop)
            deps.desktop?.stopLoading(); },
    };
}
//# sourceMappingURL=notifyRouter.js.map