// Layout.tsx
import type { Remix } from '@remix-run/dom'

import { routes } from '../routes'

export function Layout({ children }: { children?: Remix.RemixNode }): Remix.RemixNode {
	const entryPath = routes.assets.href({ path: 'entry.js' })
	return (
		<html lang="ja">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<script
					type="module"
					async
					src={entryPath}
				/>
				<title>Hello Remix v3</title>
			</head>
			<body>
				{children}
			</body>
		</html>
	)
}