export interface FormField {
  id: string;
  type:
    | 'text'
    | 'email'
    | 'password'
    | 'textarea'
    | 'select'
    | 'radio'
    | 'checkbox'
    | 'file'
    | 'date'
    | 'number';
  label: string;
  placeholder?: string;
  required: boolean;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    min?: number;
    max?: number;
  };
  options?: { value: string; label: string }[]; // Cho select, radio, checkbox
  defaultValue?: any;
  disabled?: boolean;
  description?: string;
  order: number;
  sectionId?: string; // ID của section chứa field này
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  order: number;
  collapsed: boolean; // Có thể thu gọn section không
  fields: FormField[];
  settings?: {
    showTitle: boolean;
    showDescription: boolean;
    backgroundColor?: string;
    borderColor?: string;
    columns: 1 | 2 | 3; // Số cột hiển thị fields trong section
  };
}

export interface FormConfig {
  id: string;
  title: string;
  description?: string;
  sections: FormSection[]; // Thay đổi từ fields thành sections
  settings: {
    submitButtonText: string;
    resetButtonText: string;
    showResetButton: boolean;
    theme: 'default' | 'dark' | 'custom';
    layout: 'vertical' | 'horizontal';
    multiStep: boolean; // Hiển thị dạng multi-step hay single page
    showProgress: boolean; // Hiển thị thanh progress cho multi-step
  };
  createdAt: Date;
  updatedAt: Date;
}

// Interface cho multi-step form
export interface FormStep extends FormSection {
  stepNumber: number;
  isValid?: boolean;
  canNavigateNext?: boolean;
  canNavigatePrev?: boolean;
}
