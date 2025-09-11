import { useEffect } from 'react';

type KeyboardEventHandler = (event: KeyboardEvent) => void;

interface UseKeyboardOptions {
  preventDefault?: boolean;
  stopPropagation?: boolean;
}

export const useKeyboard = (
  key: string,
  handler: KeyboardEventHandler,
  options: UseKeyboardOptions = {}
): void => {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent): void => {
      if (event.key === key) {
        if (options.preventDefault) {
          event.preventDefault();
        }
        if (options.stopPropagation) {
          event.stopPropagation();
        }
        handler(event);
      }
    };

    document.addEventListener('keydown', handleKeyPress);

    return (): void => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [key, handler, options.preventDefault, options.stopPropagation]);
};
