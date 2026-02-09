import { useQuery } from "@tanstack/react-query";
import { Search, ShoppingBasket, Filter } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/use-page-title";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LoginDialog } from "@/components/login-dialog";
import { useAuth } from "@/lib/auth-context";
import type { Produce } from "@shared/schema";

function ProduceSkeleton() {
  return (
    <Card>
      <Skeleton className="h-48 w-full rounded-t-md rounded-b-none" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-full" />
      </CardContent>
    </Card>
  );
}

export default function Customers() {
  usePageTitle("Fresh Produce | FarmConnect", "Browse and shop farm-fresh organic produce from trusted local farmers at fair prices.");
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { data: produceItems, isLoading } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
  });

  const categories = produceItems
    ? ["all", ...Array.from(new Set(produceItems.map((p) => p.category)))]
    : ["all"];

  const filtered = produceItems?.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.farmerName.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory;
  });

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <ShoppingBasket className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold mb-2" data-testid="text-customers-auth-title">Fresh Produce</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          Sign in to browse fresh produce from our network of local farmers.
        </p>
        <LoginDialog
          title="Sign in to browse Produce"
          description="Access our marketplace of farm-fresh products."
        />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2" data-testid="text-customers-title">
          Fresh Produce
        </h1>
        <p className="text-muted-foreground">
          Browse and discover fresh, organic produce from our trusted farmers.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search produce or farmer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
            data-testid="input-search-produce"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[160px]" data-testid="select-category">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} data-testid={`select-item-${cat}`}>
                {cat === "all" ? "All Categories" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProduceSkeleton key={i} />
          ))}
        </div>
      ) : filtered && filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <Card key={item.id} className="overflow-visible hover-elevate" data-testid={`card-produce-${item.id}`}>
              <div className="aspect-square overflow-hidden rounded-t-md">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300"
                  data-testid={`img-produce-${item.id}`}
                />
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold" data-testid={`text-produce-name-${item.id}`}>{item.name}</h3>
                  <Badge variant={item.inStock ? "secondary" : "destructive"} className="text-xs shrink-0">
                    {item.inStock ? "In Stock" : "Out of Stock"}
                  </Badge>
                </div>
                <p className="text-lg font-bold text-primary mt-1" data-testid={`text-produce-price-${item.id}`}>
                  ${item.price}<span className="text-xs font-normal text-muted-foreground">/{item.unit}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  by {item.farmerName}
                </p>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {item.description}
                </p>
                <div className="mt-3">
                  <Badge variant="outline" className="text-xs">{item.category}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground" data-testid="text-no-produce">No produce found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
