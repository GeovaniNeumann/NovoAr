import { useEffect } from 'react'

const BASE = 'NovoAr Ar Condicionado Automotivo'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | NovoAr` : `${BASE} | São José dos Pinhais`
  }, [title])
}
