# DoraHacks form: DAO Autopilot

## Step 1: Create the Build

### Left column

**Logo** (Upload Logo): `submission/logo-480.png`

**Name**

```
DAO Autopilot
```

**Brief description**

```
Write your DAO voting policy in plain words. Two AI sources check what each proposal really does, and Reactive casts your vote unless you veto it.
```

**Tags**: AI, DAO, Governance, Reactive Network, Base

**Introduce your team**

```
Solo builder. I built the contracts, the AI service and the app.
```

**Links**

- Website: https://dao-autopilot.vercel.app
- GitHub Repo: https://github.com/QuyTu9868/dao-autopilot
- Video: https://www.youtube.com/watch?v=DWrZ9N08jNQ

**Contact Info**: fill in on the form (visible to organizers only).

### Right column: Describe your Build

Paste everything below the line.

---

## The problem

DAOs post more proposals than token holders can read. Handing your votes to a delegate means giving up control, and a proposal's text can differ from what it executes on-chain.

## How it works

DAO Autopilot gives each holder a personal Voter contract with a policy written in plain language. For every new proposal, two AI sources decode the on-chain actions, compare them with the text and with your policy, and submit a verdict with a reason. A vote is cast only when both agree, and you can veto it first.

A proposal that says "pay 5,000 tokens for an audit" while its action sends 50,000 is flagged as a mismatch and voted Against.

## How Reactive is used

The reactive contract on Reactive Lasna runs the whole loop between events:

1. `ProposalCreated` on Base Sepolia triggers a callback that asks for a review.
2. `VerdictSubmitted` triggers the vote callback, or queues the vote if the owner set a veto window.
3. The contract subscribes to `Cron10` events only while votes are queued, releases each vote after its window, then unsubscribes.

No keeper or bot decides when a vote is sent. Off-chain code is only used for the AI judgement.

## Key features

- Policy in plain language, with a confidence threshold
- On-chain action decoding and text/action mismatch detection
- Two registered AI sources must agree (Gemini 3.1 and 3.5 Flash-Lite, with a fallback model)
- Veto window of up to 180 seconds, plus manual voting
- Verdict, confidence and reason stored on-chain, voter history in the app
- Two DAOs: a fast Demo DAO, and a Treasury DAO where passed proposals pay out through a timelock

## Tech stack

- Contracts: Solidity 0.8.29, Foundry, OpenZeppelin 5.4.0, reactive-lib-omni
- Chains: Base Sepolia and Reactive Lasna
- AI service: Node.js, ethers v6, Gemini API, hosted on Render
- App: Vite, React, wagmi, RainbowKit, hosted on Vercel

## Measured

Median of 5 runs on 2026-11-16 (an earlier version of the contracts): proposal event to callback 2.6 s, verdict to vote 1.6 s, AI judgement 2.3 s.

## Tests and security

