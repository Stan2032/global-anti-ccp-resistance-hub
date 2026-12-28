import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

import IPACMembers from '../components/IPACMembers';

describe('IPACMembers', () => {
  it('renders the header with title', () => {
    render(<IPACMembers />);
    expect(screen.getByText('Inter-Parliamentary Alliance on China (IPAC)')).toBeTruthy();
  });

  it('renders overview description', () => {
    render(<IPACMembers />);
    expect(screen.getByText(/cross-party group of legislators/)).toBeTruthy();
  });

  it('renders overview statistics', () => {
    render(<IPACMembers />);
    expect(screen.getByText('253')).toBeTruthy();
    expect(screen.getByText('Legislators')).toBeTruthy();
    expect(screen.getByText('43')).toBeTruthy();
    expect(screen.getByText('Countries')).toBeTruthy();
    expect(screen.getByText('2020')).toBeTruthy();
    expect(screen.getByText('Founded')).toBeTruthy();
  });

  it('renders country filter buttons', () => {
    render(<IPACMembers />);
    expect(screen.getByText('All Countries')).toBeTruthy();
    // Country names appear in both filter buttons and section headers
    expect(screen.getAllByText(/United States/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/United Kingdom/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/European Parliament/).length).toBeGreaterThanOrEqual(1);
  });

  it('renders all countries by default', () => {
    render(<IPACMembers />);
    expect(screen.getByText('Sen. Jeff Merkley')).toBeTruthy();
    expect(screen.getByText('Sir Iain Duncan Smith MP')).toBeTruthy();
    expect(screen.getByText('Miriam Lexmann MEP')).toBeTruthy();
    expect(screen.getByText('Rep. Gen Nakatani')).toBeTruthy();
  });

  it('filters by US co-chairs', () => {
    render(<IPACMembers />);
    // Click the US filter button
    const usButtons = screen.getAllByText(/United States/);
    fireEvent.click(usButtons[0]);
    expect(screen.getByText('Sen. Jeff Merkley')).toBeTruthy();
    expect(screen.getByText('Rep. John Moolenaar')).toBeTruthy();
    expect(screen.queryByText('Sir Iain Duncan Smith MP')).toBeFalsy();
    expect(screen.queryByText('Miriam Lexmann MEP')).toBeFalsy();
  });

  it('filters by UK members', () => {
    render(<IPACMembers />);
    const ukButtons = screen.getAllByText(/United Kingdom/);
    fireEvent.click(ukButtons[0]);
    expect(screen.getByText('Sir Iain Duncan Smith MP')).toBeTruthy();
    expect(screen.getByText('Baroness Kennedy of the Shaws')).toBeTruthy();
    expect(screen.queryByText('Sen. Jeff Merkley')).toBeFalsy();
  });

  it('returns to all countries when All Countries is clicked', () => {
    render(<IPACMembers />);
    const ukButtons = screen.getAllByText(/United Kingdom/);
    fireEvent.click(ukButtons[0]);
    expect(screen.queryByText('Sen. Jeff Merkley')).toBeFalsy();
    fireEvent.click(screen.getByText('All Countries'));
    expect(screen.getByText('Sen. Jeff Merkley')).toBeTruthy();
  });

  it('shows party affiliations', () => {
    render(<IPACMembers />);
    // Party labels in parentheses
    expect(screen.getAllByText('(Republican Party)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('(Democratic Party)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('(Conservative Party)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('(Alliance 90/The Greens)').length).toBeGreaterThan(0);
  });

  it('highlights chair roles', () => {
    render(<IPACMembers />);
    const coChairs = screen.getAllByText('Co-Chair');
    expect(coChairs.length).toBeGreaterThan(0);
  });

  it('renders what IPAC works on', () => {
    render(<IPACMembers />);
    expect(screen.getByText('What IPAC works on')).toBeTruthy();
    expect(screen.getByText('The rights of Uyghurs and Tibetans')).toBeTruthy();
    expect(screen.getByText('Forced labour and economic dependence on China')).toBeTruthy();
    expect(screen.getByText('Taiwan')).toBeTruthy();
  });

  it('renders resources section', () => {
    render(<IPACMembers />);
    expect(screen.getByText('Resources')).toBeTruthy();
    expect(screen.getByText('IPAC Official Website')).toBeTruthy();
    expect(screen.getByText('US CECC')).toBeTruthy();
  });
});
