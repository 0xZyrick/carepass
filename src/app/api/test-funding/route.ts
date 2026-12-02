import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { authed, err } from "@/server/http";
import { db, schema } from "@/server/db";
import { uid } from "@/server/passes";
import { applyAnchorResult, fundingView } from "@/server/funding";
import { chainConfig, vaultCents } from "@/server/chain-core";
import { sponsorKeypair } from "@/server/wallet";

export const maxDuration = 60;

const enabled = () => process.env.TEST_FUNDING === "on" && (process.env.CHAIN_NETWORK ?? "testnet") === "testnet";

/** Testnet only: credits a pass from USDC the sponsor account already holds. */
export const POST = authed(["sponsor"], async (req, me) => {
  const cfg = chainConfig();
  if (!enabled() || !cfg) return err("Not found.", 404);
  const body = await req.json().catch(() => ({}));
  const cents = Math.round(Number(body.amountUsd) * 100);
  if (!(cents > 0 && cents <= 2500)) return err("Amount must be between 0.01 and 25.", 400);

  const passes = await db.select().from(schema.pass).where(eq(schema.pass.sponsorId, me.id));
  const pass = body.passId ? passes.find((p) => p.id === body.passId) : passes.length === 1 ? passes[0] : undefined;
  if (!pass) return NextResponse.json({ error: "Choose a passId.", passIds: passes.map((p) => p.id) }, { status: 400 });

  const address = (await sponsorKeypair(me.id)).publicKey();
  const res = await fetch(`https://horizon-testnet.stellar.org/accounts/${address}`, { cache: "no-store" });
  if (!res.ok) return err("Couldn't read the sponsor account.", 502);
  const account = (await res.json()) as { balances: { asset_code?: string; asset_issuer?: string; balance: string }[] };
  const usdc = account.balances.find((b) => b.asset_code === "USDC" && b.asset_issuer === process.env.CHAIN_USDC_ISSUER);
  const held = Math.floor(Number(usdc?.balance ?? 0) * 100);

  // Money already shown on passes but not yet in their vaults is spoken for.
  let owed = 0;
  for (const p of passes) {
    const onChain = p.chainVaultId ? await vaultCents(cfg, p.chainVaultId) : 0;
    owed += Math.max(0, p.balanceCents - onChain);
  }
  if (owed + cents > held) return err(`Not enough USDC: sponsor holds ${held / 100}, needs ${(owed + cents) / 100}.`, 400);

  const id = uid();
  await db.insert(schema.funding).values({ id, passId: pass.id, sponsorId: me.id, creditCents: cents, chargeCents: cents, walletAddress: address, status: "pending", provider: "test" });
  await applyAnchorResult(id, { state: "completed", cents, method: "Test USDC (testnet)" });

  const [after] = await db.select().from(schema.pass).where(eq(schema.pass.id, pass.id));
  const vaultUsd = after.chainVaultId ? (await vaultCents(cfg, after.chainVaultId)) / 100 : 0;
  return NextResponse.json({ ...(await fundingView(id)), vaultUsd });
});
