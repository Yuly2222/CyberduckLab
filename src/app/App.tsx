import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Configurator } from './components/Configurator';
import { ProductPreview3D } from './components/ProductPreview3D';
import { Benefits } from './components/Benefits';
import { Footer } from './components/Footer';

export interface ConfigState {
  product: string;
  shape: string;
  size: string;
  customSize: number;
  numColors: number;
  colors: string[];
  finishes: string[];
  quantity: number;
  uploadedImage: string | null;
  comments: string;
}

const defaultConfig: ConfigState = {
  product: 'pines',
  shape: 'circular',
  size: '5cm',
  customSize: 8,
  numColors: 1,
  colors: ['#A855F7', '#3B82F6', '#06B6D4', '#FF0080', '#FBBF24'],
  finishes: [],
  quantity: 10,
  uploadedImage: null,
  comments: '',
};

export default function App() {
  const [config, setConfig] = useState<ConfigState>(defaultConfig);

  const updateConfig = useCallback((updates: Partial<ConfigState>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  }, []);

  return (
    <div style={{ background: '#FAFAFA', minHeight: '100vh', color: '#111118' }}>
      <Header />
      <Hero />
      <Configurator config={config} onUpdate={updateConfig} />
      <ProductPreview3D
        shape={config.shape}
        colors={config.colors}
        size={config.size}
        numColors={config.numColors}
        uploadedImage={config.uploadedImage}
      />
      <Benefits />
      <Footer />
    </div>
  );
}
