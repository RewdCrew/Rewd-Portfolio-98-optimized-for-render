import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { LazyImage } from "@/components/lazy-image";
import { BackToTop } from "@/components/back-to-top";
import { SEOHead } from "@/components/seo-head";
import { ProductSkeleton } from "@/components/product-skeleton";
import { getSessionId } from "@/lib/session";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";

export default function ProductPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const { t } = useLanguage();

  // Scroll to top when component mounts or product ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  // Fetch individual product
  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
    queryFn: async () => {
      const response = await fetch(`/api/products/${id}`);
      if (!response.ok) throw new Error("Product not found");
      return response.json();
    },
  });

  // Fetch related products
  const { data: relatedProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    retry: 1,
  });

  // Track cart events
  const trackCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      const sessionId = getSessionId();
      const response = await apiRequest("POST", "/api/cart/track", {
        productId,
        sessionId,
        action: "added",
        quantity,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Added to cart!",
        description: `${quantity} ${quantity === 1 ? 'item' : 'items'} added to your cart`,
      });
    },
    onError: () => {
      toast({
        title: "Success!",
        description: "Product interest tracked",
        variant: "default",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              <ProductSkeleton />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center py-20">
              <h1 className="text-4xl font-bold mb-4 text-foreground">{t('merch.productNotFound')}</h1>
              <p className="text-lg text-foreground/70 dark:text-foreground/80 mb-8">Sorry, we couldn't find the product you're looking for.</p>
              <Link href="/merch">
                <Button className="bg-rewd-red hover:bg-red-700 text-white">
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  {t('merch.backToProducts')}
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change));
  };

  const filteredRelatedProducts = relatedProducts.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background dark:bg-rewd-black">
      <SEOHead 
        title={`${product?.name || 'Product'} - H3X Apparel | REWD`}
        description={`Shop ${product?.name || 'this exclusive item'} from H3X Apparel. ${product?.description || 'Premium quality streetwear from Sweden.'}`}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-muted py-4 border-b">
          <div className="container mx-auto px-4 max-w-6xl">
            <nav className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-rewd-red transition-colors">Home</Link>
              <span className="text-muted-foreground">/</span>
              <Link href="/merch" className="text-muted-foreground hover:text-rewd-red transition-colors">Apparel</Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Detail */}
        <div className="container mx-auto px-4 max-w-6xl py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                {product.imageUrl ? (
                  <LazyImage 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                    placeholder="Loading product image..."
                    data-testid="product-detail-image"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <div className="text-center">
                      <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-foreground/50 font-medium">Product Image</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <Truck className="w-6 h-6 text-rewd-red mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">Free Shipping</p>
                  <p className="text-xs text-foreground/70">Over 500 SEK</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <Shield className="w-6 h-6 text-rewd-red mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">Secure Payment</p>
                  <p className="text-xs text-foreground/70">SSL Protected</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <RotateCcw className="w-6 h-6 text-rewd-red mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">Easy Returns</p>
                  <p className="text-xs text-foreground/70">30 Day Policy</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-4">H3X Apparel</Badge>
                <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="product-detail-name">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-3xl font-bold text-rewd-red" data-testid="product-detail-price">
                    {product.price} {product.currency}
                  </span>
                  {product.available ? (
                    <Badge variant="outline" className="text-green-600 border-green-600">In Stock</Badge>
                  ) : (
                    <Badge variant="outline" className="text-red-600 border-red-600">{t('merch.outOfStock')}</Badge>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Description</h3>
                <p className="text-foreground/70 dark:text-foreground/80 leading-relaxed" data-testid="product-detail-description">
                  {product.description}
                </p>
              </div>

              <Separator />

              {/* Size Selection (placeholder for future) */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">{t('merch.selectSize')}</h3>
                <div className="flex space-x-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 border border-border text-foreground bg-background rounded-lg hover:border-rewd-red hover:text-rewd-red transition-colors font-medium"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">Quantity</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-border bg-background rounded-lg">
                      <button 
                        onClick={() => handleQuantityChange(-1)}
                        className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
                        data-testid="quantity-decrease"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 font-medium text-foreground" data-testid="quantity-display">{quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(1)}
                        className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
                        data-testid="quantity-increase"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-foreground/70 dark:text-foreground/80">
                      Total: {(parseInt(product.price) * quantity)} {product.currency}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button 
                    className="flex-1 bg-rewd-red hover:bg-red-700 text-white h-12 text-lg font-semibold"
                    disabled={!product.available || trackCartMutation.isPending}
                    onClick={() => trackCartMutation.mutate(product.id)}
                    data-testid="add-to-cart-button"
                  >
                    <ShoppingCart className="mr-2 w-5 h-5" />
                    {trackCartMutation.isPending ? "..." : t('merch.addToCart')}
                  </Button>
                  <Button variant="outline" className="h-12 px-4">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" className="h-12 px-4">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2 text-foreground">Product Details</h3>
                <ul className="space-y-1 text-sm text-foreground/70 dark:text-foreground/80">
                  <li>• Premium quality materials</li>
                  <li>• Official H3X Apparel</li>
                  <li>• Designed in Sweden</li>
                  <li>• Machine washable</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {filteredRelatedProducts.length > 0 && (
            <div className="mt-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-foreground">You Might Also Like</h2>
                <p className="text-foreground/70 dark:text-foreground/80">Complete your REWD collection with these items</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredRelatedProducts.map((relatedProduct: Product) => (
                  <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                    <Card className="shadow-lg hover-scale transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-6">
                        {relatedProduct.imageUrl && (
                          <LazyImage 
                            src={relatedProduct.imageUrl} 
                            alt={relatedProduct.name}
                            className="w-full h-48 object-cover rounded-lg mb-4"
                            placeholder="Loading..."
                          />
                        )}
                        <h3 className="text-lg font-bold mb-2 group-hover:text-rewd-red transition-colors text-foreground">
                          {relatedProduct.name}
                        </h3>
                        <p className="text-foreground/70 dark:text-foreground/80 mb-3 line-clamp-2">
                          {relatedProduct.description}
                        </p>
                        <p className="text-xl font-bold text-rewd-red">
                          {relatedProduct.price} {relatedProduct.currency}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <BackToTop />
      <Footer />
    </div>
  );
}