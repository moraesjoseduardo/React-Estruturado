import React from 'react';
import {
  Box, Button, FormControl, InputLabel, MenuItem,
  Paper, Select, TextField, Typography,
} from '@mui/material';

import { useSelector, useDispatch } from 'react-redux';
import { updateField, addProduct, clearForm } from '../store/productSlice';

export default function ProductForm() {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.product.formData);

  const handleChange = (event) => {
    const { name, value } = event.target;

    dispatch(updateField({ name, value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(addProduct());
    dispatch(clearForm());
  };

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h5">Produto</Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

        <TextField label="ID do Produto" name="idProduto" value={formData.idProduto} onChange={handleChange} fullWidth />

        <TextField label="Nome do Produto" name="nomeProduto" value={formData.nomeProduto} onChange={handleChange} fullWidth />

        <TextField label="Categoria" name="categoria" value={formData.categoria} onChange={handleChange} fullWidth />

        <FormControl fullWidth>
          <InputLabel>Unidade</InputLabel>
          <Select name="unidade" value={formData.unidade} onChange={handleChange}>
            <MenuItem value="">Selecione</MenuItem>
            <MenuItem value="UN">UN</MenuItem>
            <MenuItem value="KG">KG</MenuItem>
          </Select>
        </FormControl>

        <TextField label="Preço" name="precoUnitario" value={formData.precoUnitario} onChange={handleChange} fullWidth />

        <Button type="submit" variant="contained">
          Salvar
        </Button>
      </Box>
    </Paper>
  );
}
