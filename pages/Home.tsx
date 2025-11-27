import React from 'react';
import { Link } from 'react-router-dom';
import { Server, Shield, Zap, Globe, Cpu, Gamepad2 } from 'lucide-react';

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-dark-900/80 to-dark-900"></div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center z-10">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-brand-300 to-brand-600">
              High Performance Game Hosting
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Deploy Minecraft, Rust, and Node.js servers in seconds. Powered by the latest hardware and protected by enterprise-grade DDoS mitigation.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/login" className="rounded-md bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-all transform hover:scale-105">
                Get Started
              </Link>
              <a href="#pricing" className="text-base font-semibold leading-6 text-white hover:text-brand-300">
                View Pricing <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-dark-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
                <h2 className="text-base font-semibold leading-7 text-brand-400">Deploy faster</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Everything you need to run your community</p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                    <FeatureCard icon={<Zap />} title="Instant Setup" desc="Your server is online within 60 seconds of payment confirmation." />
                    <FeatureCard icon={<Shield />} title="DDoS Protection" desc="480Gbps automated mitigation keeps your service online during attacks." />
                    <FeatureCard icon={<Globe />} title="Global Locations" desc="Low latency servers available in NA, EU, and Asia Pacific regions." />
                    <FeatureCard icon={<Cpu />} title="Latest Hardware" desc="Powered by Ryzen 9 and Intel i9 processors with NVMe storage." />
                    <FeatureCard icon={<Server />} title="Daily Backups" desc="Automated off-site backups ensure your data is always safe." />
                    <FeatureCard icon={<Gamepad2 />} title="Mod Support" desc="One-click installers for thousands of modpacks and plugins." />
                </dl>
            </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl sm:text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Simple, transparent pricing</h2>
            </div>
            <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-y-6 sm:mt-20 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-3">
                <PricingCard name="Starter" price="5" ram="4GB" cpu="2 vCore" disk="50GB NVMe" />
                <PricingCard name="Pro" price="15" ram="8GB" cpu="4 vCore" disk="100GB NVMe" popular />
                <PricingCard name="Ultimate" price="30" ram="16GB" cpu="6 vCore" disk="250GB NVMe" />
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-white/5 py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center text-gray-400">
              <p>&copy; 2024 PinCloud Hosting. All rights reserved.</p>
          </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="flex flex-col items-start bg-dark-900/50 p-6 rounded-xl border border-white/5 hover:border-brand-500/50 transition-colors">
        <div className="rounded-lg bg-brand-500/10 p-2 ring-1 ring-brand-500/20 text-brand-400 mb-4">
            {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 24 }) : icon}
        </div>
        <dt className="font-semibold leading-7 text-white">{title}</dt>
        <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-400">{desc}</dd>
    </div>
);

const PricingCard = ({ name, price, ram, cpu, disk, popular }: { name: string, price: string, ram: string, cpu: string, disk: string, popular?: boolean }) => (
    <div className={`flex flex-col justify-between rounded-3xl bg-dark-900 p-8 ring-1 xl:p-10 ${popular ? 'ring-2 ring-brand-500 bg-dark-800 scale-105 z-10' : 'ring-white/10'}`}>
        <div>
            <div className="flex items-center justify-between gap-x-4">
                <h3 className="text-lg font-semibold leading-8 text-white">{name}</h3>
                {popular && <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-xs font-semibold leading-5 text-brand-400">Most popular</span>}
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-400">Perfect for growing communities.</p>
            <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-white">${price}</span>
                <span className="text-sm font-semibold leading-6 text-gray-400">/month</span>
            </p>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-300">
                <li className="flex gap-x-3">✅ {ram} RAM</li>
                <li className="flex gap-x-3">✅ {cpu} Processor</li>
                <li className="flex gap-x-3">✅ {disk} Storage</li>
                <li className="flex gap-x-3">✅ Unlimited Bandwidth</li>
            </ul>
        </div>
        <Link to="/login" className={`mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${popular ? 'bg-brand-600 text-white hover:bg-brand-500 focus-visible:outline-brand-600' : 'bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white'}`}>
            Buy plan
        </Link>
    </div>
);