import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  category: string;
  cover_url?: string;
}

export const BookCard = ({ id, title, author, category, cover_url }: BookCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkFavoriteStatus(session.user.id);
      }
    });
  }, [id]);

  const checkFavoriteStatus = async (userId: string) => {
    const { data } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", userId)
      .eq("book_id", id)
      .maybeSingle();
    
    setIsFavorite(!!data);
  };

  const toggleFavorite = async () => {
    if (!user) {
      toast({
        title: "Please login",
        description: "You need to be logged in to favorite books",
        variant: "destructive",
      });
      return;
    }

    if (isFavorite) {
      await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("book_id", id);
      setIsFavorite(false);
      toast({
        title: "Removed from favorites",
      });
    } else {
      await supabase
        .from("favorites")
        .insert({ user_id: user.id, book_id: id });
      setIsFavorite(true);
      toast({
        title: "Added to favorites",
      });
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <img
          src={cover_url || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={toggleFavorite}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
        </Button>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{author}</p>
        <span className="inline-block text-xs px-2 py-1 rounded-full bg-primary-light text-primary">
          {category}
        </span>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link to={`/book/${id}`} className="w-full">
          <Button variant="outline" className="w-full gap-2">
            <Eye className="w-4 h-4" />
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
