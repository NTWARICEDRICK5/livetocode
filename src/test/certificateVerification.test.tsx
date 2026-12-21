import { render, screen, waitFor, cleanup } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
const { rpc, maybeSingle } = vi.hoisted(() => ({ rpc: vi.fn(), maybeSingle: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc } }));
vi.mock('@/components/Navbar', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
import Verify from '@/pages/Verify';
afterEach(() => { cleanup(); vi.clearAllMocks(); });
const open = (id: string) => render(<MemoryRouter initialEntries={['/verify/' + id]}><Routes><Route path="/verify/:certId" element={<Verify />} /></Routes></MemoryRouter>);
describe('Shared certificate verification', () => {
  it('requests one exact identifier and renders the public certificate', async () => {
    const id = '12345678-1234-1234-1234-123456789abc';
    maybeSingle.mockResolvedValue({ data: { id, course_name: 'Python', learner_name: 'Test Learner', score: 8, total: 10, issued_at: '2026-12-21' } });
    rpc.mockReturnValue({ maybeSingle });
    open(id);
    expect(await screen.findByRole('heading', { name: 'Test Learner' })).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith('verify_certificate', { certificate_id: id });
  });
  it('does not send invalid identifiers to the server', async () => {
    open('invalid');
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Certificate not found' })).toBeInTheDocument());
    expect(rpc).not.toHaveBeenCalled();
  });
  it('handles an unknown exact identifier without exposing other certificates', async () => {
    maybeSingle.mockResolvedValue({ data: null });
    rpc.mockReturnValue({ maybeSingle });
    open('00000000-0000-0000-0000-000000000000');
    expect(await screen.findByRole('heading', { name: 'Certificate not found' })).toBeInTheDocument();
  });
});
