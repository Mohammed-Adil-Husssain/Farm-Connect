import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePageTitle } from "@/hooks/use-page-title";
import {
  Shield, Users, ShoppingBasket, Mail, Plus, Trash2, Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { LoginDialog } from "@/components/login-dialog";
import { useAuth } from "@/lib/auth-context";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertFarmerSchema, insertProduceSchema, type Farmer, type Produce, type Contact } from "@shared/schema";
import { z } from "zod";

const farmerFormSchema = insertFarmerSchema.extend({
  name: z.string().min(2, "Name is required"),
  location: z.string().min(2, "Location is required"),
  specialty: z.string().min(2, "Specialty is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  image: z.string().min(1, "Image URL is required"),
  rating: z.coerce.number().min(1).max(5),
});

const produceFormSchema = insertProduceSchema.extend({
  name: z.string().min(2, "Name is required"),
  category: z.string().min(2, "Category is required"),
  price: z.string().min(1, "Price is required"),
  unit: z.string().min(1, "Unit is required"),
  farmerId: z.string().min(1, "Farmer ID is required"),
  farmerName: z.string().min(1, "Farmer name is required"),
  image: z.string().min(1, "Image URL is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

function AddFarmerDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm({
    resolver: zodResolver(farmerFormSchema),
    defaultValues: {
      name: "", location: "", specialty: "", description: "",
      image: "/images/farmer-1.png", rating: 5, isActive: true,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof farmerFormSchema>) => {
      const res = await apiRequest("POST", "/api/farmers", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/farmers"] });
      toast({ title: "Farmer added successfully" });
      setOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to add farmer", variant: "destructive" });
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-add-farmer">
          <Plus className="h-4 w-4 mr-2" /> Add Farmer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Farmer</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem><FormLabel>Name</FormLabel><FormControl><Input data-testid="input-farmer-name" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="location" render={({ field }) => (
              <FormItem><FormLabel>Location</FormLabel><FormControl><Input data-testid="input-farmer-location" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="specialty" render={({ field }) => (
              <FormItem><FormLabel>Specialty</FormLabel><FormControl><Input data-testid="input-farmer-specialty" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="image" render={({ field }) => (
              <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input data-testid="input-farmer-image" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="rating" render={({ field }) => (
              <FormItem><FormLabel>Rating (1-5)</FormLabel><FormControl><Input type="number" min={1} max={5} data-testid="input-farmer-rating" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea data-testid="input-farmer-description" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-farmer">
              {mutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Add Farmer
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function AddProduceDialog({ farmers }: { farmers: Farmer[] }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm({
    resolver: zodResolver(produceFormSchema),
    defaultValues: {
      name: "", category: "", price: "", unit: "lb",
      farmerId: "", farmerName: "", image: "/images/produce-tomatoes.png",
      description: "", inStock: true,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof produceFormSchema>) => {
      const res = await apiRequest("POST", "/api/produce", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/produce"] });
      toast({ title: "Produce added successfully" });
      setOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to add produce", variant: "destructive" });
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-add-produce">
          <Plus className="h-4 w-4 mr-2" /> Add Produce
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Produce</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem><FormLabel>Name</FormLabel><FormControl><Input data-testid="input-produce-name" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="category" render={({ field }) => (
              <FormItem><FormLabel>Category</FormLabel><FormControl><Input placeholder="e.g. Vegetables, Fruits" data-testid="input-produce-category" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="price" render={({ field }) => (
                <FormItem><FormLabel>Price</FormLabel><FormControl><Input placeholder="2.99" data-testid="input-produce-price" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="unit" render={({ field }) => (
                <FormItem><FormLabel>Unit</FormLabel><FormControl><Input placeholder="lb, bunch, each" data-testid="input-produce-unit" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
            <FormField control={form.control} name="farmerName" render={({ field }) => (
              <FormItem><FormLabel>Farmer Name</FormLabel><FormControl><Input data-testid="input-produce-farmer-name" {...field} onChange={(e) => {
                field.onChange(e);
                const match = farmers.find(f => f.name === e.target.value);
                if (match) form.setValue("farmerId", match.id);
              }} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="farmerId" render={({ field }) => (
              <FormItem><FormLabel>Farmer ID</FormLabel><FormControl><Input data-testid="input-produce-farmer-id" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="image" render={({ field }) => (
              <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input data-testid="input-produce-image" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea data-testid="input-produce-desc" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-produce">
              {mutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Add Produce
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function Admin() {
  usePageTitle("Admin Dashboard | FarmConnect", "Manage farmers, produce, and contact messages from the admin dashboard.");
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: farmers, isLoading: farmersLoading } = useQuery<Farmer[]>({ queryKey: ["/api/farmers"] });
  const { data: produceItems, isLoading: produceLoading } = useQuery<Produce[]>({ queryKey: ["/api/produce"] });
  const { data: contactMessages, isLoading: contactsLoading } = useQuery<Contact[]>({ queryKey: ["/api/contacts"] });

  const deleteFarmerMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/farmers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/farmers"] });
      toast({ title: "Farmer removed" });
    },
  });

  const deleteProduceMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/produce/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/produce"] });
      toast({ title: "Produce removed" });
    },
  });

  const deleteContactMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/contacts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      toast({ title: "Message removed" });
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold mb-2" data-testid="text-admin-auth-title">Admin Panel</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          Sign in with admin credentials to access the management dashboard.
        </p>
        <LoginDialog
          title="Admin Sign In"
          description="Enter admin credentials to access the dashboard."
        />
      </div>
    );
  }

  const totalFarmers = farmers?.length || 0;
  const totalProduce = produceItems?.length || 0;
  const totalMessages = contactMessages?.length || 0;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2" data-testid="text-admin-title">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage farmers, produce, and view contact messages.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold" data-testid="text-stat-farmers">{totalFarmers}</p>
              <p className="text-sm text-muted-foreground">Farmers</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-chart-2/10">
              <ShoppingBasket className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <p className="text-2xl font-bold" data-testid="text-stat-produce">{totalProduce}</p>
              <p className="text-sm text-muted-foreground">Products</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-chart-3/10">
              <Mail className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <p className="text-2xl font-bold" data-testid="text-stat-messages">{totalMessages}</p>
              <p className="text-sm text-muted-foreground">Messages</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="farmers" className="space-y-4">
        <TabsList data-testid="tabs-admin">
          <TabsTrigger value="farmers" data-testid="tab-farmers">Farmers</TabsTrigger>
          <TabsTrigger value="produce" data-testid="tab-produce">Produce</TabsTrigger>
          <TabsTrigger value="messages" data-testid="tab-messages">Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="farmers">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Manage Farmers</CardTitle>
              <AddFarmerDialog />
            </CardHeader>
            <CardContent className="p-0">
              {farmersLoading ? (
                <div className="p-6 space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Specialty</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {farmers?.map((farmer) => (
                        <TableRow key={farmer.id} data-testid={`row-farmer-${farmer.id}`}>
                          <TableCell className="font-medium">{farmer.name}</TableCell>
                          <TableCell>{farmer.location}</TableCell>
                          <TableCell>{farmer.specialty}</TableCell>
                          <TableCell>
                            <Badge variant={farmer.isActive ? "secondary" : "destructive"}>
                              {farmer.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => deleteFarmerMutation.mutate(farmer.id)}
                              disabled={deleteFarmerMutation.isPending}
                              data-testid={`button-delete-farmer-${farmer.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {(!farmers || farmers.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No farmers yet. Add your first farmer above.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="produce">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Manage Produce</CardTitle>
              <AddProduceDialog farmers={farmers || []} />
            </CardHeader>
            <CardContent className="p-0">
              {produceLoading ? (
                <div className="p-6 space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Farmer</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {produceItems?.map((item) => (
                        <TableRow key={item.id} data-testid={`row-produce-${item.id}`}>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>{item.category}</TableCell>
                          <TableCell>${item.price}/{item.unit}</TableCell>
                          <TableCell>{item.farmerName}</TableCell>
                          <TableCell>
                            <Badge variant={item.inStock ? "secondary" : "destructive"}>
                              {item.inStock ? "In Stock" : "Out"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => deleteProduceMutation.mutate(item.id)}
                              disabled={deleteProduceMutation.isPending}
                              data-testid={`button-delete-produce-${item.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {(!produceItems || produceItems.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No produce yet. Add your first product above.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Contact Messages</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {contactsLoading ? (
                <div className="p-6 space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead className="max-w-[200px]">Message</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contactMessages?.map((msg) => (
                        <TableRow key={msg.id} data-testid={`row-message-${msg.id}`}>
                          <TableCell className="font-medium">{msg.name}</TableCell>
                          <TableCell>{msg.email}</TableCell>
                          <TableCell>{msg.subject}</TableCell>
                          <TableCell className="max-w-[200px] truncate">{msg.message}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => deleteContactMutation.mutate(msg.id)}
                              disabled={deleteContactMutation.isPending}
                              data-testid={`button-delete-message-${msg.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {(!contactMessages || contactMessages.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No messages yet.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
