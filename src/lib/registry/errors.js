/** An error the API answers with: `status` is the HTTP status, the message is a plain sentence for the person reading the workflow log. */
export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

/** A JSON response. */
export const reply = (body, status = 200, headers = {}) => new Response(JSON.stringify(body, null, 2), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', ...headers },
});

/** Runs an API handler, turning an HttpError into its JSON answer and anything else into a 500 without details. */
export async function handle(fn) {
  try { return await fn(); } catch (e) {
    if (e instanceof HttpError) return reply({ error: e.message }, e.status);
    console.error(e);
    return reply({ error: 'Something went wrong on the apps list. Try again later.' }, 500);
  }
}
