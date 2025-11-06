export type TextFieldSize = 'small' | 'medium' | 'large';

export type TextFieldState = 'default' | 'hover' | 'focused' | 'disabled' | 'error' | 'success' | 'warning';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  warningText?: string;
  size?: TextFieldSize;
  state?: TextFieldState;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}



