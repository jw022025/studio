import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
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
            <Card key={post.title} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow">
              {post.image && (
                 <CardHeader className="p-0">
                    <Image
                        src={post.image}
                        width={600}
                        height={400}
                        alt={post.title}
                        className="w-full h-auto object-cover"
                    />
                 </CardHeader>
              )}
              <CardContent className="p-6 flex-grow">
                <CardTitle className="font-headline">{post.title}</CardTitle>
                <CardDescription className="mt-2">{post.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex justify-between items-center mt-auto p-6">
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
