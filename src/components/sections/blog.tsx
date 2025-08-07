import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";
import Link from "next/link";
import { format } from "date-fns";

export function BlogSection() {
  return (
    <section id="blog" className="w-full">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
            Our Blog
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Insights and News
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay updated with the latest trends, insights, and news from the world of AI and machine learning.
          </p>
        </div>
        <div className="mx-auto grid gap-6 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{post.title}</CardTitle>
                <CardDescription>{post.description}</CardDescription>
              </CardHeader>
              <CardFooter className="flex justify-between items-center mt-auto">
                <div className="text-sm text-muted-foreground">
                  <p>{post.author}</p>
                  <p>{format(new Date(post.date), "MMMM d, yyyy")}</p>
                </div>
                <Button variant="link" asChild>
                    <Link href="#">Read More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
