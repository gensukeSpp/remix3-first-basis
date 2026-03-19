import * as path from "node:path";
import type { Action } from "remix/fetch-router";
import type { RequestMethod } from "@remix-run/fetch-router";

import { authMiddleware } from "../utils/auth/middleware";
import { render } from "../utils/render";
import { Layout } from "../components/Layout";

// export default function Protected() {
export const protect: Action<RequestMethod, '/auth'> = async (args) => {
  const result = await authMiddleware(args);
  // authMiddleware returns json already; you might merge data.
  return render(
    <Layout>
      <h2>Protected content</h2>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </Layout>
  );
}
