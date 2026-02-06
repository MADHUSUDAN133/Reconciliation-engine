"use client"

import React from "react"

import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { ArrowRight } from "lucide-react"

import { GrainOverlay } from "@/components/grain-overlay"
import { MagneticButton } from "@/components/magnetic-button"
import { PaymentForm } from "@/components/reconciliation/payment-form"
import { useRef, useEffect, useState } from "react"

// Page Components
const HeroPage = ({ scrollToSection }: { scrollToSection: (index: number) => void }) => (
  <section className="relative w-full px-6 pt-32 pb-16 md:px-12">
    <div className="mx-auto max-w-7xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        {/* Left Column - Text Content */}
        <div className="max-w-3xl">
          <div className="mb-4 inline-block animate-in fade-in slide-in-from-bottom-4 rounded-full border border-foreground/20 bg-foreground/15 px-4 py-1.5 backdrop-blur-md duration-700">
            <p className="font-mono text-xs text-black/90">Bank-Grade Payment Reconciliation</p>
          </div>
          <h1 className="mb-6 font-sans text-6xl font-light leading-[1.1] tracking-tight text-black md:text-7xl lg:text-8xl uppercase text-glow animate-floating">
            <span className="text-balance text-expand" style={{ animationDelay: "200ms" }}>
              We Verify and Explain
              <br />
              Payment Deductions
            </span>
          </h1>
          <p className="mb-8 max-w-xl animate-in fade-in slide-in-from-bottom-4 text-lg leading-relaxed text-black/90 duration-1000 delay-200 md:text-xl">
            <span className="text-pretty">
              Turn complex payment numbers into clear financial understanding. Reconstruct complete money flow, detect mismatches, and recover hidden revenue.
            </span>
          </p>
          <div className="flex animate-in fade-in slide-in-from-bottom-4 flex-col gap-4 duration-1000 delay-300 sm:flex-row sm:items-center">
            <a href="/reconciliation">
              <MagneticButton
                size="lg"
                variant="primary"
              >
                Try Demo App
              </MagneticButton>
            </a>
            <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(1)}>
              Learn More
            </MagneticButton>
          </div>
        </div>

        {/* Right Column - Illustration */}
        <div className="hidden lg:flex justify-end animate-in fade-in slide-in-from-right-8 duration-1000 delay-400 z-0 pointer-events-none -mt-48">
          <div className="relative w-full max-w-none scale-150 origin-center ml-auto">
            <div className="relative p-8">
              <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-xl">
                {/* Payment Gateway Card */}
                <rect x="40" y="150" width="160" height="100" rx="12" fill="url(#cardGradient)" opacity="0.95" className="animate-pulse" style={{ animationDuration: '3s' }} />
                <rect x="55" y="170" width="50" height="30" rx="6" fill="#FFF" opacity="0.4" />
                <text x="60" y="225" fill="#000" fontSize="12" opacity="0.9" fontWeight="500">Payment Card</text>
                <line x1="55" y1="235" x2="130" y2="235" stroke="#FFF" strokeWidth="2" opacity="0.7" />
                <line x1="55" y1="245" x2="110" y2="245" stroke="#FFF" strokeWidth="2" opacity="0.7" />

                {/* Money Flow Arrow */}
                <defs>
                  <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0066ff" />
                    <stop offset="50%" stopColor="#1275d8" />
                    <stop offset="100%" stopColor="#e19136" />
                  </linearGradient>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#1275d8" />
                  </marker>
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0066ff" />
                    <stop offset="50%" stopColor="#1275d8" />
                    <stop offset="100%" stopColor="#e19136" />
                  </linearGradient>

                  {/* New Vibrant Gradients */}
                  <linearGradient id="amountGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>

                  <linearGradient id="deductGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>

                  <linearGradient id="settlementGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>

                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <path d="M 200 200 L 250 200" stroke="url(#flowGradient)" strokeWidth="4" fill="none" markerEnd="url(#arrowhead)" strokeDasharray="5,5" className="animate-pulse" />
                <text x="225" y="190" fill="#1275d8" fontSize="10" fontWeight="bold">₹</text>

                {/* Reconciliation Dashboard */}
                <rect x="250" y="130" width="130" height="140" rx="12" fill="#FFF" stroke="#F97316" strokeWidth="2" opacity="0.95" />
                <rect x="260" y="145" width="110" height="10" rx="5" fill="url(#flowGradient)" opacity="0.3" />
                <text x="315" y="153" textAnchor="middle" fontSize="8" fill="#F97316" fontWeight="bold">RECONCILIATION</text>

                {/* Success Indicator */}
                <rect x="260" y="165" width="110" height="35" rx="6" fill="#10B981" opacity="0.2" />
                <circle cx="285" cy="182" r="12" fill="#10B981" opacity="0.4" />
                <path d="M 280 182 L 283 185 L 290 178" stroke="#065f46" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <text x="305" y="185" fontSize="11" fill="#065f46" fontWeight="600">Verified</text>

                {/* Data Rows */}
                <rect x="260" y="210" width="110" height="20" rx="4" fill="#0066ff" opacity="0.1" />
                <text x="265" y="223" fontSize="9" fill="#0066ff" fontWeight="500">MDR: 2.00%</text>
                <rect x="260" y="235" width="110" height="20" rx="4" fill="#e19136" opacity="0.1" />
                <text x="265" y="248" fontSize="9" fill="#e19136" fontWeight="500">GST: 0.36%</text>

                {/* Workflow Removed */}
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-20 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Why Payment Clarity Matters</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: "💰", title: "Hidden Revenue Loss", desc: "Payment gateway charges are opaque and often incorrect, costing merchants thousands monthly" },
            { icon: "📊", title: "Manual Reconciliation", desc: "Current process is time-consuming, error-prone, and requires extensive spreadsheet work" },
            { icon: "🔍", title: "No Transparency", desc: "Merchants see net settlement, not detailed breakdowns of where each rupee goes" },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 text-scale" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="text-3xl mb-3">{item.icon}</p>
              <h3 className="font-light text-lg uppercase mb-2 text-black text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{item.title}</h3>
              <p className="text-sm text-white/90 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">The Payment Challenge</h2>
        <div className="rounded-xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-8 text-scale">
          <p className="text-lg leading-relaxed text-white mb-6 text-fade" style={{ animationDelay: "100ms" }}>
            Every day, millions of transactions flow through payment gateways worldwide. Merchants accept payments, customers receive services, and money moves across accounts. But somewhere in that process, charges appear that nobody can explain clearly.
          </p>
          <p className="text-lg leading-relaxed text-white mb-6 text-fade" style={{ animationDelay: "200ms" }}>
            You see deductions labeled "MDR", "GST", "Processing Fees", and more. But are they calculated correctly? Are you being overcharged? Is there a pattern to discrepancies? Without clear visibility, these questions remain unanswered, and potential revenue loss goes undetected.
          </p>
          <p className="text-lg leading-relaxed text-white text-fade" style={{ animationDelay: "300ms" }}>
            This is where payment clarity becomes critical. When you understand exactly what's being deducted and why, you can make informed business decisions, negotiate better rates, and recover lost revenue.
          </p>
        </div>
      </div>

      <div className="mb-20 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Industry Impact</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { stat: "₹10,000+", label: "Revenue recovered monthly per merchant" },
            { stat: "90%", label: "Time savings in reconciliation" },
            { stat: "15%", label: "Average hidden deduction rate" },
            { stat: "24hrs", label: "Response time for discrepancy resolution" },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 text-center text-scale transition-all duration-300" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="text-3xl font-light text-black mb-2 text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{item.stat}</p>
              <p className="text-sm text-white/90 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Ready to Understand Your Payments?</h2>
        <p className="text-lg leading-relaxed text-white max-w-3xl text-fade">
          Join leading merchants who've already gained complete transparency into their payment processing. With our platform, you'll know exactly what you're paying for, identify opportunities to save money, and build trust with your stakeholders through clear, auditable records.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection(1)}>
            Explore Our Solution
          </MagneticButton>
          <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(4)}>
            Request Demo
          </MagneticButton>
        </div>
      </div>
    </div>
  </section>
)

