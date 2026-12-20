import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { ContactButton, SecondaryButton } from '../components/Buttons'

const articleUrl =
  'https://order-flow-pi-five.vercel.app/blog/introducing-orderflow-direct-rider-directory'

export default function OrderFlowCaseStudy() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
          <a href="/" className="text-xl font-black uppercase tracking-[0.16em]">
            JERRY<span className="text-[#6585FF]">.</span>
          </a>
          <a href="/#projects" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
            <ArrowLeft className="h-4 w-4" /> Back to work
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <p className="eyebrow text-neutral-500">Selected Project / 01</p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div>
            <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-black uppercase leading-[0.83] tracking-[-0.065em]">
              Order<span className="text-[#6585FF]">Flow.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl font-light leading-relaxed text-neutral-600 sm:text-2xl">
              A direct rider directory built to make discovering and connecting
              with dispatch riders easier.
            </p>
          </div>

          <div className="border-t border-ink/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8">
            <p className="eyebrow text-neutral-500">Project details</p>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-widest text-neutral-500">My role</dt>
                <dd className="mt-1 font-semibold">Full-Stack Developer</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-neutral-500">Team</dt>
                <dd className="mt-1 font-semibold">2 Full-Stack Developers</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-neutral-500">Project</dt>
                <dd className="mt-1 font-semibold">Web Application</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-ink/10 bg-[#111827]">
          <img
            src="/projects/orderflow.jpg"
            alt="OrderFlow website preview"
            className="block aspect-[16/9] w-full object-cover object-top"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <ContactButton href="https://order-flow-pi-five.vercel.app/" external tone="light">
            Explore OrderFlow <ArrowUpRight className="h-4 w-4" />
          </ContactButton>
          <SecondaryButton href={articleUrl} external tone="light">
            Read the introduction <ExternalLink className="h-4 w-4" />
          </SecondaryButton>
        </div>

        <div className="mt-24 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-2">
          <div>
            <p className="eyebrow text-neutral-500">01 / The idea</p>
            <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Making rider discovery more direct.
            </h2>
          </div>
          <div className="space-y-5 text-lg font-light leading-relaxed text-neutral-700">
            <p>
              Finding a dispatch rider can depend heavily on personal contacts
              and informal recommendations. OrderFlow approaches this challenge
              with a dedicated directory for discovering independent riders
              and delivery providers.
            </p>
            <p>
              The product is centred on making the connection between people
              who need deliveries and the providers who offer them more
              straightforward.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-2">
          <div>
            <p className="eyebrow text-neutral-500">02 / My contribution</p>
            <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Built as a team.
            </h2>
          </div>
          <div className="space-y-5 text-lg font-light leading-relaxed text-neutral-700">
            <p>
              I worked alongside another Full-Stack Developer on the OrderFlow
              web project. We contributed as a two-person development team,
              working across the application rather than treating the work as
              a frontend-only assignment.
            </p>
            <p>
              The project reflects our work translating a logistics idea into
              a usable digital product.
            </p>
          </div>
        </div>

        <div className="mt-20 border-t border-ink/15 pt-12">
          <p className="eyebrow text-neutral-500">03 / Explore</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold uppercase tracking-tight sm:text-6xl">
            See the product in action.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactButton href="https://order-flow-pi-five.vercel.app/" external tone="light">
              Visit OrderFlow <ArrowUpRight className="h-4 w-4" />
            </ContactButton>
            <SecondaryButton href="/#projects" tone="light">
              More projects <ArrowLeft className="h-4 w-4" />
            </SecondaryButton>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 px-5 py-8 text-center text-xs uppercase tracking-widest text-neutral-500">
        Jerry · Selected Work
      </footer>
    </main>
  )
}
