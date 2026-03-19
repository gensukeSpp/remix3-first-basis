import { route, resources } from 'remix/fetch-router/routes'

export const routes = route({
	assets: '/assets/*path',

	"home": "/",
	"about": "/about",
	"login": "/api/login",

	// resources は CRUD ルート（/, /:id, /:id/create, /:id/edit など）を簡単に定義できるユーティリティ
	"posts": resources("/posts", {
		param: "postId"
	})
})