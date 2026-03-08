import Link from "next/link";
import { ArrowRight, Code2, Cpu, FileJson, GitPullRequest, Layers, LucideIcon, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen selection:bg-fd-accent selection:text-fd-foreground">
      {/* Dynamic Background Grid matching Zed's technical feel */}
      <div className="absolute inset-0 z-[-1] h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-24 mx-auto max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium border rounded-full text-fd-primary border-fd-border bg-fd-accent/20">
          <Zap className="size-4" />
          <span>v1.1.0 Released</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-fd-foreground mb-6 max-w-4xl text-balance">
          Reusable drawing libraries <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fd-primary to-blue-400">
            built for performance
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-fd-muted-foreground mb-10 max-w-2xl leading-relaxed">
          Telva is a high-performance TypeScript monorepo combining engine primitives, vector math, and an embeddable React editor. Everything you need to build collaborative drawing experiences.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            href="/docs" 
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium transition-all rounded-md bg-fd-primary text-fd-primary-foreground hover:opacity-90 hover:shadow-[0_0_20px_hsla(224,83%,47%,0.3)] ring-offset-fd-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2"
          >
            Read the Documentation
            <ArrowRight className="size-4" />
          </Link>
          <a 
            href="https://github.com/fuma-nama/fumadocs" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium transition-colors border rounded-md border-fd-border bg-fd-background text-fd-foreground hover:bg-fd-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2"
          >
            <GitPullRequest className="size-4" />
            View on GitHub
          </a>
        </div>
      </section>

      {/* Code Demo / Terminal visual (Zed style) */}
      <section className="px-6 pb-24 mx-auto max-w-4xl w-full">
        <div className="relative rounded-xl border border-fd-border bg-[#0d1017] shadow-2xl overflow-hidden">
          <div className="flex items-center px-4 py-3 border-b border-white/10 bg-[#0a0c10]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="ml-4 text-xs font-mono text-gray-400">content/docs/03-examples/04-playground-example.mdx — Telva</div>
          </div>
          <div className="p-6 overflow-x-auto text-sm font-mono text-gray-300">
            <pre className="!bg-transparent !p-0 !m-0 selection:bg-blue-500/30">
              <code className="block"><span className="text-[#ff7b72]">import</span> React <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'react'</span>;</code>
              <code className="block"><span className="text-[#ff7b72]">import</span> dynamic <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'next/dynamic'</span>;</code>
              <code className="block mt-4"><span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">Telva</span> <span className="text-[#ff7b72]">=</span> <span className="text-[#d2a8ff]">dynamic</span>{`(() => `}<span className="text-[#d2a8ff]">import</span>(<span className="text-[#a5d6ff]">'telva'</span>).<span className="text-[#d2a8ff]">then</span>{`((mod) => mod.Telva), {`}</code>
              <code className="block">  ssr<span className="text-[#ff7b72]">:</span> <span className="text-[#79c0ff]">false</span>,</code>
              <code className="block">{`});`}</code>
              <code className="block mt-4"><span className="text-[#ff7b72]">export default function</span> <span className="text-[#d2a8ff]">Playground</span>{`() {`}</code>
              <code className="block">  <span className="text-[#ff7b72]">return</span> (</code>
              <code className="block">    <span className="text-[#7ee787]">&lt;section</span> <span className="text-[#79c0ff]">className</span>=<span className="text-[#a5d6ff]">'h-screen w-screen'</span><span className="text-[#7ee787]">&gt;</span></code>
              <code className="block">      <span className="text-[#7ee787]">&lt;Telva /&gt;</span></code>
              <code className="block">    <span className="text-[#7ee787]">&lt;/section&gt;</span></code>
              <code className="block">  );</code>
              <code className="block">{`}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 py-24 border-t border-fd-border/50 bg-fd-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Cpu}
              title="telva-core engine"
              description="Low-level rendering primitives and interaction wrappers. Complete editor state handling optimized for speed."
            />
            <FeatureCard 
              icon={Layers}
              title="Embeddable React Component"
              description="Drop the top-level <Telva /> component into any Next.js or Vite app. Instantly get a polished whiteboard."
            />
            <FeatureCard 
              icon={Code2}
              title="Vector & Intersection Math"
              description="Standalone lightweight utility packages (telva-vec, telva-intersect, telva-curve) focused purely on 2D geometries."
            />
          </div>
        </div>
      </section>
      
      {/* File Structure */}
      <section className="px-6 py-24 mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-fd-foreground">Monorepo Architecture</h2>
            <p className="text-fd-muted-foreground text-lg">
              Manage everything from a single codebase powered by Turbo. Publish packages, deploy the main app, or run targeted examples to test boundaries.
            </p>
            <ul className="space-y-3 mt-4">
              {[
                { label: "apps/", desc: "Deployable application workspaces (like the Next.js app)." },
                { label: "packages/", desc: "Reusable libraries (telva, core, vec, intersect, curve)." },
                { label: "examples/", desc: "Runnable demos to validate package usage patterns." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 flex items-center justify-center size-6 rounded bg-fd-primary/10 text-fd-primary">
                    <FileJson className="size-3.5" />
                  </div>
                  <div>
                    <strong className="text-fd-foreground font-mono text-sm">{item.label}</strong>
                    <span className="block text-sm text-fd-muted-foreground">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full bg-fd-card border border-fd-border p-6 rounded-xl shadow-lg font-mono text-sm">
            <div className="text-fd-muted-foreground mb-4 select-none">Directory Structure</div>
            <ul className="space-y-2 text-fd-foreground">
              <li className="flex items-center gap-2"><span className="text-fd-primary">▶</span> apps/ <span className="text-fd-muted-foreground text-xs ml-auto">Next.js</span></li>
              <li className="flex items-center gap-2"><span className="text-fd-primary">▶</span> examples/ <span className="text-fd-muted-foreground text-xs ml-auto">Vite</span></li>
              <li className="flex items-center gap-2"><span className="text-fd-primary">▼</span> packages/</li>
              <li className="flex items-center gap-2 ml-4 relative before:absolute before:left-[-11px] before:top-0 before:h-full before:w-[1px] before:bg-fd-border">
                <span className="text-fd-muted-foreground">├─</span> telva/
              </li>
              <li className="flex items-center gap-2 ml-4 relative before:absolute before:left-[-11px] before:top-0 before:h-full before:w-[1px] before:bg-fd-border">
                <span className="text-fd-muted-foreground">├─</span> core/
              </li>
              <li className="flex items-center gap-2 ml-4 relative before:absolute before:left-[-11px] before:top-0 before:h-full before:w-[1px] before:bg-fd-border">
                <span className="text-fd-muted-foreground">├─</span> vec/
              </li>
              <li className="flex items-center gap-2 ml-4 relative before:absolute before:left-[-11px] before:top-0 before:h-[50%] before:w-[1px] before:bg-fd-border">
                <span className="text-fd-muted-foreground">└─</span> intersect/
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer minimal style */}
      <footer className="py-8 text-center text-sm text-fd-muted-foreground border-t border-fd-border">
        <p>Built with Next.js, Turbo, and Fumadocs.</p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon, title: string, description: string }) {
  return (
    <div className="flex flex-col p-6 rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-primary/50 group">
      <div className="flex items-center justify-center size-12 rounded-lg bg-fd-accent text-fd-primary mb-5 transition-transform group-hover:scale-110">
        <Icon className="size-6" />
      </div>
      <h3 className="text-lg font-semibold text-fd-foreground mb-2">{title}</h3>
      <p className="text-fd-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}
