import type { ReactNode } from 'react'

const caseStudy = [
  ['Problem', 'A single quality score gives product teams little guidance on which AI failures to fix or whether a release should proceed.'],
  ['Workflow', 'I built a workspace that connects evaluation metrics to individual prompts, responses, and rubric checks. Teams can inspect failures, compare two prompt strategies on paired scenarios, and prioritize improvements by impact, severity, and effort.'],
  ['Release decision', 'Editable gates show which checks support a pass, require review, or put a release on hold. In the demonstration, the candidate is on hold because its accessibility review is incomplete.'],
  ['Next validation step', 'The planned Azure AI Foundry benchmark pairs two prompt strategies across 30 fictional support scenarios. Live captures and rubric reviews are pending. No measured model performance or latency is available.'],
]

const screenshots = [
  {
    file: 'overview',
    height: 1097,
    alt: 'Evaluation overview showing task success, groundedness, and rubric coverage for authored examples',
    caption: 'Evaluation overview with synthetic data',
  },
  {
    file: 'failure-detail',
    height: 1080,
    alt: 'Failure Explorer with a case drawer showing the workspace deletion prompt, sample response, and rubric evidence',
    caption: 'Response-level failure evidence',
  },
  {
    file: 'comparison',
    height: 1173,
    alt: 'Experiment Comparison showing baseline and candidate task success across paired support scenarios',
    caption: 'Paired prompt comparison',
  },
  {
    file: 'release',
    height: 1080,
    alt: 'Release Decision showing the candidate on hold and the rubric coverage gate requiring attention',
    caption: 'Release decision and quality gates',
  },
]

export function TrustAIProject({ children, projectCount }: { children: ReactNode, projectCount: string }) {
  return <article className="mb-8 border-b border-[var(--rule)] pb-8" aria-labelledby="trustai">
    <div className="grid items-start gap-6 min-[761px]:grid-cols-2">
      <div className="cover border border-[var(--rule)]">
        <img src="/trustai/overview.webp" alt={screenshots[0].alt} width={1440} height={screenshots[0].height} className="object-top"/>
        <span>01 / {projectCount}</span>
      </div>
      <div>
        <div className="category !mt-0">Product Management | AI Evaluation | Release Readiness</div>
        <h3 id="trustai" tabIndex={-1}>TrustAI Intelligence</h3>
        <p>I designed and built a decision-support prototype to help product teams evaluate AI responses, investigate failures, and decide whether to ship, iterate, or hold.</p>
        <p><strong>Synthetic demonstration.</strong> The demo uses 20 authored responses across 10 fictional support scenarios and simulated rubric judgments. Live Azure AI Foundry evaluations are pending.</p>
        <div className="flex flex-wrap gap-x-5">{children}</div>
      </div>
    </div>
    <details className="mt-4 rounded-md border border-[var(--rule)] p-4">
      <summary className="cursor-pointer text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]">Explore the TrustAI case study</summary>
      <dl className="mt-3 grid gap-3 min-[761px]:grid-cols-2">
        {caseStudy.map(([label, description]) => <div key={label} className="rounded bg-[#f1f3f8] p-3">
          <dt className="text-sm font-semibold">{label}</dt>
          <dd className="mt-1 text-sm leading-relaxed">{description}</dd>
        </div>)}
      </dl>
      <p><strong>Technology.</strong> React, TypeScript, Vite, Microsoft Fluent UI, Vitest, and Playwright.</p>
      <div className="mt-4 grid gap-4 min-[761px]:grid-cols-2">
        {screenshots.map(({ file, height, alt, caption }) => <figure key={file} className="!m-0 !max-w-none">
          <a href={`/trustai/${file}.webp`} className="block rounded-md" aria-label={`View full-size screenshot: ${caption}`}>
            <img className="h-auto w-full rounded-md border border-[var(--rule)]" src={`/trustai/${file}.webp`} alt={alt} width={1440} height={height} loading="lazy"/>
          </a>
          <figcaption>{caption}</figcaption>
        </figure>)}
      </div>
    </details>
  </article>
}
