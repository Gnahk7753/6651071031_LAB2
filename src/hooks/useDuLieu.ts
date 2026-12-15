import { useEffect, useState } from 'react'
import duLieu from '../data/data.json'
import type { Homestay } from '../kieuDuLieu'

export function useDuLieu() {
  const [danhSach, setDanhSach] = useState<Homestay[]>([])
  const [dangTai, setDangTai] = useState(true)

  useEffect(() => {
    const hen = setTimeout(() => {
      setDanhSach(duLieu as Homestay[])
      setDangTai(false)
    }, 1200)
    return () => clearTimeout(hen)
  }, [])

  return { danhSach, dangTai }
}