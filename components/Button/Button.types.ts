import { ReactNode, ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'delete';
export type ButtonSize = 'small' | 'medium';
export type ButtonState = 'default' | 'hover' | 'focus' | 'selected' | 'disabled' | 'load';
export type IconPosition = 'left' | 'right';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /**
   * Conteúdo do botão (texto)
   */
  children?: ReactNode;
  
  /**
   * Variante do botão
   * @default 'primary'
   */
  variant?: ButtonVariant;
  
  /**
   * Tamanho do botão
   * @default 'medium'
   */
  size?: ButtonSize;
  
  /**
   * Estado do botão
   * @default 'default'
   */
  state?: ButtonState;
  
  /**
   * Ícone do botão
   */
  icon?: ReactNode;
  
  /**
   * Posição do ícone
   * @default 'left'
   */
  iconPosition?: IconPosition;
  
  /**
   * Se o botão está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Se o botão está em estado de carregamento
   * @default false
   */
  loading?: boolean;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

