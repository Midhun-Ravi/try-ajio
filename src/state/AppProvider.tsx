import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import type { AppState } from '../types/models';
import type { AppAction } from './actions';
import { appReducer, initialAppState } from './reducer';

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

interface AppProviderProps {
  children: ReactNode;
  initialState?: AppState;
}

export function AppProvider({ children, initialState = initialAppState }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppState(): AppState {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context.state;
}

export function useAppDispatch(): Dispatch<AppAction> {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppDispatch must be used within an AppProvider');
  }
  return context.dispatch;
}
