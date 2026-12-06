/**
 * Whether AO is promoting ideas to plans, as the monitor shows it.
 *
 * AO stopped generating with paid models on 2026-12-06. Its debates still run
 * on a local model, and ideas and debates keep growing, but the second-pass
 * review no longer runs, so no new plan is promoted and AO's plan total stays
 * where it is. The AO belt animates promotion on the client from each idea's
 * score, so it would keep showing promotions that AO does not make.
 *
 * This one value is the switch. A date (YYYY-MM-DD) means paused since that
 * day: the belt stops turning ideas into plans and projects, and the belt
 * view and the phone card say so. `null` restores the promotion animation and
 * removes the notes. AO's own totals are shown either way.
 */
export const AO_PLAN_PROMOTION_PAUSED_SINCE: string | null = "2026-12-06";

/** The words shown while promotion is paused; empty when it is not. */
export const aoPromotionPausedNote = (since: string | null = AO_PLAN_PROMOTION_PAUSED_SINCE): string =>
    since ? `plan promotion paused since ${since}` : "";
