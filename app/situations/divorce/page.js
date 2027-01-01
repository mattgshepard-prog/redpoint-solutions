// @ts-nocheck
import SituationLayout from "../../components/SituationLayout";

export const metadata = {
  title: "Selling Your House During Divorce in Colorado | Redpoint",
  description: "Going through a divorce and need to sell the house? We explain Colorado's equitable distribution laws, your options, and how to sell fast with zero drama.",
};

export default function DivorcePage() {
  return (
    <SituationLayout
      icon="⚖️"
      title="Going through a divorce."
      subtitle="The house shouldn't be the hardest part. Here's how to handle the property so you can both move forward."
      color="#6B5B7B"
      formSituation="Divorce"
    >
      <p>
        If you are going through a divorce and the house has to be sold or divided, we buy houses in any condition across the Denver metro area. Once both parties agree to our offer, we can typically close in 1-3 weeks.
      </p>

      <h2>We get it, this is personal</h2>
      <p>
        Divorce is one of the most stressful things a person can go through. And the house, often your biggest shared asset, sits right in the middle of it. Emotions run high, timelines are tight, and every decision feels loaded.
      </p>
      <p>
        We've helped dozens of couples navigate this. We work with both parties, both attorneys if needed, and our goal is simple: make the house the easiest part of a hard process.
      </p>

      <h2>How Colorado handles property in divorce</h2>
      <p>
        Colorado is an "equitable distribution" state, which means marital property is divided fairly, but not necessarily 50/50. Here's what matters for the house:
      </p>
      <ul>
        <li><strong>Marital vs. separate property:</strong> If the house was purchased during the marriage, it's generally marital property regardless of whose name is on the deed. If one spouse owned it before marriage, it may be partially or fully separate property.</li>
        <li><strong>Equity division:</strong> The court looks at the home's current value minus the mortgage balance. That equity gets divided according to the settlement.</li>
        <li><strong>Court orders:</strong> If a judge orders the house sold, both parties must cooperate. We can work within any court-ordered timeline.</li>
      </ul>

      <h2>Your options for the house</h2>

      <h3>Option 1: One spouse buys out the other</h3>
      <p>
        If one person wants to keep the house, they can refinance in their name only and pay the other spouse their share of equity. This requires qualifying for the new mortgage solo, which isn't always possible.
      </p>

      <h3>Option 2: List it traditionally</h3>
      <p>
        A traditional sale through a realtor will typically net the highest price. But it requires both parties to agree on listing price, showings, repairs, and negotiations. If communication is difficult, this can drag things out.
      </p>

      <h3>Option 3: Sell to us</h3>
      <p>
        A direct sale eliminates the variables that make divorce real estate painful. No showings to coordinate. No negotiations to argue about. No repairs to fund. We make one offer, both parties review it, and we close on your timeline.
      </p>
      <p>
        The proceeds go directly to the title company and are distributed according to your settlement agreement.
      </p>

      <div className="callout">
        <p><strong>Discretion matters:</strong> We don't put signs in the yard. We don't hold open houses. Your neighbors don't need to know your business. The entire process is private.</p>
      </div>

      <h2>How we work with both parties</h2>
      <ul>
        <li><strong>Separate communication:</strong> We can communicate with each party independently if that's easier. We're neutral: we work for the transaction, not for either side.</li>
        <li><strong>Attorney coordination:</strong> We work directly with both attorneys to ensure the sale complies with your settlement terms.</li>
        <li><strong>Transparent pricing:</strong> Both parties see the same offer with the same breakdown. No side deals, no hidden terms.</li>
        <li><strong>Flexible closing:</strong> Need to close before a court deadline? We can move fast. Need more time to find your next place? We'll wait.</li>
      </ul>

      <h2>What if we can't agree on anything?</h2>
      <p>
        If you and your spouse can't agree on what to do with the house, a direct sale to a third party is often the path of least resistance. There's nothing to negotiate about the listing price, no showings to schedule, no buyer contingencies to debate. One offer, one decision, done.
      </p>
      <p>
        If a court has ordered the sale, we can also work directly with the appointed receiver or mediator.
      </p>

      <h2>Timeline</h2>
      <p>
        Once both parties agree to our offer, we can typically close in 1-3 weeks. The exact timeline depends on title work and your attorneys' schedules. We'll work with whatever deadline you're facing.
      </p>
    </SituationLayout>
  );
}
