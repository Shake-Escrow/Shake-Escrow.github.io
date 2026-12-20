import React from 'react';
import { ArrowLeftRight, CheckCircle2, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import Section from '../common/section';
import CopyAddressButton from '../common/copy-address-button';
import { GlossaryText } from '../common/glossary-text';
import {
  BASE_MAINNET_CONTRACTS,
  TON_MAINNET_CONTRACTS,
  type MainnetContractEntry,
} from '../../config/lendingContracts';
import { useContent } from '../../hooks/useContent';

const pillarIcons = [ShieldCheck, Scale, ArrowLeftRight];

const ProtocolTrust: React.FC = () => {
  const siteContent = useContent('sitecontent');
  const trust = siteContent.home.protocolTrust;

  const renderContractRow = (contract: MainnetContractEntry, explorerLabel: string) => (
    <li
      key={contract.id}
      className="rounded-2xl border border-gray-200/80 bg-[#f7f9fb] p-4 flex flex-col gap-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-sm font-bold text-secondary-dark">
          <GlossaryText text={trust.contractRoles[contract.roleKey]} />
        </span>
        <span className="font-mono text-xs text-secondary">{contract.name}</span>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
        <code
          id={contract.id}
          className="font-mono text-xs sm:text-sm text-secondary-dark break-all select-all"
        >
          {contract.address}
        </code>
        <CopyAddressButton
          targetId={contract.id}
          ariaLabel={`${trust.copyAddressLabel}: ${contract.name}`}
          copiedLabel={trust.copiedLabel}
          failedLabel={trust.copyFailedLabel}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-0.5 text-xs font-body font-semibold">
        <a
          href={contract.explorerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-secondary-dark underline decoration-secondary-dark/30 underline-offset-4 hover:opacity-75"
        >
          <span>{explorerLabel}</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
        {contract.sourcifyUrl && (
          <a
            href={contract.sourcifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-800 underline decoration-emerald-700/30 underline-offset-4 hover:opacity-75"
          >
            <span>{trust.sourcifyLabel}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );

  return (
    <Section id="verified-contracts" bgColor="bg-[#f7f9fb]" className="py-16 md:py-24 border-y border-gray-200/70">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-4">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>{trust.badge}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-secondary-dark leading-tight">
            {trust.headline}
          </h2>
          <p className="mt-4 font-body text-base sm:text-lg text-secondary leading-relaxed">
            <GlossaryText text={trust.subhead} />
          </p>
        </div>

        {/* 3 Architecture & Safeguard Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {trust.pillars.map((pillar: { title: string; description: string }, index: number) => {
            const Icon = pillarIcons[index] || ShieldCheck;
            return (
              <article
                key={pillar.title}
                className="rounded-3xl bg-white p-6 sm:p-7 border border-gray-200/80 shadow-xs flex flex-col"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary-dark text-accent mb-4">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-secondary-dark leading-snug">
                  <GlossaryText text={pillar.title} />
                </h3>
                <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                  <GlossaryText text={pillar.description} />
                </p>
              </article>
            );
          })}
        </div>

        {/* Verified Mainnet Contracts */}
        <div className="mt-12">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl sm:text-3xl text-secondary-dark">
              {trust.contractsHeading}
            </h3>
            <p className="mt-2 font-body text-sm sm:text-base text-secondary max-w-2xl mx-auto">
              {trust.contractsSubhead}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Base Mainnet Card */}
            <article className="rounded-3xl bg-white p-6 sm:p-7 border border-gray-200 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
                <div>
                  <h4 className="font-display text-xl text-secondary-dark">
                    {BASE_MAINNET_CONTRACTS.networkName}
                  </h4>
                  <p className="font-body text-xs text-secondary mt-0.5">
                    Chain ID {BASE_MAINNET_CONTRACTS.chainId}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-body text-xs font-semibold text-emerald-900">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{trust.baseVerifiedBadge}</span>
                </span>
              </div>

              <ul className="space-y-3">
                {BASE_MAINNET_CONTRACTS.primary.map((contract) =>
                  renderContractRow(contract, trust.baseScanLabel),
                )}
              </ul>

              <details className="mt-4 group">
                <summary className="cursor-pointer list-none inline-flex items-center gap-2 font-body text-xs sm:text-sm font-semibold text-secondary-dark hover:opacity-80 py-1.5">
                  <span>{trust.baseSupportingToggle}</span>
                </summary>
                <ul className="mt-3 space-y-3">
                  {BASE_MAINNET_CONTRACTS.supporting.map((contract) =>
                    renderContractRow(contract, trust.baseScanLabel),
                  )}
                </ul>
              </details>

              <details className="mt-2 group">
                <summary className="cursor-pointer list-none inline-flex items-center gap-2 font-body text-xs sm:text-sm font-semibold text-secondary hover:opacity-80 py-1.5">
                  <span>{trust.baseLegacyToggle}</span>
                </summary>
                <ul className="mt-3 space-y-3">
                  {BASE_MAINNET_CONTRACTS.legacy.map((contract) =>
                    renderContractRow(contract, trust.baseScanLabel),
                  )}
                </ul>
              </details>
            </article>

            {/* TON Mainnet Card */}
            <article className="rounded-3xl bg-white p-6 sm:p-7 border border-gray-200 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
                <div>
                  <h4 className="font-display text-xl text-secondary-dark">
                    {TON_MAINNET_CONTRACTS.networkName}
                  </h4>
                  <p className="font-body text-xs text-secondary mt-0.5">
                    Network ID {TON_MAINNET_CONTRACTS.networkId}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-body text-xs font-semibold text-emerald-900">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{trust.tonVerifiedBadge}</span>
                </span>
              </div>

              <ul className="space-y-3">
                {TON_MAINNET_CONTRACTS.primary.map((contract) =>
                  renderContractRow(contract, trust.tonviewerLabel),
                )}
              </ul>

              <details className="mt-4 group">
                <summary className="cursor-pointer list-none inline-flex items-center gap-2 font-body text-xs sm:text-sm font-semibold text-secondary hover:opacity-80 py-1.5">
                  <span>{trust.tonLegacyToggle}</span>
                </summary>
                <ul className="mt-3 space-y-3">
                  {TON_MAINNET_CONTRACTS.legacy.map((contract) =>
                    renderContractRow(contract, trust.tonviewerLabel),
                  )}
                </ul>
              </details>
            </article>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ProtocolTrust;