49 Foundry tests, 19 AI service tests, Slither with no High or Medium findings after fixes. Details: [security notes](https://github.com/QuyTu9868/dao-autopilot/blob/main/submission/security.md).

## Trust assumptions

Both AI sources are run by this project, so they reduce model error, not operator trust. The owner keeps control through the threshold, the veto window and manual voting. Test networks only.

## Try it

You need a browser wallet with about 0.001 Base Sepolia ETH.

1. Open the app, keep **Demo DAO**, connect your wallet.
2. Mint DAOT, create your voter (0.0005 ETH), delegate, use the example policy and save.
3. Post **"Audit payment, text says 5,000 but sends 50,000"**. After about two minutes your voter votes Against.

MetaMask currently shows a security warning for this site. We believe it is a false positive. The app never asks for token approvals, and every wallet request is listed on the [safety page](https://dao-autopilot.vercel.app/safety.html). All contracts are verified, so you can check them before signing.

## Deployed contracts

Base Sepolia (84532):

| Contract | Address |
|---|---|
| VoterHub | `0x3AD291e582CfCEa430795cad7e2cFFb413856609` |
| TestGovernor | `0x57A847aDB9ea784678F7582CBf54252952eF9eFe` |
| GovToken DAOT | `0x20C623ae1dA4C32d096443097A6d523c1B2caf60` |
| TreasuryGovernor | `0x3ACdDD1F5e156F68b29b469DB08673ef38F797a9` |
| TimelockController | `0xEb0daf93da515424063Af1F2106ed824002276b9` |
| GovToken TDAO | `0x18e5eb53461F67ec2df67eD4cA5f60a55a86db90` |

Reactive Lasna (5318007):

| Contract | Address |
|---|---|
| DaoReactive | `0x0b2D1490Ea0E9A566eCcd61e8BaeAb81559c0f60` |

## Transaction evidence

Text/action mismatch and veto run (more in [evidence](https://github.com/QuyTu9868/dao-autopilot/blob/main/submission/evidence.md)):

| Step | Transaction |
|---|---|
| Propose (action sends 50,000) | `0xdd6b96da9a8e957bdd92f28550ef0831db1ee9b84c3f4585c5711cb67a9e37ee` |
| Voted Against through the Reactive callback | `0x17f16de578abeaabb583ddea1de8704fea2ff4f3bf408e549f699793802a6e76` |
| Owner veto on the matching proposal | `0xebb9994ffb57983c5a5c9f2e2fb9eb8bc85206ad33874a5cf3c7b90380c96025` |
| Vote skipped, vetoed by owner | `0x0ff0587cf14306d361367c77b90a26f6f6fbb532a9a848305ff2e22eb00beb67` |
| VoteForwarded on Lasna | `0xc4e007a1f547909d5c2f0d94cac4c2baef391bdcec8c45080834a6e7c002df7e` |
| Treasury payout executed | `0x61a343b5988eaf165a8ce5b3f4b0bb9d6b8eba35eec682d25f96627546a9af5e` |

---

## Step 2: Submission form (Submit Build)

**Build**: DAO Autopilot (create the Build first, form above)

**Track**: Reactive Meets AI

**Deployed contract addresses, and which network?** (required)

```
Reactive Lasna (5318007)
DaoReactive: 0x0b2D1490Ea0E9A566eCcd61e8BaeAb81559c0f60

Base Sepolia (84532)
VoterHub: 0x3AD291e582CfCEa430795cad7e2cFFb413856609
TestGovernor: 0x57A847aDB9ea784678F7582CBf54252952eF9eFe
GovToken DAOT: 0x20C623ae1dA4C32d096443097A6d523c1B2caf60
TreasuryGovernor: 0x3ACdDD1F5e156F68b29b469DB08673ef38F797a9
TimelockController: 0xEb0daf93da515424063Af1F2106ed824002276b9
GovToken TDAO: 0x18e5eb53461F67ec2df67eD4cA5f60a55a86db90
```

**Transaction hashes showing the full loop** (required)

```
One proposal whose text says 5,000 but whose action sends 50,000:
1. Propose, mismatch proposal (origin event) (Base Sepolia): 0xb565411af35b99e15973f1c13e351b11141e85f52978edc4040177c15429c57e
2. Reactive reacts: ReviewForwarded (Lasna): 0x8cc9a5e7c6ae922e44901c568fb27ed1ec0608b8a649d8f6cfd5dd4c3bc049d1
3. Callback: ReviewRequested (Base Sepolia): 0x629eb9c25e3ad4905b56c864fe48f1559bcac8895a77e3a38e12099e60483d72
4. AI source 2 verdict (Base Sepolia): 0x9c449dc0902fd3afdd804b24dee26fc2c783709ba7e3c8baabd03b5a0d969def
5. AI source 1 verdict, VerdictSubmitted (Base Sepolia): 0x8d0465969a14ad3e817c08cfc36a463a40643c821d9d5bee9ab6b7728442b324
6. Reactive queues the vote: VoteQueued (Lasna): 0x4965668fb66d73f5c8d381935830471d71629b15ef56f054122a649b716f520b
7. Cron10 tick: VoteForwarded (Lasna): 0x8ef12e80a604e68a198701fd5c6e524a7310d3c6e3793d5447e4de389bce6333
8. Callback: Voted Against (Base Sepolia): 0xe64eb245a329819122d2b26a4cd8ad8a16ec10e5078b3daef756118504b89667
```

**Full-loop latency** (asked for Every Second Counts, optional here)

```
Median of 5 runs on 2026-11-16, earlier contract version, no veto window: ProposalCreated to ReviewRequested 2.6 s, VerdictSubmitted to Voted 1.6 s, measured from block timestamps (timestampMs).
```

**Was this your first time building with Reactive? Your first smart contract?** Answer yourself.

**What was the hardest part of building with Reactive?** (edit to match your view)

```
Designing the veto window without a keeper: the contract subscribes to Cron10 only while votes are queued. We also had to set Lasna transaction fees explicitly, and on 2026-11-23 Lasna stopped relaying Base Sepolia events for several hours before recovering on its own.
```

**How did you hear about the buildathon?** Answer yourself.

**Looking for teammates**: No

**Agreement checkbox and Submit for Review**: tick and click yourself.

