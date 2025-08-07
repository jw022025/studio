import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BlogSection() {
  return (
    <section id="blog" className="w-full bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            AI Insights Blog
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay ahead of the curve with our latest articles, research, and perspectives on the world of AI.
          </p>
        </div>
        <div className="mx-auto grid gap-8 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col overflow-hidden bg-background hover:shadow-xl transition-shadow rounded-lg">
              {post.image && (
                 <CardHeader className="p-0">
                    <div className="aspect-[3/2] overflow-hidden">
                        <Image
                            src={post.image}
                            width={600}
                            height={400}
                            alt={post.title}
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                 </CardHeader>
              )}
              <CardContent className="p-6 flex-grow flex flex-col">
                 <p className="text-sm text-primary font-medium mb-2">{post.category}</p>
                <CardTitle className="font-headline text-lg mb-auto">{post.title}</CardTitle>
              </CardContent>
              <CardFooter className="mt-auto p-6">
                 <Button variant="link" asChild className="p-0 h-auto">
                    <Link href="#">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
