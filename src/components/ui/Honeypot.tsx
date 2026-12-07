/**
 * Hidden anti-spam field: invisible and unfocusable for people, but bots that
 * fill every input fill it too, and the API then silently drops the request.
 * Read it with `new FormData(form).get("website")`.
 */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
