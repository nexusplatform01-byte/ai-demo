'use client';

import React from 'react';
import { frameworks } from '@/lib/frameworks';
import { Card, CardBody } from '@/components/ui/Card';

interface FrameworkSelectorProps {
  onSelect: (frameworkId: string) => void;
}

export function FrameworkSelector({ onSelect }: FrameworkSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {frameworks.map((framework) => (
        <Card
          key={framework.id}
          hover
          onClick={() => onSelect(framework.id)}
          className="transform transition-transform hover:scale-105"
        >
          <CardBody className="text-center">
            <div className="text-5xl mb-4">{framework.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{framework.name}</h3>
            <p className="text-gray-600 text-sm">{framework.description}</p>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
