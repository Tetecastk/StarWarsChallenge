import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import App from './App';

jest.mock('axios');

test('renders the app shell', async () => {
  axios.get.mockResolvedValue({ data: { results: [] } });
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(await screen.findByText('show')).toBeInTheDocument();
});
