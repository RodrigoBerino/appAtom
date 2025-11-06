import { InputHTMLAttributes, ChangeEventHandler } from 'react';

export type SwitchSize = 'small' | 'medium';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * Se o switch está ativado
   * @default false
   */
  checked?: boolean;
  
  /**
   * Se o switch está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Label do switch
   */
  label?: string;
  
  /**
   * Callback quando o valor muda
   */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  
  /**
   * Tamanho do switch
   * @default 'medium'
   */
  size?: SwitchSize;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

