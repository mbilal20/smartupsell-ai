import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ShoppingBag, Zap, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                AI-Powered Conversion Optimization
              </span>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              SmartUpsell AI
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Generate natural, conversion-optimized upsell recommendations for your Shopify products.
              Boost your average order value with AI-powered suggestions that feel authentic to your brand.
            </p>

            <div className="mt-10 flex items-center justify-center gap-4">
              <Button size="lg" data-testid="button-install">
                Install on Shopify
              </Button>
              <Button size="lg" variant="outline" data-testid="button-learn-more">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold" data-testid="text-feature-ai">
                AI-Powered Generation
              </h3>
            </div>
            <p className="text-muted-foreground">
              Advanced AI analyzes your products and generates 5-6 unique, compelling upsell suggestions
              tailored to each item in your catalog.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold" data-testid="text-feature-approval">
                Merchant Approval
              </h3>
            </div>
            <p className="text-muted-foreground">
              Review and approve suggestions before they go live. Regenerate options until you find the
              perfect upsell message for your customers.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold" data-testid="text-feature-seamless">
                Seamless Integration
              </h3>
            </div>
            <p className="text-muted-foreground">
              Works entirely within Shopify. No external dashboards, no complex setup. Approved upsells
              display automatically under your Add to Cart buttons.
            </p>
          </Card>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight" data-testid="text-how-it-works">
              How It Works
            </h2>
            <p className="mt-4 text-muted-foreground">
              Get started in minutes with our simple three-step process
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Install & Connect</h3>
              <p className="text-muted-foreground">
                Install the app from the Shopify App Store with one click. OAuth authentication keeps your store secure.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Review Suggestions</h3>
              <p className="text-muted-foreground">
                AI automatically generates upsell text for your products. Review and approve the best options from your admin.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Watch Sales Grow</h3>
              <p className="text-muted-foreground">
                Approved upsells appear on your product pages, driving higher conversions and increased AOV.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight" data-testid="text-pricing">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free, upgrade when you're ready
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <Card className="p-8 border-2">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-2">$0</div>
              <p className="text-muted-foreground">Perfect for getting started</p>
            </div>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>20 AI generations per month</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>Unlimited product approvals</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>Theme app extension included</span>
              </li>
            </ul>
            
            <Button className="w-full" variant="outline" data-testid="button-free-plan">
              Get Started Free
            </Button>
          </Card>

          <Card className="p-8 border-2 border-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-bl-lg">
              POPULAR
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-2">$9.99</div>
              <p className="text-muted-foreground">For growing businesses</p>
            </div>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span className="font-medium">Unlimited AI generations</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>Priority AI processing</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>Advanced customization options</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs">✓</span>
                </div>
                <span>Email support</span>
              </li>
            </ul>
            
            <Button className="w-full" data-testid="button-pro-plan">
              Upgrade to Pro
            </Button>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Boost Your Conversions?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join hundreds of Shopify merchants using SmartUpsell AI to increase their average order value
            with intelligent, AI-powered product recommendations.
          </p>
          <Button size="lg" variant="secondary" data-testid="button-cta-install">
            Install SmartUpsell AI Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 SmartUpsell AI. Built for Shopify merchants.</p>
            <p className="mt-2">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              {' • '}
              <a href="#" className="hover:text-foreground">Terms of Service</a>
              {' • '}
              <a href="#" className="hover:text-foreground">Support</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
