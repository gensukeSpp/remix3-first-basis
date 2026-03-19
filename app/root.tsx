import { createRoot, type Remix } from "@remix-run/dom";

import Index from "./routes/index";

export default function App(this: Remix.Handle): Remix.RemixNode {
	return (
		<html lang="ja">
			<Index />
		</html>
	);
}

createRoot(document.body).render(<App />)