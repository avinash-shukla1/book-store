import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";
import User from "../model/user.model.js";
test("rejects invalid registration and handles unknown readers", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  t.mock.method(User, "findOne", () => ({ collation: async () => null }));
  const send = async (route, data) =>
    fetch("http://127.0.0.1:" + server.address().port + "/user/" + route, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  assert.equal(
    (
      await send("signup", {
        fullname: " ",
        email: "reader@example.com",
        password: "long-enough",
      })
    ).status,
    400,
  );
  assert.equal(
    (
      await send("login", {
        email: "unknown@example.com",
        password: "password",
      })
    ).status,
    401,
  );
});
