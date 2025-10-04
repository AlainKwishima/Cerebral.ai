"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SectionWrapperBorder, SectionWrapperContent } from "@/components/section-wrapper";
import { OrbitCircle } from "@/components/orbit-circle";
import { MiniGlobe } from "@/components/mini-globe";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { useSpring, useTransform, motion } from "motion/react";
import { CheckCircle, Mail, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { xProgress, yProgress } = useMousePosition();

  const springX = useSpring(xProgress);
  const springY = useSpring(yProgress);

  const translateLargeGlobeX = useTransform(springX, [0, 1], ["-25%", "25%"]);
  const translateLargeGlobeY = useTransform(springY, [0, 1], ["-25%", "25%"]);
  const translateMediumGlobeX = useTransform(springX, [0, 1], ["-50%", "50%"]);
  const translateMediumGlobeY = useTransform(springY, [0, 1], ["-50%", "50%"]);
  const translateSmallGlobeX = useTransform(springX, [0, 1], ["-200%", "200%"]);
  const translateSmallGlobeY = useTransform(springY, [0, 1], ["-200%", "200%"]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <div className="container">
          <SectionWrapperBorder>
            <SectionWrapperContent className="relative isolate">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_farthest-corner,var(--color-fuchsia-900)_50%,var(--color-violet-400)_75%,transparent)] [mask-image:radial-gradient(circle_farthest-side,black,transparent)]">
                <div className="absolute inset-0 -z-10">
                  <OrbitCircle className="size-[350px] border-white/30"/>
                  <OrbitCircle className="size-[600px] border-white/30"/>
                  <OrbitCircle className="size-[850px] border-white/30"/>
                </div>
              </div>
              
              <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
                <CheckCircle className="size-16 text-green-400 mb-6" />
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
                  You&apos;re on the list!
                </h1>
                <p className="text-lg md:text-xl text-white/70 mb-8">
                  Thank you for joining the Cerebral waiting list. We&apos;ll notify you as soon as we&apos;re ready to launch.
                </p>
                <Button size="lg" asChild>
                  <Link href="/">
                    <ArrowLeft className="size-4 mr-2" />
                    Back to Home
                  </Link>
                </Button>
              </div>
            </SectionWrapperContent>
          </SectionWrapperBorder>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="container">
        <SectionWrapperBorder>
          <SectionWrapperContent className="relative isolate">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_farthest-corner,var(--color-fuchsia-900)_50%,var(--color-violet-400)_75%,transparent)] [mask-image:radial-gradient(circle_farthest-side,black,transparent)]">
              <div className="absolute inset-0 -z-10">
                <OrbitCircle className="size-[350px] border-white/30"/>
                <OrbitCircle className="size-[600px] border-white/30"/>
                <OrbitCircle className="size-[850px] border-white/30"/>
                <OrbitCircle className="size-[1100px] border-white/30"/>
                <OrbitCircle className="size-[1350px] border-white/30"/>
              </div>
            </div>
            
            <div className="absolute-center -z-10">
              <motion.div style={{ x: translateLargeGlobeX, y: translateLargeGlobeY }}>
                <MiniGlobe size="lg" className="translate-y-[200px] -translate-x-[200px] rotate-45" />
              </motion.div>
              <motion.div style={{ x: translateLargeGlobeX, y: translateLargeGlobeY }}>
                <MiniGlobe size="lg" className="-translate-y-[200px] translate-x-[200px] -rotate-135" />
              </motion.div>
              <motion.div style={{ x: translateMediumGlobeX, y: translateMediumGlobeY }}>
                <MiniGlobe size="md" color="teal" className="-translate-x-[500px] rotate-90" />
              </motion.div>
              <motion.div style={{ x: translateMediumGlobeX, y: translateMediumGlobeY }}>
                <MiniGlobe size="md" color="teal" className="translate-x-[500px] -translate-y-[100px] -rotate-135" />
              </motion.div>
              <motion.div style={{ x: translateSmallGlobeX, y: translateSmallGlobeY }}>
                <MiniGlobe size="sm" color="fuchsia" className="-translate-x-[400px] -translate-y-[250px] rotate-135" />
              </motion.div>
              <motion.div style={{ x: translateSmallGlobeX, y: translateSmallGlobeY }}>
                <MiniGlobe size="sm" color="fuchsia" className="translate-x-[400px] translate-y-[150px] -rotate-45" />
              </motion.div>
            </div>

            <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
                Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-teal-300 to-violet-400">Cerebral</span> Revolution
              </h1>
              <p className="text-lg md:text-xl text-white/70 mb-8">
                Be the first to experience the future of AI conversations. Join our waiting list and get early access to Cerebral.
              </p>
              
              <form onSubmit={handleSubmit} className="w-full max-w-md">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={cn(
                        "w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background/80 backdrop-blur-sm",
                        "text-foreground placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent",
                        "transition-all duration-200"
                      )}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isLoading}
                    className="sm:w-auto"
                  >
                    {isLoading ? "Joining..." : "Join Waitlist"}
                  </Button>
                </div>
              </form>
              
              <p className="text-sm text-muted-foreground mt-4">
                We&apos;ll never spam you. Unsubscribe at any time.
              </p>
            </div>
          </SectionWrapperContent>
        </SectionWrapperBorder>
      </div>
    </section>
  );
}
