import { useEffect, useState, type ReactNode } from 'react'
import { NguCanhYeuThich } from '../ngucanh/useYeuThich'

const KHOA = 'homestay_yeu_thich'

function docTuBoNho(): number[] {
  try {
    const chuoi = localStorage.getItem(KHOA)
    return chuoi ? (JSON.parse(chuoi) as number[]) : []
  } catch {
    return []
  }
}

export default function NhaCungCapYeuThich({ children }: { children: ReactNode }) {
  const [danhSachId, setDanhSachId] = useState<number[]>(docTuBoNho)

  useEffect(() => {
    localStorage.setItem(KHOA, JSON.stringify(danhSachId))
  }, [danhSachId])

  const ganDoi = (id: number) =>
    setDanhSachId((cu) => (cu.includes(id) ? cu.filter((x) => x !== id) : [...cu, id]))

  return (
    <NguCanhYeuThich.Provider value={{ danhSachId, ganDoi, laYeuThich: (id) => danhSachId.includes(id) }}>
      {children}
    </NguCanhYeuThich.Provider>
  )
}