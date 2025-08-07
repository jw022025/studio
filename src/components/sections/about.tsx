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
            Who We Are
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed">
            Aigenix Solutions is a premier AI consulting company dedicated to helping businesses harness the power of artificial intelligence. We specialize in AI strategy, machine learning model development, and advanced data analytics.
          </p>
          <p className="text-muted-foreground md:text-lg/relaxed">
            Our team of experts brings extensive experience from a variety of industries, enabling us to deliver custom AI solutions that are perfectly tailored to meet the unique needs and challenges of our clients. At Aigenix, we believe in building partnerships to drive innovation and achieve measurable results.
          </p>
        </div>
        <div className="flex justify-center">
            <Image
                src="https://placehold.co/700x550.png"
                width={700}
                height={550}
                alt="About Aigenix"
                className="overflow-hidden rounded-xl object-cover"
                data-ai-hint="team meeting"
            />
        </div>
      </div>
    </section>
  );
}
