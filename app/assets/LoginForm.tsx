import { hydrated, type Remix } from '@remix-run/dom';
import { dom } from '@remix-run/events';
import { press, type PressEventDetail } from '@remix-run/events/press';

import { routes } from '../routes';

export const LoginForm = hydrated(
	routes.assets.href({ path: 'LoginForm.js#LoginForm' }),
	function (this: Remix.Handle) {
		// const [username, setUsername] = useState('');
		// const [message, setMessage] = useState('');
		let username = '';
		let message = '';
		// マウスクリック、タッチ、Enter/Spaceキーで発火

		async function submit(e: Event) {
			e.preventDefault();
			// setMessage('');
			const res = await fetch('/post', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ username }),
			});
			console.log(res);
			const data = await res.json();
			if (res.ok) message = `token:${data.token}`;
			else message = `error:${data.error}`;
		}

		return () => (
			<div>
				{/* <form onSubmit={submit}> */}
				<input
					value={username}
					placeholder="username"
				/>
				<button type="submit" on={press((e) => {
					console.log("pressed via", e.detail.inputType);
					console.log("original event", e.detail.originalEvent);
					submit(e);
					this.render();
				})}>Login</button>
				<div role="status">{message}</div>
				{/* </form > */}
			</div>
		);
	}
	// function (this: Remix.Handle) {
	// 	return (
	// 		<button on={dom.input((e) => {
	// 			// マウスクリック、タッチ、Enter/Spaceキーで発火
	// 			console.log("入力中:", e.currentTarget.value);
	// 			this.render();
	// 		})}>
	// 			Press me
	// 		</button>
	// 	);
	// }
)

