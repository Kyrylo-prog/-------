import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AddCityForm from '../src/components/AddCityForm';

test('submits city name and clears input', async () => {
  const onAddCity = jest.fn().mockResolvedValue(undefined);

  render(<AddCityForm onAddCity={onAddCity} isLoading={false} />);

  const input = screen.getByPlaceholderText(/львів/i);
  fireEvent.change(input, { target: { value: 'Odessa' } });
  fireEvent.click(screen.getByRole('button', { name: /додати/i }));

  await waitFor(() => expect(onAddCity).toHaveBeenCalledWith('Odessa'));
  expect(input.value).toBe('');
});

test('shows validation error', () => {
  const onAddCity = jest.fn().mockResolvedValue(undefined);
  render(<AddCityForm onAddCity={onAddCity} isLoading={false} />);

  fireEvent.click(screen.getByRole('button', { name: /додати/i }));
  expect(screen.getByText(/введіть назву міста/i)).toBeInTheDocument();
});
