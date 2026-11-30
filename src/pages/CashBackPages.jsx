import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
// Page text lives in src/content (same files as zil-remit-next's src/content/legal). Edit with compliance sign-off.
import termsHtml from '../content/wallet-cash-back-terms.html?raw';
import ratesHtml from '../content/wallet-cash-back-rates.html?raw';
import securityHtml from '../content/online-security-awareness-guide.html?raw';
import bpspHtml from '../content/bpsp-buyer-addendum.html?raw';
import depositHtml from '../content/deposit-insurance.html?raw';

// Styles the plain p/h2/ul/table markup in the content files.
const body = [
  'text-gray-700',
  '[&_p]:mb-6',
  '[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-4',
  '[&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-gray-900 [&_h3]:mt-6 [&_h3]:mb-3',
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_ul]:mb-6 [&_ol]:mb-6 [&_li]:mb-2',
  '[&_strong]:text-gray-900',
  '[&_a]:text-blue-700 [&_a]:underline hover:[&_a]:text-blue-900',
  '[&_table]:w-full [&_table]:border [&_table]:border-gray-200 [&_table]:text-left [&_table]:mb-4',
  '[&_th]:bg-gray-100 [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-gray-900 [&_th]:border-b [&_th]:border-gray-200',
  '[&_td]:px-4 [&_td]:py-3',
].join(' ');

function CashBackPage({ title, html }) {
  useEffect(() => {
    document.title = `${title} | ZilRemit`;
  }, [title]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{title}</h1>
          <div className={`${body} overflow-x-auto`} dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function WalletCashBackTerms() {
  return <CashBackPage title="Zil Wallet Cash Back Program Terms" html={termsHtml} />;
}

export function WalletCashBackRates() {
  return <CashBackPage title="Zil Wallet cash back rate" html={ratesHtml} />;
}

export function OnlineSecurityAwarenessGuide() {
  return <CashBackPage title="Customer Online Security Awareness Guide" html={securityHtml} />;
}

export function BpspBuyerAddendum() {
  return <CashBackPage title="Business Payment Solution Provider (BPSP) Buyer Addendum" html={bpspHtml} />;
}

export function DepositInsurance() {
  return <CashBackPage title="Deposit Insurance Notice" html={depositHtml} />;
}
