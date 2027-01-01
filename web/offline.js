// Only on the website: starts the service worker, and says when a new version is ready.
if ('serviceWorker' in navigator) {
	const sw = navigator.serviceWorker, had = !!sw.controller;
	let toast;
	const offer = worker => {
		// With no version running yet, this is the first visit and there's nothing to update.
		if (!worker || !sw.controller) return;
		toast?.remove();
		toast = document.createElement('div');
		toast.className = 'toast'; toast.setAttribute('role', 'status');
		toast.innerHTML = '<span>A new version is ready</span><button class="yes">Update</button><button class="no-thanks" aria-label="Not now">&times;</button>';
		toast.querySelector('.yes').onclick = () => worker.postMessage('update');
		toast.querySelector('.no-thanks').onclick = () => toast.remove();
		document.body.append(toast);
	};
	// The game saves after every move, so a reload loses nothing.
	let gone = false;
	sw.addEventListener('controllerchange', () => { if (had && !gone) { gone = true; location.reload(); } });
	sw.register('/sw.js', { updateViaCache: 'none' }).then(reg => {
		offer(reg.waiting);
		const follow = w => w?.addEventListener('statechange', () => { if (w.state === 'installed') offer(w); });
		follow(reg.installing);
		reg.addEventListener('updatefound', () => follow(reg.installing));
		const look = () => { if (!document.hidden) reg.update().catch(() => {}); };
		document.addEventListener('visibilitychange', look);
		setInterval(look, 3600e3);
	}).catch(e => console.warn('No offline copy:', e));
}
