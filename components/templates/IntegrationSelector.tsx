'use client';

import React, { useState } from 'react';
import { integrations, Integration } from '@/lib/integrations';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';

interface IntegrationSelectorProps {
  onSelect: (integration: Integration) => void;
  onClose: () => void;
}

export function IntegrationSelector({ onSelect, onClose }: IntegrationSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'database', name: 'Databases' },
    { id: 'auth', name: 'Authentication' },
    { id: 'storage', name: 'Storage' },
    { id: 'api', name: 'APIs' },
    { id: 'analytics', name: 'Analytics' },
    { id: 'payment', name: 'Payments' },
  ];

  const filteredIntegrations = selectedCategory === 'all'
    ? integrations
    : integrations.filter(i => i.category === selectedCategory);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Add Integration</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIntegrations.map((integration) => (
              <Card
                key={integration.id}
                hover
                onClick={() => {
                  onSelect(integration);
                  onClose();
                }}
                className="transform transition-transform hover:scale-105"
              >
                <CardBody>
                  <div className="text-3xl mb-3">{integration.icon}</div>
                  <h3 className="font-semibold mb-2">{integration.name}</h3>
                  <p className="text-gray-600 text-sm">{integration.description}</p>
                  <div className="mt-3">
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                      {integration.category}
                    </span>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
