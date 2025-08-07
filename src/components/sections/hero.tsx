import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="hero" className="w-full">
      <div className="container mx-auto flex flex-col items-center justify-center space-y-4 px-4 text-center md:px-6">
        <div className="space-y-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Unlock the Power of AI with Aigenix
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            We provide cutting-edge AI consulting and solutions to help your business thrive in the new age of intelligence.
          </p>
        </div>
        <div className="space-x-4">
          <Button asChild size="lg">
            <Link href="#contact">Get Started</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#services">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
