import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

// Define types for our context
interface ContextValue<T> {
  state: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  updateState: (updates: Partial<T> | ((prevState: T) => Partial<T>)) => void;
  resetState: () => void;
}

interface ProviderProps<T> {
  children: ReactNode;
  value?: T;
}

/**
 * Creates a custom context with provider and state management
 * @template T - Type of the state
 * @param {string} contextName - Name for the context (for debugging)
 * @param {T} initialState - Initial state value
 * @returns {Object} - Object containing Provider component, useContextState hook, and Context object
 */

export function createContextHook<T extends Record<string, any>>(
  contextName: string,
  initialState: T
) {
  // Create a context with undefined as default value
  const Context = createContext<ContextValue<T> | undefined>(undefined);
  Context.displayName = contextName; // Helpful for React DevTools

  // Provider component that will wrap the application or specific parts
  const Provider = ({ children, value = initialState }: ProviderProps<T>) => {
    const [state, setState] = useState<T>(value);

    // Method to update specific parts of the state
    const updateState = useCallback(
      (updates: Partial<T> | ((prevState: T) => Partial<T>)) => {
        setState((prevState) => ({
          ...prevState,
          ...(typeof updates === "function" ? updates(prevState) : updates),
        }));
      },
      []
    );

    // Method to reset state to initial value
    const resetState = useCallback(() => {
      setState(initialState);
    }, []);

    // The actual context value contains the state and utility functions
    const contextValue: ContextValue<T> = {
      state,
      setState,
      updateState,
      resetState,
    };

    return <Context.Provider value={contextValue}>{children}</Context.Provider>;
  };

  // Custom hook to use this context in components
  const useContextState = (): ContextValue<T> => {
    const context = useContext(Context);

    if (context === undefined) {
      throw new Error(`${contextName} must be used within its Provider`);
    }

    return context;
  };

  // Return all the necessary parts
  return {
    Context,
    Provider,
    useContextState,
  };
}
