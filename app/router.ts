import { createRouter, type Action } from 'remix/fetch-router'
import { staticFiles } from 'remix/static-middleware'

import { routes } from './routes.ts'
import { assets } from './public.ts'
import { login } from './routes/login.tsx'
import { protect } from './routes/protected.tsx'

export const router = createRouter({
	middleware: [staticFiles('./public')],
})

router.get(routes.assets, assets);

// TODO: 後から Remix のコンポーネントに差し替える
router.get(routes.home, async () => {
	return new Response(`
		<html>
		<body>
			<h1>Home Page</h1>
			<p>${routes.assets.href({ path: 'entry.js' })}</p>
		</body>
		</html>`, {
		headers: { 'Content-Type': 'text/html' },
	})
});

router.get(routes.login, login);
