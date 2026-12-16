import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusPill } from './StatusPill';

describe('StatusPill', () => {
  it('states in-progress work as in progress', () => {
    render(<StatusPill status="in-progress" />);
    expect(screen.getByText('In progress')).toBeInTheDocument();
  });

  it('states completed work as completed', () => {
    render(<StatusPill status="completed" />);
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });
});
