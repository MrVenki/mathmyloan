---
name: site-team
description: Runs the MathMyLoan team (product owner, card expert, architect, marketing, developer, QA) through one work cycle, then publishes it once QA and the product owner approve. Use for scheduled team runs, or when asked to run the team or to publish a new credit card guide.
---
# One team run

You coordinate. Each role is a subagent in `.claude/agents/`; start each by name with the Agent tool, in the foreground. If a role isn't offered by name, start a general-purpose agent and tell it to read and follow `.claude/agents/{role}.md`. Give each one everything it needs, because it can't see this conversation, and pass facts, briefs and QA reports on in full.

If the person named a topic or change, that is the work; skip choosing.

1. **Start.** Fetch `main`. If an earlier team pull request is still open, finish it first: fix what it needs, take it through steps 8 to 11, then carry on. Start new work from the latest `main`.
2. **Choose.** product-owner picks one guide and one small improvement, each with acceptance checks.
3. **Brief.** marketing writes the brief. card-expert then builds the fact pack from it. If the facts the guide rests on can't be confirmed, go back to step 2 for the next topic.
4. **Re-check cards.** card-expert re-checks the next 20 cards that `npm run qa` lists.
5. **Design.** architect designs the improvement. Skip this if only content or data changes.
6. **Make.** marketing writes the guide. developer builds the improvement. Run one after the other, since they share the folder.
7. **Check facts.** card-expert checks the draft; marketing fixes it.
8. **QA.** qa checks everything, using a fresh agent each round. Send blockers to the role that owns them, then ask qa again. After two failed rounds, take the failing part out of the run and log it. Never lower a check to pass it.
9. **Accept.** product-owner accepts the result as the reader. If that leads to changes, qa checks those changes.
10. **Pull request.** Add an entry to `team/log.md`, update `team/backlog.md`, commit, push and open a pull request. Its description says in plain words what visitors will notice, what QA checked, which card facts changed and what was held back.
11. **Publish.** When every condition in `team/rules.md`, "Publishing", is met, mark the pull request ready and squash-merge it. Wait for the `deploy` workflow, then open the changed pages on https://mathmyloan.com. If the live site can't be read from here, say so and rely on the deploy result. Revert if visitors would see something broken.
12. **Report.** Tell the owner in a few sentences what went live, with links, and any choice only they can make.
