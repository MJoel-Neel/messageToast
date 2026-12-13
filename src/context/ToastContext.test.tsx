import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ToastProvider, useToast } from './ToastContext';

function Consumer() {
  const { toasts, showToast, removeToast } = useToast();
  return (
    <div>
      <button onClick={() => showToast({ message: 'Bonjour' })}>Ajouter</button>
      <button onClick={() => showToast({ message: 'Erreur', type: 'error' })}>Ajouter erreur</button>
      <span data-testid="count">{toasts.length}</span>
      {toasts.map((t) => (
        <div key={t.id} data-testid={`toast-${t.type}`}>
          {t.message}
          <button onClick={() => removeToast(t.id)}>Supprimer</button>
        </div>
      ))}
    </div>
  );
}

const renderWithProvider = () =>
  render(
    <ToastProvider>
      <Consumer />
    </ToastProvider>,
  );

describe('ToastContext', () => {
  it('ajoute un toast et l\'affiche', () => {
    renderWithProvider();
    fireEvent.click(screen.getByText('Ajouter'));
    expect(screen.getByText('Bonjour')).toBeInTheDocument();
    expect(screen.getByTestId('count')).toHaveTextContent('1');
  });

  it('attribue le bon type', () => {
    renderWithProvider();
    fireEvent.click(screen.getByText('Ajouter erreur'));
    expect(screen.getByTestId('toast-error')).toBeInTheDocument();
  });

  it('supprime un toast manuellement', () => {
    renderWithProvider();
    fireEvent.click(screen.getByText('Ajouter'));
    fireEvent.click(screen.getByText('Supprimer'));
    expect(screen.queryByText('Bonjour')).not.toBeInTheDocument();
  });

  it('retire automatiquement le toast après sa durée', () => {
    vi.useFakeTimers();
    renderWithProvider();
    fireEvent.click(screen.getByText('Ajouter'));
    expect(screen.getByText('Bonjour')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(4500);
    });

    expect(screen.queryByText('Bonjour')).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});