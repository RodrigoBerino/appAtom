import { ReactNode, AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEventHandler } from 'react';

export interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement> & ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /**
   * Conteúdo do link button
   */
  children: ReactNode;
  
  /**
   * Se o link button está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * URL do link (se fornecido, renderiza como <a>, senão como <button>)
   */
  href?: string;
  
  /**
   * Callback quando clicado
   */
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

