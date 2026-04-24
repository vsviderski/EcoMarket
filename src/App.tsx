import { useLayoutEffect, type FC } from 'react'
import { runInAction } from 'mobx'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { stores } from '$app/stores'
import { demoCatalogue } from './data/demoCatalogue'
import { ProductModal } from './ProductModal'

import './App.scss'

export const App: FC = () => {
  useLayoutEffect(() => {
    runInAction(() => {
      stores.catalogueStore.catalogueProducts = demoCatalogue
    })
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/product/:id" element={<ProductModal />} />
        <Route path="*" element={<Navigate to="/product/demo-1" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
