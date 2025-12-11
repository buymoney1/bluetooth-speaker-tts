export interface KeyConfig {
    label: string
    value: string
    type: 'char' | 'action'
    action?: 'space' | 'backspace' | 'enter' | 'clear' | 'language'
    className?: string
  }
  
  export const persianLayout: KeyConfig[][] = [
    [
      { label: 'ض', value: 'ض', type: 'char' },
      { label: 'ص', value: 'ص', type: 'char' },
      { label: 'ث', value: 'ث', type: 'char' },
      { label: 'ق', value: 'ق', type: 'char' },
      { label: 'ف', value: 'ف', type: 'char' },
      { label: 'غ', value: 'غ', type: 'char' },
      { label: 'ع', value: 'ع', type: 'char' },
      { label: 'ه', value: 'ه', type: 'char' },
      { label: 'خ', value: 'خ', type: 'char' },
      { label: 'ح', value: 'ح', type: 'char' },
      { label: 'ج', value: 'ج', type: 'char' },
      { label: 'چ', value: 'چ', type: 'char' },
    ],
    [
      { label: 'ش', value: 'ش', type: 'char' },
      { label: 'س', value: 'س', type: 'char' },
      { label: 'ی', value: 'ی', type: 'char' },
      { label: 'ب', value: 'ب', type: 'char' },
      { label: 'ل', value: 'ل', type: 'char' },
      { label: 'ا', value: 'ا', type: 'char' },
      { label: 'ت', value: 'ت', type: 'char' },
      { label: 'ن', value: 'ن', type: 'char' },
      { label: 'م', value: 'م', type: 'char' },
      { label: 'ک', value: 'ک', type: 'char' },
      { label: 'گ', value: 'گ', type: 'char' },
      { label: 'پ', value: 'پ', type: 'char' },
    ],
    [
      { label: 'ظ', value: 'ظ', type: 'char' },
      { label: 'ط', value: 'ط', type: 'char' },
      { label: 'ز', value: 'ز', type: 'char' },
      { label: 'ر', value: 'ر', type: 'char' },
      { label: 'ذ', value: 'ذ', type: 'char' },
      { label: 'د', value: 'د', type: 'char' },
      { label: 'ئ', value: 'ئ', type: 'char' },
      { label: 'و', value: 'و', type: 'char' },
      { label: '.', value: '.', type: 'char' },
      { label: '/', value: '/', type: 'char' },
      { label: 'Space', value: ' ', type: 'action', action: 'space', className: 'col-span-3' },
    ],
    [
      { label: '123', value: '', type: 'action', action: 'language', className: 'col-span-2' },
      { label: 'Clear', value: '', type: 'action', action: 'clear', className: 'col-span-2' },
      { label: '←', value: '', type: 'action', action: 'backspace', className: 'col-span-2' },
      { label: 'Enter', value: '\n', type: 'action', action: 'enter', className: 'col-span-2' },
    ]
  ]
  
  export const englishLayout: KeyConfig[][] = [
    [
      { label: 'Q', value: 'Q', type: 'char' },
      { label: 'W', value: 'W', type: 'char' },
      { label: 'E', value: 'E', type: 'char' },
      { label: 'R', value: 'R', type: 'char' },
      { label: 'T', value: 'T', type: 'char' },
      { label: 'Y', value: 'Y', type: 'char' },
      { label: 'U', value: 'U', type: 'char' },
      { label: 'I', value: 'I', type: 'char' },
      { label: 'O', value: 'O', type: 'char' },
      { label: 'P', value: 'P', type: 'char' },
    ],
    [
      { label: 'A', value: 'A', type: 'char' },
      { label: 'S', value: 'S', type: 'char' },
      { label: 'D', value: 'D', type: 'char' },
      { label: 'F', value: 'F', type: 'char' },
      { label: 'G', value: 'G', type: 'char' },
      { label: 'H', value: 'H', type: 'char' },
      { label: 'J', value: 'J', type: 'char' },
      { label: 'K', value: 'K', type: 'char' },
      { label: 'L', value: 'L', type: 'char' },
    ],
    [
      { label: 'Z', value: 'Z', type: 'char' },
      { label: 'X', value: 'X', type: 'char' },
      { label: 'C', value: 'C', type: 'char' },
      { label: 'V', value: 'V', type: 'char' },
      { label: 'B', value: 'B', type: 'char' },
      { label: 'N', value: 'N', type: 'char' },
      { label: 'M', value: 'M', type: 'char' },
      { label: ',', value: ',', type: 'char' },
      { label: '.', value: '.', type: 'char' },
      { label: 'Space', value: ' ', type: 'action', action: 'space', className: 'col-span-2' },
    ],
    [
      { label: 'فا', value: '', type: 'action', action: 'language', className: 'col-span-2' },
      { label: 'Clear', value: '', type: 'action', action: 'clear', className: 'col-span-2' },
      { label: '←', value: '', type: 'action', action: 'backspace', className: 'col-span-2' },
      { label: 'Enter', value: '\n', type: 'action', action: 'enter', className: 'col-span-2' },
    ]
  ]
  
  export const numberLayout: KeyConfig[][] = [
    [
      { label: '1', value: '1', type: 'char' },
      { label: '2', value: '2', type: 'char' },
      { label: '3', value: '3', type: 'char' },
      { label: '4', value: '4', type: 'char' },
      { label: '5', value: '5', type: 'char' },
    ],
    [
      { label: '6', value: '6', type: 'char' },
      { label: '7', value: '7', type: 'char' },
      { label: '8', value: '8', type: 'char' },
      { label: '9', value: '9', type: 'char' },
      { label: '0', value: '0', type: 'char' },
    ],
    [
      { label: 'فا', value: '', type: 'action', action: 'language', className: 'col-span-3' },
      { label: 'Space', value: ' ', type: 'action', action: 'space', className: 'col-span-4' },
      { label: '←', value: '', type: 'action', action: 'backspace', className: 'col-span-3' },
    ]
  ]