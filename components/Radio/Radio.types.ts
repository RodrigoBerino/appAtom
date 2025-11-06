import { InputHTMLAttributes, ChangeEventHandler } from 'react';

export type RadioSize = 'small' | 'medium';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * Se o radio está selecionado
   * @default false
   */
  checked?: boolean;
  
  /**
   * Se o radio está desabilitado
   * @default false
   */
  disabled?: boolean;
  
  /**
   * Label do radio
   */
  label?: string;
  
  /**
   * Nome do grupo de radio buttons
   */
  name?: string;
  
  /**
   * Valor do radio button
   */
  value?: string;
  
  /**
   * Callback quando o valor muda
   */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  
  /**
   * Tamanho do radio
   * @default 'medium'
   */
  size?: RadioSize;
  
  /**
   * Classe CSS adicional
   */
  className?: string;
}

