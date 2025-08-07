"use client";

import Link from "next/link";
import { Bot, Twitter, Facebook, Linkedin, Instagram, Slack } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "../ui/checkbox";

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Slack", icon: Slack, href: "#" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold font-headline">Aigenix</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Your partner in AI-driven innovation and transformation.
          </p>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <Button key={social.name} variant="ghost" size="icon" asChild>
                <a href={social.href} aria-label={social.name}>
                  <social.icon className="h-5 w-5" />
                </a>
              </Button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold font-headline tracking-wider uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#about" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="#blog" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link></li>
                <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold font-headline tracking-wider uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">AI Strategy</Link></li>
                <li><Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">Machine Learning</Link></li>
                <li><Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">Data Analytics</Link></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
                 <h3 className="text-sm font-semibold font-headline tracking-wider uppercase">
                    Subscribe to our newsletter
                  </h3>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Get the latest AI news, articles, and resources, sent to your inbox weekly.
                  </p>
                  <form className="mt-4 flex flex-col gap-4">
                    <Input type="email" placeholder="Enter your email" required />
                     <div className="flex items-center space-x-2">
                        <Checkbox id="captcha-newsletter" />
                        <Label htmlFor="captcha-newsletter" className="text-sm font-normal text-muted-foreground">I am not a robot</Label>
                    </div>
                    <Button type="submit">Subscribe</Button>
                  </form>
            </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-4 text-sm text-muted-foreground md:flex-row">
          <p>&copy; {currentYear} Aigenix Solutions. All rights reserved.</p>
          <div className="flex gap-4">
             <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
             <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
