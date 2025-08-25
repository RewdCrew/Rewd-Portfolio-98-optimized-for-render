import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMerchSignup } from "@shared/schema";
import rewdLogo from "@assets/Rewd logo_1755702000922.png";

export default function MerchSection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const merchSignupMutation = useMutation({
    mutationFn: async (signupData: InsertMerchSignup) => {
      console.log("Frontend: About to call API with:", signupData);
      try {
        const response = await apiRequest("POST", "/api/merch-signup", signupData);
        console.log("Frontend: Got response status:", response.status);
        const result = await response.json();
        console.log("Frontend: Response data:", result);
        return result;
      } catch (error) {
        console.error("Frontend: API call failed:", error);
        throw error;
      }
    },
    onSuccess: () => {
      console.log("Frontend: Success callback triggered");
      setEmail("");
      toast({
        title: "Success!",
        description: "You'll be notified when the merch store launches!",
      });
    },
    onError: (error: any) => {
      console.error("Frontend: Error callback triggered with:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to sign up for notifications",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    merchSignupMutation.mutate({ email: email.trim() });
  };

  return (
    <section id="merch" className="py-20 bg-rewd-white">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-5xl font-black mb-4" data-testid="merch-title">
          Merch
        </h2>
        <p className="text-xl text-gray-600 mb-12" data-testid="merch-subtitle">Official merchandise coming soon</p>
        
        <Card className="bg-gray-100 shadow-lg max-w-4xl mx-auto" data-testid="merch-coming-soon-card">
          <CardContent className="p-16">
            <img 
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
              alt="Coming soon merchandise" 
              className="rounded-xl mb-8 w-full h-auto opacity-50"
              data-testid="merch-preview-image"
            />
            
            <h3 className="text-3xl font-bold mb-4" data-testid="merch-coming-soon-title">Coming Soon</h3>
            <p className="text-lg text-gray-600 mb-8" data-testid="merch-description">
              Get ready for exclusive REWD merchandise including t-shirts, hoodies, accessories, and more. Sign up to be notified when the store launches!
            </p>
            
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" data-testid="merch-signup-form">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1"
                required
                data-testid="input-merch-email"
              />
              <Button 
                type="submit" 
                className="bg-rewd-red hover:bg-red-700 text-rewd-white font-bold hover-scale transition-all duration-300"
                disabled={merchSignupMutation.isPending}
                data-testid="button-merch-notify"
              >
                {merchSignupMutation.isPending ? "Signing Up..." : "Notify Me"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
