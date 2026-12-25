const RenderScheduler = require('../../static/js/render-scheduler');

describe('RenderScheduler', () => {
    it('coalesces callbacks until the scheduled frame runs and keeps the latest callback', () => {
        const frames = [];
        const scheduler = RenderScheduler.create({
            requestAnimationFrame: (callback) => frames.push(callback),
        });
        const first = vi.fn();
        const latest = vi.fn();

        expect(scheduler.schedule(first)).toBe(true);
        expect(scheduler.schedule(latest)).toBe(false);
        expect(frames).toHaveLength(1);
        expect(first).not.toHaveBeenCalled();

        frames[0]();
        expect(first).not.toHaveBeenCalled();
        expect(latest).toHaveBeenCalledOnce();
    });

    it('allows a new callback to schedule after a frame has flushed', () => {
        const frames = [];
        const scheduler = RenderScheduler.create({
            requestAnimationFrame: (callback) => frames.push(callback),
        });
        const render = vi.fn();

        scheduler.schedule(render);
        frames.shift()();
        scheduler.schedule(render);
        frames.shift()();

        expect(render).toHaveBeenCalledTimes(2);
    });
});
