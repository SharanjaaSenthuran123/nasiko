import type { ReactNode } from "react";

export function LocalSetupPage() {
  return (
    <>
      <header className="border-b border-[var(--nasiko-border)] bg-[var(--nasiko-header)] backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--nasiko-fg)] sm:text-3xl">
            Nasiko local quickstart
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
            Mirror of the onboarding flow for Nasiko Labs. After{" "}
            <code className="rounded bg-[var(--nasiko-muted)] px-1.5 py-0.5 text-[13px]">
              docker compose
            </code>{" "}
            is up, the main product dashboard is typically at{" "}
            <span className="font-mono text-[13px] text-blue-700 dark:text-blue-300">
              http://localhost:9100/app/
            </span>
            .
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-6 shadow-sm dark:shadow-none">
          <h2 className="text-lg font-bold text-[var(--nasiko-fg)]">Prerequisites</h2>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
            <li>Docker &amp; Docker Compose</li>
            <li>Python 3.12 only</li>
            <li>4GB+ RAM recommended</li>
            <li>Windows 10 / 11 (latest supported builds)</li>
          </ul>
        </section>

        <Step
          step={1}
          title="Clone the repository"
          lines={[
            "git clone https://github.com/Nasiko-Labs/nasiko.git",
            "cd nasiko",
          ]}
        />

        <Step
          step={2}
          title="Create environment configuration"
          lines={[
            "cp .nasiko-local.env.example .nasiko-local.env",
          ]}
        >
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            The example file includes a valid development-only Fernet key so the backend can start.
            Edit <span className="font-mono text-[13px]">.nasiko-local.env</span> and add API keys when you need chat,
            agents, or GitHub login — placeholders like{" "}
            <span className="font-mono text-[13px]">your-base64-encoded-encryption-key</span> will crash the API with an
            invalid key error.
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Optional keys (can stay empty for a minimal smoke test):
          </p>
          <CodeBlock lines={[
            "OPENAI_API_KEY=sk-...",
            "GITHUB_CLIENT_ID=...",
            "GITHUB_CLIENT_SECRET=...",
          ]} />
        </Step>

        <Step
          step={3}
          title="Install dependencies"
          lines={["pip install uv", "uv sync"]}
        />

        <Step
          step={4}
          title="Start Nasiko"
          lines={[
            "docker compose -f docker-compose.local.yml --env-file .nasiko-local.env up -d",
          ]}
        />

        <Step step={5} title="Open the dashboard">
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            In your browser, open{" "}
            <a
              href="http://localhost:9100/app/"
              className="font-mono text-[13px] font-semibold text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
            >
              http://localhost:9100/app/
            </a>
            .
          </p>
        </Step>

        <Step
          step={6}
          title="Verify installation"
          lines={[
            "docker compose -f docker-compose.local.yml --env-file .nasiko-local.env ps",
          ]}
        >
          <p className="mt-4 text-sm font-medium text-[var(--nasiko-fg)]">Health checks</p>
          <div className="mt-2 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
                Backend API
              </p>
              <CodeBlock lines={["curl http://localhost:8000/api/v1/healthcheck"]} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
                Kong gateway
              </p>
              <CodeBlock lines={["curl http://localhost:9100/health"]} />
            </div>
          </div>
        </Step>

        <p className="text-center text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          Setup complete — Nasiko is running locally.
        </p>
      </main>
    </>
  );
}

function Step({
  step,
  title,
  lines,
  children,
}: {
  step: number;
  title: string;
  lines?: readonly string[];
  children?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-6 shadow-sm dark:shadow-none">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white dark:bg-blue-500">
          {step}
        </span>
        <h2 className="text-lg font-bold text-[var(--nasiko-fg)]">{title}</h2>
      </div>
      {lines && lines.length > 0 ? <CodeBlock className="mt-4" lines={lines} /> : null}
      {children}
    </section>
  );
}

function CodeBlock({
  lines,
  className = "",
}: {
  lines: readonly string[];
  className?: string;
}) {
  const text = lines.join("\n");
  return (
    <pre
      className={`mt-3 overflow-x-auto rounded-xl border border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] p-4 text-[13px] leading-relaxed text-slate-800 dark:text-slate-200 ${className}`}
    >
      <code>{text}</code>
    </pre>
  );
}
