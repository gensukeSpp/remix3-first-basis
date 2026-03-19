import type { Action } from "remix/fetch-router";
import type { RequestMethod } from "@remix-run/fetch-router";

import { render } from "../utils/render";
import { Layout } from "../components/Layout";
import { LoginForm } from "../assets/LoginForm";

export const login: Action<RequestMethod, '/api/login'> = async (args) => {
  return render(
    <Layout>
      <h2>Login</h2>
      <LoginForm />
    </Layout>
  );
}
