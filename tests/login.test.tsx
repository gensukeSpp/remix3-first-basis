import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import { it, expect } from 'vitest';
import { LoginForm } from '../app/assets/LoginForm';
import { login } from '../app/routes/login';

it('should show token on successful login', async () => {
  render(<LoginForm />);
  fireEvent.change(screen.getByPlaceholderText('username'), {
    target: { value: 'test' },
  });
  fireEvent.click(screen.getByText('Login'));

  await waitFor(() => {
    expect(screen.getByRole('status')).toHaveTextContent('token:fake-jwt-token');
  });
});
