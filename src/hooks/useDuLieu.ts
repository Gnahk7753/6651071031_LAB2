import { useEffect, useState } from 'react'
import duLieu from '../data/data.json'
import type { Homestay } from '../kieuDuLieu'

export function useDuLieu() {
  const [danhSach, setDanhSach] = useState<Homestay[]>([])
  const [dangTai, setDangTai] = useState(true)
  const [loi, setLoi] = useState<string | null>(null)

  useEffect(() => {
    const hen = setTimeout(() => {
      try {
        if (!Array.isArray(duLieu)) {
          throw new Error('Dữ liệu homestay không đúng định dạng.')
        }

        setDanhSach(duLieu as Homestay[])
        setLoi(null)

      } catch (error) {
        console.error('Lỗi tải dữ liệu homestay:', error)
        setDanhSach([])
        setLoi('Không thể tải dữ liệu homestay.')

      } finally {
        setDangTai(false)
      }
    }, 1200)

    return () => clearTimeout(hen)
  }, [])

  return {
    danhSach,
    dangTai,
    loi,
  }
}