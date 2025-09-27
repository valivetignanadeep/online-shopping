import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative h-[500px] bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            New Collection
            <span className="block text-primary">Winter 2024</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Discover our latest collection of premium clothing for men and women. 
            Quality meets style in every piece.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="group">
              Shop Women
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              Shop Men
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
        <div className="w-72 h-72 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl"></div>
      </div>
    </section>
  );
};