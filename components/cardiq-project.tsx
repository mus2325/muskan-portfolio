import type { ReactNode } from 'react'

const caseStudy = [
  ['Problem', 'Headline rewards rates make cards hard to compare when fees, earning caps, and redemption values change the net return.'],
  ['Product hypothesis', 'A short explanation alongside the recommendation could increase reported trust without slowing decisions or reducing completion.'],
  ['Solution', 'I built a personalized rewards explorer, an in-memory interaction inspector, and a reproducible product intelligence dashboard with 560 synthetic sessions. The inspector records interaction events without storing spending amounts, card selections, or personal information.'],
  ['Recommendation logic', 'The deterministic engine annualizes spending, applies category rates and caps, models low, base, and high redemption values, then subtracts each annual fee. It ranks cards by base-case net rewards and shows when the leader changes across scenarios.'],
  ['Experimentation strategy', 'The proposed A/B test compares collapsed details with a short upfront explanation. The target is a 0.20-point gain on a five-point trust scale. Guardrails limit any completion decline to three percentage points and any median decision-time increase to five seconds. I’d also monitor feedback response rates across groups.'],
  ['Future validation', 'I’d run usability sessions with consenting participants, then use pilot data to size a randomized test and preregister the success criteria before launch.'],
]

export function CardIQProject({ children, projectCount }: { children: ReactNode, projectCount: string }) {
  return <article className="mb-8 border-b border-[var(--rule)] pb-8" aria-labelledby="cardiq">
    <div className="grid items-start gap-6 min-[761px]:grid-cols-2">
      <div className="cover">
        <img src="/cardiq/rewards-explorer.webp" alt="CardIQ rewards explorer with the headline Find the card that fits your spend" width="1200" height="596"/>
        <span>01 / {projectCount}</span>
      </div>
      <div>
        <div className="category !mt-0">Product Management | FinTech | Product Analytics</div>
        <h3 id="cardiq" tabIndex={-1}>CardIQ — Intelligent Rewards Lab</h3>
        <p><time dateTime="2026-11">November 2026</time></p>
        <p>I designed and built an interactive prototype that helps users compare personalized credit card rewards, understand why a card ranks first, and see how redemption uncertainty changes the result. I also built a dashboard and experimentation framework to explore how explanations might affect trust and decision friction.</p>
        <p><strong>Prototype disclosure.</strong> I built this independent portfolio project with AI-assisted development. The engine is deterministic, the cards are fictional, and the analytics dataset is synthetic. Dashboard differences illustrate the simulation assumptions. No business impact was measured.</p>
        <div className="flex flex-wrap gap-x-5">{children}</div>
      </div>
    </div>
    <details className="mt-4 rounded-md border border-[var(--rule)] p-4">
      <summary className="cursor-pointer text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]">Explore the CardIQ case study</summary>
      <div className="mt-3 grid items-start gap-6 min-[761px]:grid-cols-2">
        <div>
          <dl className="grid gap-3">
            {caseStudy.map(([label, description]) => <div key={label} className="rounded bg-[#f1f3f8] p-3">
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed">{description}</dd>
            </div>)}
          </dl>
          <p><strong>Engineering validation.</strong> 60 automated tests passed and CI verified the project.</p>
          <p><strong>Technology.</strong> React, TypeScript, Vite, Tailwind CSS, Vitest, GitHub Actions, Vercel, and Codex.</p>
        </div>
        <figure className="!m-0 !max-w-none">
          <img className="h-auto w-full rounded-md border border-[var(--rule)]" src="/cardiq/intelligence-dashboard.webp" alt="CardIQ product intelligence dashboard showing synthetic experiment metrics, a funnel, and a variant comparison" width="960" height="1683" loading="lazy"/>
          <figcaption>Product intelligence dashboard with synthetic data</figcaption>
        </figure>
      </div>
    </details>
  </article>
}
