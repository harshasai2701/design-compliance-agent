import React from 'react';
import { createRoot } from 'react-dom/client';
import BootstrapComplianceDemo from './components/BootstrapComplianceDemo';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<BootstrapComplianceDemo />);