const ProblemPage = ({ scrollToSection }: { scrollToSection: (index: number) => void }) => (
  <section className="relative w-full px-6 pt-32 pb-16 md:px-12">
    <div className="mx-auto max-w-7xl">
      <h2 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase text-slide-up">THE PROBLEM</h2>
      <p className="font-mono text-sm text-white/90 mb-12 md:text-base text-fade">What merchants face every day</p>

      <div className="space-y-6 mb-16">
        {[
          {
            number: "01",
            title: "Invisible Deductions",
            category: "Merchants only see net settlement amounts",
            description: "Payment gateways show numbers but no clear explanation of what went where. You receive ₹9,670 from a ₹10,000 transaction, but the breakdown remains a mystery.",
          },
          {
            number: "02",
            title: "Complexity at Scale",
            category: "Multiple charge types: MDR, GST, refunds, chargebacks",
            description: "Manual reconciliation is time-consuming and error-prone with thousands of transactions. Spreadsheet management becomes a nightmare as volume grows.",
          },
          {
            number: "03",
            title: "Hidden Revenue Loss",
            category: "No verification against pricing agreements",
            description: "Silent revenue loss from undetected mismatches in charge calculations. Are you paying the agreed MDR? Nobody knows until it's too late.",
          },
          {
            number: "04",
            title: "No Audit Trail",
            category: "Limited documentation for disputes",
            description: "Difficult to prove overcharges or explain discrepancies to stakeholders. When accounting questions arise, you have limited evidence to defend your position.",
          },
        ].map((problem, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 md:p-8 group text-scale"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-start gap-4 md:gap-6">
              <div className="text-3xl font-light text-black/40 group-hover:text-black transition-colors md:text-4xl text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>
                {problem.number}
              </div>
              <div className="flex-1">
                <h3 className="mb-2 font-sans text-xl font-light text-foreground md:text-2xl uppercase text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{problem.title}</h3>
                <p className="mb-2 font-mono text-xs text-white/80 md:text-sm text-fade" style={{ animationDelay: `${200 + i * 100}ms` }}>{problem.category}</p>
                <p className="text-sm leading-relaxed text-black/75 md:text-base text-fade" style={{ animationDelay: `${250 + i * 100}ms` }}>{problem.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-16 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Real-World Impact</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Small E-Commerce Store",
              volume: "₹5L monthly transactions",
              loss: "₹50,000+ annual hidden charges",
              impact: "15% of profit margin lost to opaque fees"
            },
            {
              title: "SaaS Company",
              volume: "₹50L monthly transactions",
              loss: "₹6,00,000+ annual hidden charges",
              impact: "Significant impact on quarterly earnings"
            },
            {
              title: "Marketplace",
              volume: "₹5Cr monthly transactions",
              loss: "₹70,00,000+ annual hidden charges",
              impact: "Major revenue leakage at scale"
            },
            {
              title: "Subscription Service",
              volume: "₹1Cr monthly transactions",
              loss: "₹12,00,000+ annual hidden charges",
              impact: "Recurring charges compound the problem"
            },
          ].map((scenario, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 text-scale transition-all duration-300" style={{ animationDelay: `${i * 100}ms` }}>
              <h4 className="font-light text-lg uppercase mb-3 text-black text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{scenario.title}</h4>
              <div className="space-y-2 text-sm text-white/90 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>
                <p><span className="font-mono text-white/80">Volume:</span> {scenario.volume}</p>
                <p><span className="font-mono text-white/80">Potential Loss:</span> {scenario.loss}</p>
                <p><span className="font-mono text-white/80">Impact:</span> {scenario.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16 rounded-2xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-6 md:p-8 text-scale">
        <h3 className="font-sans text-2xl font-light uppercase mb-4 text-black text-fade">The Cost of Inaction</h3>
        <div className="space-y-4 text-white">
          <p className="leading-relaxed text-fade" style={{ animationDelay: "100ms" }}>
            Thousands of businesses operate without understanding their payment processing costs. They assume the system is fair, the calculations are correct, and that any issues would be caught automatically. This assumption is costing them dearly.
          </p>
          <p className="leading-relaxed text-fade" style={{ animationDelay: "200ms" }}>
            Every month that passes without visibility into your payment charges is a month of potential revenue loss. Every transaction processed without understanding the complete breakdown is an opportunity missed. And every quarter without an audit trail makes it harder to negotiate better rates or prove overcharges.
          </p>
          <p className="leading-relaxed italic text-black text-fade" style={{ animationDelay: "300ms" }}>
            "Digital payment charges exist, but transparency does not. Merchants deserve to know where every rupee goes."
          </p>
        </div>
      </div>

      <div className="mb-12 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Common Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How much am I really losing?",
              a: "Most merchants discover 5-15% of transactions have some form of discrepancy or hidden charge. For a ₹1Cr monthly business, this could mean ₹50L-1.5L in annual losses."
            },
            {
              q: "Why doesn't my payment gateway explain this?",
              a: "Payment gateways prioritize transaction volume over transparency. Detailed explanations require effort and don't improve their core business metrics."
            },
            {
              q: "Can I negotiate better rates without proof?",
              a: "Not effectively. Gateways will ask for detailed transaction history and analysis before reconsidering rates. Most merchants lack this documentation."
            },
            {
              q: "Is reconciliation really that difficult?",
              a: "Yes. With multiple charge types, timing differences, and complex rules, manual reconciliation requires days of work per month for most businesses."
            },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 text-scale transition-all duration-300" style={{ animationDelay: `${i * 100}ms` }}>
              <h4 className="font-light mb-2 text-foreground uppercase text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{item.q}</h4>
              <p className="text-sm text-black/75 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection(2)}>
          See Our Solution
        </MagneticButton>
        <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(0)}>
          Back to Home
        </MagneticButton>
      </div>
    </div>
  </section>
)

const SolutionPage = ({ scrollToSection }: { scrollToSection: (index: number) => void }) => (
  <section className="relative w-full px-6 pt-32 pb-16 md:px-12">
    <div className="mx-auto max-w-7xl">
      <h2 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase text-slide-up">OUR SOLUTION</h2>
      <p className="font-mono text-sm text-white/90 mb-12 md:text-base text-fade">How it works in 4 steps</p>

      <div className="grid gap-8 md:grid-cols-2 md:gap-x-16 md:gap-y-12 lg:gap-x-24 mb-16">
        {[
          {
            number: "01",
            title: "Automatic Data Capture",
            description: "Connect gateway webhooks and settlement APIs in minutes",
            icon: "⚡",
            details: "We integrate with your payment gateways to pull real-time transaction and settlement data. No manual exports needed."
          },
          {
            number: "02",
            title: "Merchant Setup",
            description: "Define MDR %, GST, and custom charge rules once",
            icon: "⚙️",
            details: "Configure your pricing agreements once. We remember all your charge rules and apply them consistently."
          },
          {
            number: "03",
            title: "Reconciliation Engine",
            description: "Automatic calculation and mismatch detection in real-time",
            icon: "🔍",
            details: "Our engine calculates expected charges and compares against actuals, flagging discrepancies instantly."
          },
          {
            number: "04",
            title: "Clear Explanations",
            description: "Human-readable breakdown of every charge with insights",
            icon: "📊",
            details: "Every transaction gets explained clearly. You'll know exactly what was deducted and why."
          },
        ].map((service, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 md:p-8 group text-scale"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="mb-4 flex items-baseline gap-3 md:gap-4">
              <span className="text-3xl transition-transform group-hover:scale-110 md:text-4xl text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{service.icon}</span>
              <span className="font-mono text-sm text-white/80 md:text-base text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{service.number}</span>
            </div>
            <h3 className="mb-3 font-sans text-xl font-light text-foreground transition-transform group-hover:translate-x-1 md:text-2xl text-expand uppercase text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{service.title}</h3>
            <p className="text-sm leading-relaxed text-black/75 md:text-base mb-2 text-fade" style={{ animationDelay: `${200 + i * 100}ms` }}>{service.description}</p>
            <p className="text-xs leading-relaxed text-white/80 text-fade" style={{ animationDelay: `${250 + i * 100}ms` }}>{service.details}</p>
          </div>
        ))}
      </div>

      <div className="mb-16 rounded-2xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-6 md:p-8 text-scale">
        <h3 className="font-sans text-2xl font-light uppercase mb-4 text-black text-fade">Key Benefits</h3>
        <ul className="grid gap-3 md:grid-cols-2 text-sm md:text-base text-white text-fade" style={{ animationDelay: "100ms" }}>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Recover 5-15% hidden revenue per transaction</span>
          </li>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Reduce reconciliation time by 90%</span>
          </li>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Audit-ready documentation for every deduction</span>
          </li>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Multi-gateway comparison and optimization</span>
          </li>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Real-time alerts for discrepancies</span>
          </li>
          <li className="flex gap-3">
            <span className="text-black">✓</span>
            <span>Export reports for accounting compliance</span>
          </li>
        </ul>
      </div>

      <div className="mb-16 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">How We Calculate Accurately</h2>
        <div className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-8 text-scale">
          <div className="space-y-6">
            <div className="text-fade" style={{ animationDelay: "100ms" }}>
              <h4 className="font-light text-lg uppercase mb-2 text-black">Step 1: Capture Transaction</h4>
              <p className="text-black/80">We receive real-time data when a customer pays. Amount, method, timestamp, and all details are logged.</p>
            </div>
            <div className="text-fade" style={{ animationDelay: "200ms" }}>
              <h4 className="font-light text-lg uppercase mb-2 text-black">Step 2: Calculate Expected Charges</h4>
              <p className="text-black/80">Based on your configured rules (MDR 2%, GST 18%, etc.), we calculate what the deduction should be.</p>
            </div>
            <div className="text-fade" style={{ animationDelay: "300ms" }}>
              <h4 className="font-light text-lg uppercase mb-2 text-black">Step 3: Compare with Settlement</h4>
              <p className="text-black/80">When the gateway settles, we receive the actual deduction. We compare expected vs. actual instantly.</p>
            </div>
            <div className="text-fade" style={{ animationDelay: "400ms" }}>
              <h4 className="font-light text-lg uppercase mb-2 text-black">Step 4: Flag & Explain</h4>
              <p className="text-black/80">If there's a mismatch, we flag it with a clear explanation of the variance and its impact.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-16 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Integration Options</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: "🔌", name: "Direct API", time: "< 1 hour" },
            { icon: "📊", name: "CSV Upload", time: "5 minutes" },
            { icon: "🔄", name: "Webhook", time: "Real-time" },
          ].map((option, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 text-center transition-all duration-300 text-scale" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="text-3xl mb-3 text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{option.icon}</p>
              <h4 className="font-light uppercase mb-2 text-black text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{option.name}</h4>
              <p className="text-sm text-white/90 text-fade" style={{ animationDelay: `${200 + i * 100}ms` }}>Setup: {option.time}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection(3)}>
          See Live Demo
        </MagneticButton>
        <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(1)}>
          Back to Problem
        </MagneticButton>
      </div>
    </div>
  </section>
)

const FeaturesPage = ({ scrollToSection }: { scrollToSection: (index: number) => void }) => (
  <section className="relative w-full px-6 pt-32 pb-16 md:px-12">
    <div className="mx-auto max-w-7xl">
      <h2 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase text-slide-up">CHARGES BREAKDOWN</h2>
      <p className="font-mono text-sm text-white/90 mb-12 md:text-base text-fade">Core feature preview - live transaction reconciliation</p>

      <div className="rounded-2xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg overflow-hidden mb-16">
        <div className="overflow-x-auto">
          <table className="w-full text-sm md:text-base">
            <thead>
              <tr className="border-b border-foreground/10">
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-mono text-xs text-white/80 md:text-sm">Transaction</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-white/80 md:text-sm">Amount</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-white/80 md:text-sm">MDR</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-white/80 md:text-sm">GST</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-white/80 md:text-sm">Expected</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-right font-mono text-xs text-white/80 md:text-sm">Actual</th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-center font-mono text-xs text-white/80 md:text-sm">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground/5">
              {[
                { id: "TXN001", amount: "₹10,000", mdr: "₹330", gst: "₹60", expected: "₹390", actual: "₹390", status: "Matched" },
                { id: "TXN002", amount: "₹25,000", mdr: "₹825", gst: "₹149", expected: "₹974", actual: "₹1,025", status: "Mismatch" },
                { id: "TXN003", amount: "₹15,500", mdr: "₹512", gst: "₹92", expected: "₹604", actual: "₹604", status: "Matched" },
                { id: "TXN004", amount: "₹8,750", mdr: "₹289", gst: "₹52", expected: "₹341", actual: "₹310", status: "Mismatch" },
                { id: "TXN005", amount: "₹32,000", mdr: "₹1,056", gst: "₹190", expected: "₹1,246", actual: "₹1,246", status: "Matched" },
                { id: "TXN006", amount: "₹18,900", mdr: "₹623", gst: "₹112", expected: "₹735", actual: "₹735", status: "Matched" },
                { id: "TXN007", amount: "₹45,000", mdr: "₹1,485", gst: "₹268", expected: "₹1,753", actual: "₹1,810", status: "Mismatch" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-foreground/5 transition-colors group">
                  <td className="px-4 py-3 md:px-6 md:py-4 font-mono text-black/80">{row.id}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right text-black">{row.amount}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right text-black/80">{row.mdr}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right text-black/80">{row.gst}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right text-black/80">{row.expected}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right font-light text-black">{row.actual}</td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${row.status === "Matched"
                        ? "bg-foreground/10 text-black"
                        : "bg-accent/20 text-accent"
                        }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-16 space-y-6">
        <h3 className="font-sans text-2xl font-light uppercase text-black text-slide-up">Advanced Features</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: "🔔", title: "Real-Time Alerts", desc: "Get notified instantly when discrepancies are detected. Email, SMS, and webhook notifications available." },
            { icon: "📈", title: "Historical Analysis", desc: "Track patterns and trends across all your transactions. Identify recurring issues and patterns." },
            { icon: "📄", title: "Export Reports", desc: "Generate detailed PDF reports for accounting teams. Full audit trail for compliance and disputes." },
            { icon: "🔗", title: "API Integration", desc: "Connect directly to your accounting software like Tally, ZeroBill, or QuickBooks." },
            { icon: "🎯", title: "Smart Rules Engine", desc: "Set custom rules for different payment methods, customer segments, or transaction types." },
            { icon: "🌐", title: "Multi-Gateway Support", desc: "Reconcile across Razorpay, PayU, Stripe, Instamojo, and all major Indian payment gateways." },
          ].map((feature, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 text-scale" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="text-2xl mb-3 text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{feature.icon}</p>
              <h4 className="font-light mb-2 uppercase text-foreground text-lg text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{feature.title}</h4>
              <p className="text-sm text-black/75 text-fade" style={{ animationDelay: `${200 + i * 100}ms` }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16 space-y-8">
        <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Dashboard Capabilities</h2>
        <div className="space-y-4">
          {[
            {
              title: "Transaction Search",
              desc: "Search by transaction ID, amount, status, or date range. Find specific issues instantly."
            },
            {
              title: "Mismatch Analytics",
              desc: "See distribution of mismatches - which charge types, payment methods, or time periods have issues."
            },
            {
              title: "Revenue Recovery Tracking",
              desc: "Monitor total discrepancies found and track status of disputes with payment gateways."
            },
            {
              title: "Comparative Analysis",
              desc: "Compare settlement rates across different gateways and identify the most cost-effective option."
            },
            {
              title: "Custom Calculations",
              desc: "Define your own charge rules per customer or segment. System validates every transaction against your rules."
            },
            {
              title: "Audit Ready Reports",
              desc: "Export transaction-level details, summary reports, and reconciliation statements for your auditors."
            },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 text-scale" style={{ animationDelay: `${i * 100}ms` }}>
              <h4 className="font-light uppercase mb-2 text-black text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{item.title}</h4>
              <p className="text-sm text-black/75 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16 rounded-2xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-8 text-scale">
        <h3 className="font-sans text-2xl font-light uppercase mb-6 text-black text-fade">Supported Payment Methods</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Credit Card",
            "Debit Card",
            "Net Banking",
            "UPI",
            "Wallets",
            "EMI",
            "Bank Transfer",
            "Cryptocurrency",
            "Alternative Payments",
          ].map((method, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-white/80">▪</span>
              <span className="text-black/80">{method}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection(4)}>
          Get Started Now
        </MagneticButton>
        <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(2)}>
          Back to Solution
        </MagneticButton>
      </div>
    </div>
  </section>
)

const ContactPage = ({ scrollToSection }: { scrollToSection: (index: number) => void }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setTimeout(() => setSubmitSuccess(false), 3000)
      setFormData({ name: "", email: "", message: "" })
    }, 500)
  }

  return (
    <section className="relative w-full px-6 pt-32 pb-16 md:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl uppercase text-slide-up">GET STARTED</h2>
        <p className="font-mono text-sm text-white/90 mb-12 md:text-base text-fade">Join leading merchants who've already recovered hidden revenue</p>

        <div className="grid gap-12 md:grid-cols-2 mb-16">
          <div>
            <h3 className="font-sans text-2xl font-light uppercase mb-6 text-black text-slide-up">Why Choose Us</h3>
            <div className="space-y-4">
              {[
                { icon: "💰", title: "Recover Revenue", desc: "Detect and recover unaccounted deductions - average ₹10K+ monthly" },
                { icon: "⏱️", title: "Save Time", desc: "Automate manual reconciliation - 90% time savings guaranteed" },
                { icon: "📊", title: "Better Insights", desc: "Compare gateway cost-effectiveness and negotiate better rates" },
                { icon: "🔒", title: "Transparency", desc: "Build trust with stakeholders through clear, auditable records" },
                { icon: "🚀", title: "Fast Implementation", desc: "Go live in less than 1 hour with direct API or CSV integration" },
                { icon: "📞", title: "Expert Support", desc: "Dedicated support team available to help optimize your reconciliation" },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-4 transition-all duration-300 text-scale" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl text-fade" style={{ animationDelay: `${100 + i * 80}ms` }}>{item.icon}</span>
                    <div>
                      <h4 className="font-light text-foreground uppercase text-sm text-fade" style={{ animationDelay: `${120 + i * 80}ms` }}>{item.title}</h4>
                      <p className="text-xs leading-relaxed text-white/90 mt-1 text-fade" style={{ animationDelay: `${140 + i * 80}ms` }}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans text-2xl font-light uppercase mb-6 text-black text-slide-up">Request Access</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block font-mono text-xs text-white/80">Company Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full border-b border-foreground/30 bg-transparent py-2 text-sm text-foreground placeholder:text-black/40 focus:border-foreground/50 focus:outline-none"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-white/80">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full border-b border-foreground/30 bg-transparent py-2 text-sm text-foreground placeholder:text-black/40 focus:border-foreground/50 focus:outline-none"
                  placeholder="your@company.com"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-white/80">Monthly Transaction Volume</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border-b border-foreground/30 bg-transparent py-2 text-sm text-foreground placeholder:text-black/40 focus:border-foreground/50 focus:outline-none"
                  placeholder="e.g., ₹10L+ monthly transactions"
                />
              </div>
              <MagneticButton
                variant="primary"
                size="lg"
                className="w-full disabled:opacity-50"
              >
                {isSubmitting ? "Requesting..." : "Request Access"}
              </MagneticButton>
              {submitSuccess && (
                <p className="mt-3 text-center font-mono text-sm text-black/80">
                  Thank you! We'll be in touch within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mb-16 space-y-8">
          <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Onboarding Timeline</h2>
          <div className="space-y-4">
            {[
              { time: "Hour 1", action: "Initial Setup", details: "Configure your merchant profile and payment gateway connections" },
              { time: "Hour 1-2", action: "Rule Configuration", details: "Define MDR, GST, and custom charge rules for your business" },
              { time: "Hour 2-4", action: "Data Sync", details: "Historical data import and first reconciliation run" },
              { time: "Day 1+", action: "Go Live", details: "Start receiving real-time alerts and reconciliation updates" },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="rounded-full border-2 border-foreground/30 w-12 h-12 flex items-center justify-center font-light text-black/80 text-sm">
                    {i + 1}
                  </div>
                  {i < 3 && <div className="w-0.5 h-12 bg-foreground/10 mt-2" />}
                </div>
                <div className="pb-6 pt-2 flex-1 text-fade" style={{ animationDelay: `${i * 100}ms` }}>
                  <h4 className="font-light uppercase mb-1 text-black">{item.time}: {item.action}</h4>
                  <p className="text-sm text-white/90">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 space-y-8">
          <h2 className="font-sans text-3xl font-light uppercase text-black text-slide-up">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "How quickly can I integrate?",
                a: "Less than 1 hour. We provide direct API integration, CSV upload, or webhook setup. Most customers go live within 2-4 hours."
              },
              {
                q: "What data do you need from me?",
                a: "Your payment gateway API credentials (read-only), and your pricing agreements (MDR %, GST, special fees). We never store sensitive card data."
              },
              {
                q: "Is my data secure?",
                a: "Yes. We use bank-grade encryption, comply with PCI-DSS standards, and conduct regular security audits. Your data is your own."
              },
              {
                q: "What if I use multiple payment gateways?",
                a: "Perfect use case. We reconcile across all gateways, compare rates, and identify the most cost-effective option for your business."
              },
              {
                q: "Can I export historical data?",
                a: "Yes. Export full transaction history, reconciliation reports, and detailed analytics in CSV or PDF format anytime."
              },
              {
                q: "What's the pricing model?",
                a: "Volume-based pricing starting at 0.05% of transaction volume, with no setup fees. Contact our team for custom enterprise pricing."
              },
            ].map((item, i) => (
              <div key={i} className="rounded-lg border border-border/30 bg-white/10 backdrop-blur-xl shadow-md hover:shadow-2xl hover:scale-105 hover:bg-white/20 p-6 transition-all duration-300 text-scale" style={{ animationDelay: `${i * 100}ms` }}>
                <h4 className="font-light uppercase mb-2 text-black text-fade" style={{ animationDelay: `${100 + i * 100}ms` }}>{item.q}</h4>
                <p className="text-sm text-black/75 text-fade" style={{ animationDelay: `${150 + i * 100}ms` }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 rounded-2xl border border-border/30 bg-white/10 backdrop-blur-xl shadow-lg p-8 text-scale">
          <h3 className="font-sans text-2xl font-light uppercase mb-4 text-black text-fade">Still have questions?</h3>
          <p className="text-lg leading-relaxed text-white mb-6 text-fade" style={{ animationDelay: "100ms" }}>
            Our team is here to help. Reach out to schedule a personalized demo where we'll show you exactly how much revenue you might be losing and how our platform can help recover it.
          </p>
          <div className="space-y-2 text-black/80 text-fade" style={{ animationDelay: "200ms" }}>
            <p>📧 <strong>Email:</strong> support@chargesplatform.io</p>
            <p>📞 <strong>Phone:</strong> +91-1800-CHARGES</p>
            <p>💬 <strong>Chat:</strong> Available on our dashboard 24/7</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <MagneticButton size="lg" variant="primary" onClick={() => scrollToSection(3)}>
            View Features
          </MagneticButton>
          <MagneticButton size="lg" variant="secondary" onClick={() => scrollToSection(0)}>
            Back to Home
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const shaderContainerRef = useRef<HTMLDivElement>(null)
  const pagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkShaderReady = () => {
      if (shaderContainerRef.current) {
        const canvas = shaderContainerRef.current.querySelector("canvas")
        if (canvas && canvas.width > 0 && canvas.height > 0) {
          setIsLoaded(true)
          return true
        }
      }
      return false
    }

    if (checkShaderReady()) return

    const intervalId = setInterval(() => {
      if (checkShaderReady()) {
        clearInterval(intervalId)
      }
    }, 100)

    const fallbackTimer = setTimeout(() => {
      setIsLoaded(true)
    }, 1500)

    return () => {
      clearInterval(intervalId)
      clearTimeout(fallbackTimer)
    }
  }, [])

  const scrollToPage = (index: number) => {
    setCurrentPage(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleStartAnalysis = () => {
    setShowSplash(false)
  }

  const pages = [
    <HeroPage key="hero" scrollToSection={scrollToPage} />,
    <ProblemPage key="problem" scrollToSection={scrollToPage} />,
    <SolutionPage key="solution" scrollToSection={scrollToPage} />,
    <FeaturesPage key="features" scrollToSection={scrollToPage} />,
    <ContactPage key="contact" scrollToSection={scrollToPage} />,
  ]

  return (
    <main className="relative w-full overflow-x-hidden bg-background min-h-screen">

      <GrainOverlay />

      <div
        ref={shaderContainerRef}
        className={`fixed inset-0 z-0 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        style={{ contain: "strict" }}
      >
        <Shader className="h-full w-full">
          <Swirl
            colorA="#1275d8"
            colorB="#e19136"
            speed={0.8}
            detail={0.8}
            blend={50}
            coarseX={40}
            coarseY={40}
            mediumX={40}
            mediumY={40}
            fineX={40}
            fineY={40}
          />
          <ChromaFlow
            baseColor="#0066ff"
            upColor="#0066ff"
            downColor="#d1d1d1"
            leftColor="#e19136"
            rightColor="#e19136"
            intensity={0.9}
            radius={1.8}
            momentum={25}
            maskType="alpha"
            opacity={0.97}
          />
        </Shader>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {showSplash ? (
        <div className={`relative z-50 flex h-screen w-full flex-col items-center justify-center transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          {/* Splash Navbar */}
          <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-6 md:px-12">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-widest text-black">CHARGES</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["HOME", "FEATURES", "SOLUTION", "DEMO", "CONTACT"].map((item) => (
                <span key={item} className="cursor-pointer font-sans text-xs font-bold tracking-widest text-black/70 hover:text-black transition-colors">
                  {item}
                </span>
              ))}
              <span className="cursor-pointer font-sans text-xs font-bold tracking-widest text-red-600 hover:text-red-500 transition-colors flex items-center gap-1">
                EXIT <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </nav>

          {/* Splash Content */}
          <div className="text-center px-4 w-full">
            <h1 className="mb-12 font-serif text-5xl font-medium leading-tight tracking-tight text-white md:text-7xl lg:text-8xl drop-shadow-sm">
              CHARGES BREAKDOWN &
              <span className="block mt-4">RECONCILIATION ENGINE</span>
            </h1>

            <button
              onClick={handleStartAnalysis}
              className="group relative inline-flex h-14 items-center justify-center rounded-full bg-black px-10 text-sm font-bold tracking-widest text-white transition-transform hover:scale-105 hover:bg-black/90 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-white"
            >
              START ANALYSIS
            </button>
          </div>

          <div className="absolute bottom-12 left-12 hidden md:block">
            <span className="font-mono text-xs font-bold tracking-widest text-white/50">FOR MERCHANTS</span>
          </div>
          <div className="absolute bottom-12 right-12 hidden md:block">
            <span className="font-mono text-xs font-bold tracking-widest text-white/50">FOR ENTERPRISE</span>
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
            <span className="font-mono text-xs font-bold tracking-widest text-white/70">System Ready...</span>
          </div>
        </div>
      ) : (
        <>
          <nav
            className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-opacity duration-700 md:px-12 ${isLoaded ? "opacity-100" : "opacity-0"
              }`}
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowSplash(true)}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 transition-colors mr-2"
                title="Back to Start"
              >
                <ArrowRight className="w-4 h-4 rotate-180 text-black" />
              </button>
              <button
                onClick={() => scrollToPage(0)}
                className="flex items-center gap-2 transition-transform hover:scale-105"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/15 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-foreground/25">
                  <span className="font-sans text-xl font-bold text-black">₹</span>
                </div>
                <span className="font-sans text-xl font-semibold tracking-tight text-black">Charges</span>
              </button>
            </div>

            <div className="hidden items-center gap-8 md:flex">
              {["Home", "Problem", "Solution", "Features", "Contact"].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToPage(index)}
                  className={`group relative font-sans text-sm font-medium transition-colors ${currentPage === index ? "text-black" : "text-black/80 hover:text-black"
                    }`}
                >
                  {item}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-foreground transition-all duration-300 ${currentPage === index ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </button>
              ))}
              <a
                href="/reconciliation"
                className="group relative font-sans text-sm font-medium text-black/80 hover:text-foreground transition-colors"
              >
                Demo App
                <span className="absolute -bottom-1 left-0 h-px bg-foreground transition-all duration-300 w-0 group-hover:w-full" />
              </a>
            </div>

            <a href="/reconciliation">
              <MagneticButton variant="secondary">
                Try Demo
              </MagneticButton>
            </a>
          </nav>

          <div ref={pagesRef} className={`relative z-10 w-full transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
            {pages[currentPage]}
          </div>
        </>
      )}

      <style jsx global>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </main>
  )
}





