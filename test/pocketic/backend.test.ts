import { PocketIc } from "@dfinity/pic";
import { afterAll, beforeAll, expect, it } from "vitest";

import { idlFactory } from "../../src/frontend/src/declarations/backend.did.js";
import type { _SERVICE } from "../../src/frontend/src/declarations/backend.did";

const PIC_URL = process.env.POCKET_IC_URL ?? "";
const BACKEND_WASM = process.env.BACKEND_WASM ?? "";

let pic: PocketIc | undefined;
let actor: _SERVICE;
let canisterId: unknown;

beforeAll(async () => {
  pic = await PocketIc.create(PIC_URL);
  const installed = await pic.setupCanister<_SERVICE>({ idlFactory, wasm: BACKEND_WASM });
  actor = installed.actor;
  canisterId = installed.canisterId;
});

afterAll(async () => {
  await pic?.tearDown();
});

it("answers an empty-state read instead of trapping", async () => {
  await expect(actor.schema()).resolves.toBeTypeOf("string");
  await expect(actor.isCallerAdmin()).resolves.toBeTypeOf("boolean");
});

it("reports a caller role without trapping", async () => {
  await expect(actor.getCallerUserRole()).resolves.toBeDefined();
});

it("initializes access control without trapping", async () => {
  await expect(actor._initialize_access_control()).resolves.toBeNull();
});

it("round-trips a caller role assignment through the real canister", async () => {
  const role = { admin: null };
  const actorWithCaller = actor as unknown as {
    setPrincipal: (p: unknown) => void;
  };
  // The first non-anonymous caller to initialize becomes admin. Use the
  // canister's own principal as a stand-in caller, initialize as it, then
  // assign and read back a role as that admin.
  actorWithCaller.setPrincipal(canisterId);
  await expect(actor._initialize_access_control()).resolves.toBeNull();
  await expect(
    actor.assignCallerUserRole(canisterId as never, role),
  ).resolves.toBeNull();
  await expect(actor.getCallerUserRole()).resolves.toEqual(role);
});
