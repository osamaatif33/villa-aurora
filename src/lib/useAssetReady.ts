import { useEffect, useReducer } from 'react'
import { assetState, subscribeAssets } from './assets'

export function useAssetReady() {
  const [, force] = useReducer((n: number) => n + 1, 0)
  useEffect(() => subscribeAssets(force), [])
  return assetState().ready
}

export function useAssetProgress() {
  const [, force] = useReducer((n: number) => n + 1, 0)
  useEffect(() => subscribeAssets(force), [])
  return assetState()
}
