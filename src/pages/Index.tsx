import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Library, Search, Heart } from "lucide-react";
import heroImage from "@/assets/hero-library.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Library"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-accent/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <BookOpen className="w-20 h-20 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Welcome to BookNest
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Your digital sanctuary for discovering, exploring, and managing thousands of books
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/library">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                Browse Library
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="secondary" size="lg" className="text-lg px-8 py-6">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose BookNest?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-lg bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex p-4 rounded-full bg-primary-light mb-4">
                <Library className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Vast Collection</h3>
              <p className="text-muted-foreground">
                Access thousands of books across multiple genres and categories
              </p>
            </div>
            
            <div className="text-center p-8 rounded-lg bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex p-4 rounded-full bg-primary-light mb-4">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Easy Search</h3>
              <p className="text-muted-foreground">
                Find your next read quickly with powerful search and filters
              </p>
            </div>
            
            <div className="text-center p-8 rounded-lg bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex p-4 rounded-full bg-primary-light mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Personal Library</h3>
              <p className="text-muted-foreground">
                Save your favorite books and create your personal collection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Start Your Reading Journey Today
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join BookNest and discover a world of knowledge at your fingertips
          </p>
          <Link to="/auth">
            <Button variant="secondary" size="lg" className="text-lg px-8 py-6">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
