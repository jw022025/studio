import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { caseStudies } from "@/lib/data";

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="w-full bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">
            Case Studies
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Our Success Stories
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover how we've helped businesses like yours to innovate and excel with our custom AI solutions.
          </p>
        </div>
        <div className="mx-auto grid gap-6 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Card key={study.title} className="overflow-hidden hover:shadow-xl transition-shadow">
              <CardHeader className="p-0">
                <Image
                  src={study.image}
                  width={600}
                  height={400}
                  alt={study.title}
                  className="w-full h-auto object-cover"
                  data-ai-hint={study.hint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline mb-2">{study.title}</CardTitle>
                <CardDescription>{study.description}</CardDescription>
                <div className="mt-4 flex flex-wrap gap-2">
                    {study.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
