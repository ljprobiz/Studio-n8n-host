import { ArrowRight, BotMessageSquare, InfinityIcon, ServerCog } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full pt-12 md:pt-24 lg:pt-32">
          <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                  Deploy n8n Instances in Seconds
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl my-6">
                  The easiest way to host, manage, and scale your n8n automation workflows. Get started for free, no credit card required.
                </p>
                <div className="space-x-4">
                  <Button asChild size="lg">
                    <Link href="/signup">
                      Get Started <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="https://picsum.photos/600/400"
                  alt="Hero"
                  width={600}
                  height={400}
                  className="rounded-xl object-cover shadow-2xl"
                  data-ai-hint="automation workflow"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50 mt-16">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Scale</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is packed with features designed to make your automation journey as smooth as possible.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader>
                  <ServerCog className="w-10 h-10 mb-2 text-primary" />
                  <CardTitle className="font-headline">One-Click Instance Creation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Launch a fully isolated n8n instance, complete with its own database, in just a single click. No complex setup required.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <InfinityIcon className="w-10 h-10 mb-2 text-primary" />
                  <CardTitle className="font-headline">AI-Powered Subdomains</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Our AI suggests creative and available subdomains for your projects, with automatic routing and SSL.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <BotMessageSquare className="w-10 h-10 mb-2 text-primary" />
                  <CardTitle className="font-headline">AI-Powered Onboarding</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Get personalized n8n workflow suggestions based on your role or industry to kickstart your automation.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 n8n Host. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
