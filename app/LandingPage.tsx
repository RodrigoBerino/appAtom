"use client";

import React from "react";
import { Button, LinkButton, TextField, Checkbox } from "../components";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--n-light-50,#f6f6f6)] text-[var(--n-dark-900,#3d3d3d)]">
      {/* Hero */}
      <header className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="text-[12px] tracking-wide text-[var(--p-dark-700,#c25700)] mb-3">ATOM DESIGN SYSTEM</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Crie experiências consistentes com o Atom
            </h1>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-8">
              Componentes reutilizáveis, acessíveis e com tokens de design prontos para acelerar seu desenvolvimento.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="medium">Começar agora</Button>
              <Button variant="secondary" size="medium">Ver componentes</Button>
              <LinkButton href="#recursos">Saiba mais</LinkButton>
            </div>
          </div>
          <div className="relative">
            <div className="bg-[var(--p-main-500,#ff9137)]/10 border border-[var(--p-main-500,#ff9137)] rounded-xl p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm font-medium mb-2">Botões</p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="primary" size="small">Primário</Button>
                    <Button variant="secondary" size="small">Secundário</Button>
                    <Button variant="tertiary" size="small">Terciário</Button>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm font-medium mb-2">Inputs</p>
                  <div className="space-y-3">
                    <TextField size="small" label="Nome" placeholder="Digite seu nome" />
                    <TextField size="small" label="E-mail" type="email" placeholder="nome@dominio.com" />
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm col-span-2">
                  <p className="text-sm font-medium mb-3">Preferências</p>
                  <div className="flex flex-wrap gap-6">
                    <Checkbox label="Receber novidades" />
                    <Checkbox label="Aceito os termos" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Seção de recursos */}
      <section id="recursos" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-10">Recursos do Atom</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Tokens de Design</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Cores, espaçamentos, tipografia e estados consistentes em todo o produto.</p>
            <LinkButton href="#tokens">Ver tokens</LinkButton>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Componentes Acessíveis</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Construídos com boas práticas de acessibilidade para melhor UX.</p>
            <LinkButton href="#acessibilidade">Saiba mais</LinkButton>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Produtividade</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Agilidade na entrega com padrões e exemplos prontos.</p>
            <LinkButton href="#produtividade">Ver exemplos</LinkButton>
          </div>
        </div>
      </section>

      {/* Seção de captura/lead */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold mb-2">Receba atualizações</h2>
          <p className="text-[var(--n-dark-700,#4f4f4f)] mb-8">Inscreva-se para novidades sobre componentes e guias do design system.</p>
          <form className="grid gap-6 md:grid-cols-2">
            <TextField label="Nome" placeholder="Seu nome" fullWidth />
            <TextField label="E-mail" type="email" placeholder="seuemail@dominio.com" fullWidth />
            <div className="md:col-span-2">
              <Checkbox label="Concordo em receber comunicações." />
            </div>
            <div className="md:col-span-2 flex gap-4">
              <Button variant="primary" size="medium">Inscrever</Button>
              <Button variant="quaternary" size="medium">Limpar</Button>
            </div>
          </form>
        </div>
      </section>

      {/* Rodapé simples */}
      <footer className="border-t border-[var(--n-light-100,#e7e7e7)]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-[var(--n-dark-700,#4f4f4f)]">
          <span>Atom • {new Date().getFullYear()}</span>
          <LinkButton href="#">Documentação</LinkButton>
        </div>
      </footer>
    </div>
  );
}


