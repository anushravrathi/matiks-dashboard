import { render, screen } from '@testing-library/react';
import App from './App';

// Mock Vercel Analytics
jest.mock('@vercel/analytics/react', () => ({
  Analytics: () => null,
}));

test('renders Matiks Strategic Brief', () => {
  render(<App />);
  const headingElement = screen.getByText(/Matiks: The First-Experience Problem/i);
  expect(headingElement).toBeInTheDocument();
});
