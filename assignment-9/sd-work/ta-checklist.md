# TA checklist facts (for BD's row 6; SD, Nov 29, 2026). No password here: it goes only in the Canvas submission text.

- **URL:** https://support.ssw590-g1.tech (sign in with username, not email)
- **Account:** `ta.reviewer` ("Course TA Reviewer"), role **TA Agent**: permissions `ticket.agent` and `user_preferences` only,
  group **Startup Support** with full ticket access (read, create, change, overview); **no administrator rights** (evidence 255, 257)
- **Group:** Startup Support (the TA does not see the default group Users or its welcome ticket 79001)
- **Example tickets:** 79002 (open, low, customer Jordan Sample), 79003 (open, being investigated; internal note + public reply),
  79004 (high; linked to Gitea issue group1-startup/infra#9; closed after the probe is verified), 79005 (the TA's own test ticket, closed)
- **Synthetic customer to use for a test ticket:** Casey Example (casey.example@example.com)

Steps (tested with this account on Nov 29, 2026, evidence 256, 257):
1. **Create:** click **+** (bottom left) > New Ticket > title, customer *Casey Example*, group *Startup Support*, priority, text > **Create**.
2. **Reply:** open the ticket > write in the reply box (public, not "internal") > **Update**.
3. **Assign:** in the ticket's right panel set **Owner** to *Sakshi Deshpande* (or yourself) > **Update**.
4. **Close:** in the right panel set **State** to *closed* > **Update**. The ticket leaves "Open tickets" and shows closed.
5. Optional: an **internal note** (toggle to internal) is visible to agents only; the customer never sees it.

Evaluation window: the account stays active through grading (Canvas due Tue Dec 8, 2026); afterwards it is deactivated
(Manage > Users > ta.reviewer > Active off) and the password is discarded.
