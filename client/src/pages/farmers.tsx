import { useQuery } from "@tanstack/react-query";
import { MapPin, Star, Search } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/use-page-title";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { LoginDialog } from "@/components/login-dialog";
import { useAuth } from "@/lib/auth-context";
import type { Farmer } from "@shared/schema";

function FarmerCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Farmers() {
  usePageTitle("Our Farmers | FarmConnect", "Meet the dedicated local farmers behind your fresh produce. Browse verified organic farmers in our network.");
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");

  const { data: farmers, isLoading } = useQuery<Farmer[]>({
    queryKey: ["/api/farmers"],
  });

  const filtered = farmers?.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.location.toLowerCase().includes(search.toLowerCase()) ||
      f.specialty.toLowerCase().includes(search.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Star className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold mb-2" data-testid="text-farmers-auth-title">Meet Our Farmers</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          Sign in to browse our network of trusted local farmers and learn about their practices.
        </p>
        <LoginDialog
          title="Sign in to view Farmers"
          description="Access our full directory of trusted local farmers."
        />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2" data-testid="text-farmers-title">
          Our Farmers
        </h1>
        <p className="text-muted-foreground">
          Discover the dedicated farmers behind your fresh produce.
        </p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, location, or specialty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
          data-testid="input-search-farmers"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <FarmerCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered && filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((farmer) => (
            <Card key={farmer.id} className="hover-elevate" data-testid={`card-farmer-${farmer.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16 border-2 border-primary/20">
                    <AvatarImage src={farmer.image} alt={farmer.name} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                      {farmer.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-lg truncate" data-testid={`text-farmer-name-${farmer.id}`}>
                        {farmer.name}
                      </h3>
                      {farmer.isActive && (
                        <Badge variant="secondary" className="text-xs">Active</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{farmer.location}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < farmer.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <Badge variant="outline" className="mb-3">{farmer.specialty}</Badge>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {farmer.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground" data-testid="text-no-farmers">No farmers found matching your search.</p>
        </div>
      )}
    </div>
  );
}
