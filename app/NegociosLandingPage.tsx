"use client";

import React from "react";
import { Button, LinkButton, TextField, Checkbox, Radio, Switch } from "../components";

export default function NegociosLandingPage() {
  return (
    <div className="min-h-screen bg-[var(--n-light-50,#f6f6f6)] text-[var(--n-dark-900,#3d3d3d)]">
      {/* HERO */}
      <header className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <span className="text-[12px] tracking-wide text-[var(--p-dark-700,#c25700)]">SOLUÇÃO PARA NEGÓCIOS</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-2">
              Escale seu negócio com uma plataforma moderna
            </h1>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mt-4">
              Acelere vendas, centralize operações e entregue experiências consistentes usando nosso design system e componentes prontos.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button variant="primary" size="medium">Começar avaliação</Button>
              <Button variant="secondary" size="medium">Ver demonstração</Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-[var(--p-main-500,#ff9137)]/10 border border-[var(--p-main-500,#ff9137)] rounded-xl p-6">
              <div className="grid gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm font-medium mb-2">Cadastro rápido</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextField size="small" label="Empresa" placeholder="Nome da empresa" />
                    <TextField size="small" label="CNPJ" placeholder="00.000.000/0000-00" />
                    <TextField size="small" label="Contato" placeholder="Nome do contato" />
                    <TextField size="small" label="E-mail" type="email" placeholder="contato@empresa.com" />
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm font-medium mb-2">Preferências</p>
                  <div className="flex flex-wrap gap-6">
                    <Checkbox label="Receber propostas" />
                    <Checkbox label="Aceito os termos" />
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[var(--n-dark-700,#4f4f4f)]">Notificações</span>
                      <Switch />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PROVAS SOCIAIS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <p className="text-center text-[var(--n-dark-700,#4f4f4f)] mb-6">Confiado por equipes de produto e operações</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 opacity-70">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-10 bg-[var(--n-light-100,#e7e7e7)] rounded" />
          ))}
        </div>
      </section>

      {/* RECURSOS */}
      <section id="recursos" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-10">Recursos principais</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Vendas</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Pipeline simples para acelerar a conversão e alinhar seu time.</p>
            <LinkButton href="#">Ver detalhes</LinkButton>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Operações</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Processos padronizados e visibilidade ponta a ponta.</p>
            <LinkButton href="#">Ver detalhes</LinkButton>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--n-light-100,#e7e7e7)]">
            <h3 className="text-xl font-semibold mb-2">Relatórios</h3>
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">Métricas essenciais em tempo real para decisões rápidas.</p>
            <LinkButton href="#">Ver detalhes</LinkButton>
          </div>
        </div>
      </section>

      {/* PLANOS SIMPLES */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold mb-10">Planos</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {["Essencial", "Profissional", "Empresarial"].map((nome, idx) => (
              <div key={nome} className="rounded-lg p-6 border border-[var(--n-light-100,#e7e7e7)] shadow-sm bg-white">
                <h3 className="text-xl font-semibold mb-1">{nome}</h3>
                <p className="text-[var(--n-dark-700,#4f4f4f)] mb-6">Tudo que você precisa para começar</p>
                <div className="text-3xl font-bold mb-6">{idx === 0 ? "R$ 49" : idx === 1 ? "R$ 129" : "Sob consulta"}</div>
                <ul className="space-y-2 text-[var(--n-dark-700,#4f4f4f)] mb-6">
                  <li>• Componentes prontos</li>
                  <li>• Suporte por e-mail</li>
                  <li>• Acesso à documentação</li>
                </ul>
                <Button variant={idx === 1 ? "primary" : "secondary"} size="medium">
                  {idx === 2 ? "Falar com vendas" : "Assinar"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO RÁPIDO */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-2">Fale com o time</h2>
        <p className="text-[var(--n-dark-700,#4f4f4f)] mb-8">Conte um pouco sobre sua necessidade e retornaremos em breve.</p>
        <form className="grid gap-6 md:grid-cols-2">
          <TextField label="Nome" placeholder="Seu nome" fullWidth />
          <TextField label="E-mail" type="email" placeholder="seuemail@dominio.com" fullWidth />
          <TextField label="Empresa" placeholder="Nome da empresa" fullWidth />
          <div>
            <p className="mb-2 text-[14px] text-[var(--n-dark-700,#4f4f4f)]">Tamanho da empresa</p>
            <div className="flex flex-wrap gap-4">
              <Radio name="size" label="1-10" value="1-10" />
              <Radio name="size" label="11-50" value="11-50" />
              <Radio name="size" label="51-200" value="51-200" />
              <Radio name="size" label=">200" value=">200" />
            </div>
          </div>
          <div className="md:col-span-2">
            <Checkbox label="Concordo com a política de privacidade." />
          </div>
          <div className="md:col-span-2 flex gap-4">
            <Button variant="primary" size="medium">Enviar</Button>
            <Button variant="quaternary" size="medium">Limpar</Button>
            <LinkButton href="#">Ver política</LinkButton>
          </div>
        </form>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-[var(--n-light-100,#e7e7e7)]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-[var(--n-dark-700,#4f4f4f)]">
          <span>Negócios • {new Date().getFullYear()}</span>
          <LinkButton href="#">Documentação</LinkButton>
        </div>
      </footer>
    </div>
  );
}


