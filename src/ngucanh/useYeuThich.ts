import { createContext, useContext } from 'react'

export interface KieuYeuThich {
  danhSachId: number[]
  ganDoi: (id: number) => void
  laYeuThich: (id: number) => boolean
}

export const NguCanhYeuThich = createContext<KieuYeuThich | null>(null)

export function useYeuThich(): KieuYeuThich {
  const giaTri = useContext(NguCanhYeuThich)
  if (!giaTri) throw new Error('Thiếu NhaCungCapYeuThich')
  return giaTri
}