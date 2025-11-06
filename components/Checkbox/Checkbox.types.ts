import { InputHTMLAttributes, ChangeEventHandler } from 'react';

export type CheckboxSize = 'small' | 'medium';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * Se o checkbox está marcado
   * @default false
   */
  checked?: boolean;
  
  /**
   * Se o checkbox está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Label do checkbox
   */
  label?: string;
  
  /**
   * Callback quando o valor muda
   */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  
  /**
   * Tamanho do checkbox
   * @default 'medium'
   */
  size?: CheckboxSize;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

