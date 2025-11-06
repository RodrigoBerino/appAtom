"use client";

import React, { useState } from 'react';
import { Button, Checkbox, Radio, Switch, LinkButton, CloseButton, TextField } from '../../components';

export default function ComponentsPage() {
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [switchChecked, setSwitchChecked] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--n-light-50,#f6f6f6)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-[var(--n-dark-900,#3d3d3d)]">
          Biblioteca de Componentes - Atom
        </h1>

        {/* Buttons Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Buttons
          </h2>

          <div className="space-y-8">
            {/* Primary Buttons */}
            <div>
              <h3 className="text-xl font-medium mb-4 text-[var(--n-dark-700,#4f4f4f)]">
                Primary
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="medium">Default</Button>
                <Button variant="primary" size="medium" state="hover">Hover</Button>
                <Button variant="primary" size="medium" state="selected">Selected</Button>
                <Button variant="primary" size="medium" disabled>Disabled</Button>
                <Button variant="primary" size="medium" loading>Loading</Button>
                <Button variant="primary" size="small">Small</Button>
                <Button variant="primary" size="medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Com Ícone
                </Button>
                <Button variant="primary" size="medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div>
              <h3 className="text-xl font-medium mb-4 text-[var(--n-dark-700,#4f4f4f)]">
                Secondary
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="secondary" size="medium">Default</Button>
                <Button variant="secondary" size="medium" state="hover">Hover</Button>
                <Button variant="secondary" size="medium" state="selected">Selected</Button>
                <Button variant="secondary" size="medium" disabled>Disabled</Button>
                <Button variant="secondary" size="medium" loading>Loading</Button>
                <Button variant="secondary" size="small">Small</Button>
              </div>
            </div>

            {/* Tertiary Buttons */}
            <div>
              <h3 className="text-xl font-medium mb-4 text-[var(--n-dark-700,#4f4f4f)]">
                Tertiary
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="tertiary" size="medium">Default</Button>
                <Button variant="tertiary" size="medium" state="hover">Hover</Button>
                <Button variant="tertiary" size="medium" state="selected">Selected</Button>
                <Button variant="tertiary" size="medium" disabled>Disabled</Button>
                <Button variant="tertiary" size="medium" loading>Loading</Button>
              </div>
            </div>

            {/* Quaternary Buttons */}
            <div>
              <h3 className="text-xl font-medium mb-4 text-[var(--n-dark-700,#4f4f4f)]">
                Quaternary
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="quaternary" size="medium">Default</Button>
                <Button variant="quaternary" size="medium" state="hover">Hover</Button>
                <Button variant="quaternary" size="medium" state="selected">Selected</Button>
                <Button variant="quaternary" size="medium" disabled>Disabled</Button>
                <Button variant="quaternary" size="medium" loading>Loading</Button>
              </div>
            </div>

            {/* Delete Buttons */}
            <div>
              <h3 className="text-xl font-medium mb-4 text-[var(--n-dark-700,#4f4f4f)]">
                Delete
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="delete" size="medium">Excluir</Button>
                <Button variant="delete" size="medium" state="hover">Hover</Button>
                <Button variant="delete" size="medium" state="selected">Selected</Button>
                <Button variant="delete" size="medium" disabled>Disabled</Button>
                <Button variant="delete" size="medium" loading>Loading</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Checkbox Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Checkbox
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 items-center">
              <Checkbox label="Checkbox Default" />
              <Checkbox label="Checkbox Checked" checked />
              <Checkbox label="Checkbox Disabled" disabled />
              <Checkbox label="Checkbox Disabled Checked" checked disabled />
              <Checkbox label="Checkbox Small" size="small" />
              <Checkbox 
                label="Checkbox Interativo" 
                checked={checkboxChecked}
                onChange={(e) => setCheckboxChecked(e.target.checked)}
              />
            </div>
          </div>
        </section>

        {/* Radio Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Radio Button
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 items-center">
              <Radio name="radio-demo" label="Option 1" value="option1" checked={radioValue === 'option1'} onChange={(e) => setRadioValue(e.target.value)} />
              <Radio name="radio-demo" label="Option 2" value="option2" checked={radioValue === 'option2'} onChange={(e) => setRadioValue(e.target.value)} />
              <Radio name="radio-demo" label="Option 3" value="option3" checked={radioValue === 'option3'} onChange={(e) => setRadioValue(e.target.value)} />
              <Radio name="radio-disabled" label="Disabled" disabled />
              <Radio name="radio-disabled" label="Disabled Checked" checked disabled />
            </div>
          </div>
        </section>

        {/* Switch Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Switch
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 items-center">
              <Switch label="Switch Default" />
              <Switch label="Switch Checked" checked />
              <Switch label="Switch Disabled" disabled />
              <Switch label="Switch Disabled Checked" checked disabled />
              <Switch 
                label="Switch Interativo" 
                checked={switchChecked}
                onChange={(e) => setSwitchChecked(e.target.checked)}
              />
            </div>
          </div>
        </section>

        {/* Link Button Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Link Button
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 items-center">
              <LinkButton href="#">Link Button</LinkButton>
              <LinkButton href="#" disabled>Link Disabled</LinkButton>
              <LinkButton onClick={() => alert('Clicked!')}>Link Button (onClick)</LinkButton>
            </div>
          </div>
        </section>

        {/* Close Button Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Close Button
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 items-center">
              <CloseButton variant="close" />
              <CloseButton variant="close" onClick={() => alert('Close clicked!')} />
              <CloseButton variant="remove" />
              <CloseButton variant="remove" onClick={() => alert('Remove clicked!')} />
              <CloseButton variant="close" disabled />
            </div>
          </div>
        </section>

        {/* Text Field Section */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Text Field
          </h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextField label="Nome" placeholder="Digite seu nome" helperText="Ex.: João Silva" />
              <TextField label="E-mail" type="email" placeholder="nome@empresa.com" />
              <TextField label="Senha" type="password" placeholder="••••••••" />
              <TextField label="Desabilitado" placeholder="Campo desabilitado" disabled />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TextField size="small" label="Pequeno" placeholder="Small" />
              <TextField size="medium" label="Médio" placeholder="Medium" />
              <TextField size="large" label="Grande" placeholder="Large" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TextField label="Erro" placeholder="Com erro" errorText="Mensagem de erro" state="error" />
              <TextField label="Sucesso" placeholder="Com sucesso" successText="Tudo certo!" state="success" />
              <TextField label="Aviso" placeholder="Com aviso" warningText="Atenção necessária" state="warning" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextField
                label="Com ícones"
                placeholder="Buscar..."
                leftIcon={(
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                )}
                rightIcon={(
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14" />
                  </svg>
                )}
              />

              <TextField label="Full width" placeholder="Ocupar largura total" fullWidth />
            </div>
          </div>
        </section>

        {/* Tokens Reference */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--n-dark-800,#454545)]">
            Design Tokens
          </h2>
          <div className="space-y-4">
            <p className="text-[var(--n-dark-700,#4f4f4f)] mb-4">
              Todos os tokens do design system estão definidos em <code className="bg-gray-100 px-2 py-1 rounded">tokens/design-tokens.css</code>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 border rounded">
                <div className="w-full h-16 rounded mb-2" style={{ backgroundColor: 'var(--p-main-500)' }}></div>
                <p className="text-sm font-medium">Primary Main</p>
                <p className="text-xs text-gray-500">--p-main-500</p>
              </div>
              <div className="p-4 border rounded">
                <div className="w-full h-16 rounded mb-2" style={{ backgroundColor: 'var(--s-dark-700)' }}></div>
                <p className="text-sm font-medium">Secondary Dark</p>
                <p className="text-xs text-gray-500">--s-dark-700</p>
              </div>
              <div className="p-4 border rounded">
                <div className="w-full h-16 rounded mb-2" style={{ backgroundColor: 'var(--n-dark-950)' }}></div>
                <p className="text-sm font-medium">Neutral Dark</p>
                <p className="text-xs text-gray-500">--n-dark-950</p>
              </div>
              <div className="p-4 border rounded">
                <div className="w-full h-16 rounded mb-2" style={{ backgroundColor: 'var(--error-dark-700)' }}></div>
                <p className="text-sm font-medium">Error Dark</p>
                <p className="text-xs text-gray-500">--error-dark-700</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

