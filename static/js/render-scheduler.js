(function (root) {
    'use strict';

    function create(options = {}) {
        const windowRef = options.window || root;
        const requestFrame = options.requestAnimationFrame
            || (windowRef.requestAnimationFrame && windowRef.requestAnimationFrame.bind(windowRef));
        const scheduleTimeout = options.setTimeout
            || (windowRef.setTimeout && windowRef.setTimeout.bind(windowRef));
        let scheduled = false;
        let callback = null;

        function flush() {
            if (!scheduled) return false;
            scheduled = false;
            const pending = callback;
            callback = null;
            if (pending) pending();
            return true;
        }

        function schedule(nextCallback) {
            if (typeof nextCallback !== 'function') return false;
            callback = nextCallback;
            if (scheduled) return false;
            scheduled = true;
            if (typeof requestFrame === 'function') requestFrame(flush);
            else if (typeof scheduleTimeout === 'function') scheduleTimeout(flush, 0);
            else flush();
            return true;
        }

        return { flush, schedule };
    }

    const api = { create };
    root.RenderScheduler = api;
    if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
