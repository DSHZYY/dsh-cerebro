import { Notification } from 'electron';
import player from 'play-sound';
import path from 'node:path';
const audio = player();
export function notifyDesktop(title, body, settings) {
    if (!settings.notifyOnDone)
        return;
    new Notification({ title, body, silent: true }).show();
    if (settings.soundFile) {
        audio.play(path.resolve(settings.soundFile), (err) => {
            if (err)
                console.warn('[cerebro] 铃声播放失败，已静默降级:', err.message);
        });
    }
}
//# sourceMappingURL=notify.js.map