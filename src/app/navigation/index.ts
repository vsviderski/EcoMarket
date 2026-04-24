export const Stacks = {
  ModalsStack: 'ModalsStack',
} as const

export const EModalsStack = {
  DebugCodeModal: 'DebugCodeModal',
} as const

export const AppNavigator = {
  push: (_stack: string, _params: { screen: string }): void => {
    window.alert('Навигация DebugCodeModal (веб-заглушка)')
  },
}

export * from './useModalRoute'
