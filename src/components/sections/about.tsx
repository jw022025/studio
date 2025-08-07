import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="w-full bg-secondary">
      <div className="container mx-auto grid items-center gap-6 px-4 md:grid-cols-2 md:px-6 lg:gap-10">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">
            About Us
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            AI Consulting & Decision Intelligence
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed">
            We help small and mid-sized businesses implement practical, decision-focused AI—with a speed and flexibility that traditional consultancies can't match.
          </p>
          <p className="text-muted-foreground md:text-lg/relaxed">
            At AIGenix Solutions, we specialize in Agentic AI development, combining autonomous AI agents with a lean, expert engineering team to accelerate delivery without compromising quality.
          </p>
          <p className="text-muted-foreground md:text-lg/relaxed">
            Our sweet spot: decision automation and fraud prevention in finance and healthcare—seamlessly integrated into your existing workflows using open-source tech and Google Cloud tools like Gemini, Firebase, and FlutterFlow.
          </p>
        </div>
        <div className="flex justify-center">
            <Image
                src="/images/about-us-image.png"
                width={700}
                height={550}
                alt="About Aigenix"
                className="overflow-hidden rounded-xl object-cover"
            />
        </div>
      </div>
    </section>
  );
}
