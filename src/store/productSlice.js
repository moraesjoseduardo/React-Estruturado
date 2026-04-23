import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    idProduto: '',
    nomeProduto: '',
    categoria: '',
    unidade: '',
    peso: '',
    dimensoes: '',
    volume: '',
    tipoRecipiente: '',
    precoUnitario: '',
    marca: '',
    fornecedor: '',
    codigoBarras: '',
    quantidadeEstoque: '',
    descricao: '',
  },
  produtos: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },

    addProduct: (state) => {
      state.produtos.push({ ...state.formData });
    },

    clearForm: (state) => {
      state.formData = initialState.formData;
    },
  },
});

export const { updateField, addProduct, clearForm } = productSlice.actions;
export default productSlice.reducer;
