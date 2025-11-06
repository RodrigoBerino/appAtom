import { ButtonHTMLAttributes, MouseEventHandler } from 'react';

export type CloseButtonVariant = 'close' | 'remove';

export interface CloseButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /**
   * Variante do botão (close ou remove)
   * @default 'close'
   */
  variant?: CloseButtonVariant;
  
  /**
   * Callback quando clicado
   */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  
  /**
   * Se o botão está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

