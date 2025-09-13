export default function ServicesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-muted">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Services - Test Page
            </h1>
            <p className="max-w-[800px] mx-auto text-lg text-muted-foreground md:text-xl">
              This is a minimal test page.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
