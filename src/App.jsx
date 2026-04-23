import React from 'react';
import { Box, Container } from '@mui/material';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';

export default function App() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <ProductForm />
        <ProductTable />
      </Box>
    </Container>
  );
}
