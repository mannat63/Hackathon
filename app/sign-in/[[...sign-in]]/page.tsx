import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex w-full max-w-5xl items-center gap-16 px-6">
        <div className="hidden flex-1 lg:block">
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary-foreground"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground font-mono">
                WorkforceIQ
              </h1>
            </div>
          </div>
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground">
            Navigate your career with AI-powered intelligence
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Get personalized career risk assessments, discover new career paths,
            and access tailored reskilling plans built just for you.
          </p>
        </div>
        <div className="flex flex-1 justify-center">
          <SignIn
            appearance={{
              elements: {
                rootBox: "w-full max-w-md",
                cardBox: "shadow-lg border border-border rounded-xl",
              },
            }}
          />
        </div>
      </div>
    </main>
  );
}
