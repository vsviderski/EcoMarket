import { useParams, useSearchParams } from 'react-router-dom'

export interface IModalRouteParams {
  id: string
  isHideAddBtn?: boolean
}

export function useModalRoute(): IModalRouteParams {
  const { id = '' } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const hide = searchParams.get('hideAdd')
  return {
    id,
    isHideAddBtn: hide === '1' || hide === 'true' ? true : undefined,
  }
}
