export default {
	async fetch(request, env, ctx) {
		try {
			const mod = await import('./_worker.js');
			return await mod.default.fetch(request, env, ctx);
		} catch (e) {
			return new Response('ERR: ' + ((e && e.stack) || e), { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
		}
	}
};
