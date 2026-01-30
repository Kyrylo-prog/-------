import { render, screen, fireEvent } from '@testing-library/react';
import CityCard from '../src/components/CityCard';

const city = {
  id: 1,
  name: 'Kyiv',
  country: 'UA',
  temp: 5.4,
  description: 'cloudy',
  icon: '02d',
  updatedAt: Date.now()
};

test('renders city info and handles actions', () => {
  const onOpen = jest.fn();
  const onRefresh = jest.fn();
  const onRemove = jest.fn();

  render(<CityCard city={city} onOpen={onOpen} onRefresh={onRefresh} onRemove={onRemove} />);

  expect(screen.getByText('Kyiv')).toBeInTheDocument();
  expect(screen.getByText('cloudy')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /kyiv/i }));
  expect(onOpen).toHaveBeenCalledWith(city);

  fireEvent.click(screen.getByRole('button', { name: /оновити/i }));
  expect(onRefresh).toHaveBeenCalledWith(city);

  fireEvent.click(screen.getByRole('button', { name: /видалити/i }));
  expect(onRemove).toHaveBeenCalledWith(city.id);
});
