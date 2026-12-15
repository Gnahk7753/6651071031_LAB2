import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Homestay } from '../kieuDuLieu'
import { formatCurrency } from '../utils'
import { useYeuThich } from '../ngucanh/useYeuThich'
import NutTim from './NutTim'

interface Props {
  homestay: Homestay
  khiDong: () => void
}

export default function ModalChiTiet({ homestay, khiDong }: Props) {
  const hopRef = useRef<HTMLDivElement>(null)
  const { laYeuThich, ganDoi } = useYeuThich()

  useEffect(() => {
    const phanTuTruoc = document.activeElement as HTMLElement | null
    const layDanhSachFocus = () =>
      Array.from(hopRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])

    layDanhSachFocus()[0]?.focus()
    document.body.style.overflow = 'hidden'

    const xuLyPhim = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        khiDong() // đóng modal bằng ESC
        return
      }
      if (e.key !== 'Tab') return
      const ds = layDanhSachFocus()
      if (ds.length === 0) return
      const dau = ds[0]
      const cuoi = ds[ds.length - 1]
      if (e.shiftKey && document.activeElement === dau) {
        e.preventDefault()
        cuoi.focus()
      } else if (!e.shiftKey && document.activeElement === cuoi) {
        e.preventDefault()
        dau.focus()
      }
    }

    document.addEventListener('keydown', xuLyPhim)
    return () => {
      document.removeEventListener('keydown', xuLyPhim)
      document.body.style.overflow = ''
      phanTuTruoc?.focus()
    }
  }, [khiDong])

  return (
    <div
      className="lop-phu"
      onClick={(e) => e.target === e.currentTarget && khiDong()}
    >
      <div
        ref={hopRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tieu-de-modal"
        className="hop-modal"
      >
        <div className="modal-anh-khung">
          <img src={homestay.anh} alt={`Ảnh homestay ${homestay.ten} tại ${homestay.diaDiem}`} width={800} height={600} className="modal-anh" />
          <button
            type="button"
            onClick={khiDong}
            aria-label="Đóng cửa sổ chi tiết"
            className="nut-dong"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className="modal-noidung">
          <div className="modal-dau">
            <div>
              <h2 id="tieu-de-modal" className="modal-tieude">{homestay.ten}</h2>
              <p className="modal-diadiem">{homestay.diaDiem} · ★ {homestay.danhGia.toFixed(1)}</p>
            </div>
            <NutTim dangChon={laYeuThich(homestay.id)} khiBam={() => ganDoi(homestay.id)} ten={homestay.ten} />
          </div>
          <p className="modal-mota">{homestay.moTa}</p>
          <p className="modal-thongso">{homestay.soPhong} phòng ngủ · tối đa {homestay.soKhach} khách</p>
          <ul className="danh-sach-tien-nghi">
            {homestay.tienNghi.map((t) => (
              <li key={t} className="tien-nghi">{t}</li>
            ))}
          </ul>
          <div className="modal-chan">
            <p className="modal-gia">
              {formatCurrency(homestay.gia)}
              <span className="gia-donvi"> /đêm</span>
            </p>
            <Link to={`/item/${homestay.id}`} className="nut-chinh">
              Xem trang đầy đủ
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}