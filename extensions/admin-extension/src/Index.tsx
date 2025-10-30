import { Page, Layout, Card, Text, Button, Badge, Spinner, EmptyState } from '@shopify/polaris';
import { useState, useEffect } from 'react';
import { authenticatedFetch } from './app-bridge-wrapper';

interface UpsellSuggestion {
  productId: string;
  productTitle: string;
  productImage?: string;
  suggestions: string[];
  approvedText?: string;
  status: 'pending' | 'approved' | 'regenerating';
}

export default function AdminExtension() {
  const [suggestions, setSuggestions] = useState<UpsellSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      
      // Get shop from URL parameters (provided by Shopify)
      const params = new URLSearchParams(
        typeof window !== 'undefined' ? window.location.search : ''
      );
      const shop = params.get('shop');
      
      if (!shop) {
        console.warn('No shop parameter found');
        setSuggestions([]);
        return;
      }
      
      // Use authenticated fetch through App Bridge
      const response = await authenticatedFetch(`/api/upsells/${encodeURIComponent(shop)}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }
      
      const data = await response.json();
      setSuggestions(data);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (productId: string, text: string) => {
    try {
      const params = new URLSearchParams(
        typeof window !== 'undefined' ? window.location.search : ''
      );
      const shop = params.get('shop');
      
      if (!shop) {
        console.error('No shop parameter');
        return;
      }
      
      const response = await authenticatedFetch('/api/upsells/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          shop,
          selectedText: text,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to approve suggestion');
      }
      
      // Refresh suggestions
      await fetchSuggestions();
    } catch (error) {
      console.error('Error approving suggestion:', error);
    }
  };

  const handleRegenerate = async (productId: string) => {
    try {
      const params = new URLSearchParams(
        typeof window !== 'undefined' ? window.location.search : ''
      );
      const shop = params.get('shop');
      
      if (!shop) {
        console.error('No shop parameter');
        return;
      }
      
      // Update UI optimistically
      setSuggestions(prev =>
        prev.map(s =>
          s.productId === productId
            ? { ...s, status: 'regenerating' as const }
            : s
        )
      );
      
      const response = await authenticatedFetch('/api/upsells/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          shop,
          forceRegenerate: true,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to regenerate suggestions');
      }
      
      // Refresh suggestions
      await fetchSuggestions();
    } catch (error) {
      console.error('Error regenerating:', error);
      // Refresh to reset status
      await fetchSuggestions();
    }
  };

  if (loading) {
    return (
      <Page title="SmartUpsell AI">
        <Layout>
          <Layout.Section>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
                <Spinner size="large" />
              </div>
            </Card>
          </Layout.Section>
        </Layout>
      </Page>
    );
  }

  if (suggestions.length === 0) {
    return (
      <Page title="SmartUpsell AI">
        <Layout>
          <Layout.Section>
            <EmptyState
              heading="No products with AI suggestions yet"
              image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
            >
              <p>When you create or update products, AI will automatically generate upsell suggestions.</p>
              <p style={{ marginTop: '12px' }}>
                Create your first product or trigger AI generation on existing products to get started.
              </p>
            </EmptyState>
          </Layout.Section>
        </Layout>
      </Page>
    );
  }

  return (
    <Page
      title="SmartUpsell AI"
      subtitle="Review and approve AI-generated upsell suggestions for your products"
    >
      <Layout>
        {suggestions.map((suggestion) => (
          <Layout.Section key={suggestion.productId}>
            <Card>
              <div style={{ padding: '16px' }}>
                {/* Product Header */}
                <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'center' }}>
                  {suggestion.productImage && (
                    <img
                      src={suggestion.productImage}
                      alt={suggestion.productTitle}
                      style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                  )}
                  <div style={{ flex: 1 }}>
                    <Text variant="headingMd" as="h2">
                      {suggestion.productTitle}
                    </Text>
                  </div>
                  <Badge status={suggestion.status === 'approved' ? 'success' : 'attention'}>
                    {suggestion.status === 'approved' ? 'Approved' : 'Needs Review'}
                  </Badge>
                </div>

                {/* Suggestions Grid */}
                <div style={{ display: 'grid', gap: '12px' }}>
                  {suggestion.suggestions.map((text, index) => (
                    <div
                      key={index}
                      style={{
                        padding: '12px',
                        border: '1px solid #E1E3E5',
                        borderRadius: '8px',
                        backgroundColor: suggestion.approvedText === text ? '#F6F6F7' : 'white',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                        <Text as="p">{text}</Text>
                        {suggestion.approvedText !== text && (
                          <Button
                            size="slim"
                            onClick={() => handleApprove(suggestion.productId, text)}
                          >
                            Approve
                          </Button>
                        )}
                        {suggestion.approvedText === text && (
                          <Badge status="success">Active</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    onClick={() => handleRegenerate(suggestion.productId)}
                    loading={suggestion.status === 'regenerating'}
                  >
                    Regenerate Suggestions
                  </Button>
                </div>
              </div>
            </Card>
          </Layout.Section>
        ))}
      </Layout>
    </Page>
  );
}
