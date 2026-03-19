import * as path from "node:path";
// import { Bun } from "bun";
import type { Action, RequestHandler } from "remix/fetch-router";
import type { BuildRoute } from "remix/fetch-router/routes";
import type { RequestMethod } from "@remix-run/fetch-router";
import { openLazyFile } from "remix/fs";

import { routes } from "./routes.ts";

const publicDir = path.join(import.meta.dirname, "..", "public");
const publicAssetsDir = path.join(publicDir, "assets");
// const publicDir = Bun.fileURLToPath(new URL("../public", import.meta.dirname));
// const publicAssetsDir = Bun.fileURLToPath(new URL("../public/assets", import.meta.url));

// export const assets: RequestHandler<RequestMethod, typeof routes.assets> = async (
export const assets: Action<RequestMethod, '/assets/*path'> = async (
  // params: { path?: string }) => {
  { params }) => {
  return serveFile(path.join(publicAssetsDir, params.path));
};

function serveFile(filename: string): Response {
  try {
    const file = openLazyFile(filename);

    return new Response(file, {
      headers: {
        "Cache-Control": "no-store, must-revalidate",
        "Content-Type": file.type,
      },
    });
  } catch (error) {
    if (isNoEntityError(error)) {
      return new Response("Not found", { status: 404 });
    }

    throw error;
  }
}

function isNoEntityError(
  error: unknown
): error is NodeJS.ErrnoException & { code: "ENOENT" } {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}