import { useCallback, useState } from 'react'
import { useDuLieu } from '../hooks/useDuLieu'
import { useYeuThich } from '../ngucanh/useYeuThich'
import type { Homestay } from '../kieuDuLieu'
import TheHomestay from '../components/TheHomestay'
import KhungXuong from '../components/KhungXuong'
import ModalChiTiet from '../components/ModalChiTiet'

export default function TrangDanhSach() {
  const { danhSach, dangTai } = useDuLieu()
  const { laYeuThich } = useYeuThich()
  const [tuKhoa, setTuKhoa] = useState('')
  const [chiYeuThich, setChiYeuThich] = useState(false)
  const [dangXem, setDangXem] = useState<Homestay | null>(null)
  const dongModal = useCallback(() => setDangXem(null), [])

  const ketQua = danhSach.filter((h) => {
    const khop = `${h.ten} ${h.diaDiem}`.toLowerCase().includes(tuKhoa.trim().toLowerCase())
    return khop && (!chiYeuThich || laYeuThich(h.id))
  })

  return (
    <>
      <section className="banner">
        <div className="banner-trong">
          <h1 className="banner-tieude">Ở lại một đêm, nhớ cả chuyến đi.</h1>
          <p className="banner-mota">20 lựa chọn phòng tại 6 cơ sở Chez Mimosa ở TP. Hồ Chí Minh và Hội An. Giá tham khảo từ website chính thức; điểm 5.0/5 là đánh giá tổng hợp toàn hệ thống.</p>
          <div className="hop-tim-kiem">
            <label htmlFor="o-tim-kiem" className="chi-doc-man-hinh">Tìm homestay theo tên hoặc địa điểm</label>
            <input
              id="o-tim-kiem"
              type="search"
              value={tuKhoa}
              onChange={(e) => setTuKhoa(e.target.value)}
              placeholder="Tìm theo tên hoặc địa điểm, ví dụ: Đà Lạt"
              className="o-nhap"
            />
            <label htmlFor="chi-yeu-thich" className="nhan-tick">
              <input id="chi-yeu-thich" type="checkbox" checked={chiYeuThich} onChange={(e) => setChiYeuThich(e.target.checked)} className="o-tick" />
              Chỉ xem đã yêu thích
            </label>
          </div>
        </div>
      </section>

      <section id="danh-sach" className="khu-danh-sach" aria-busy={dangTai}>
        {!dangTai && ketQua.length === 0 ? (
          <p className="thong-bao-trong">
            {chiYeuThich ? 'Bạn chưa lưu homestay nào. Bấm biểu tượng trái tim trên thẻ để lưu.' : 'Không có homestay phù hợp. Thử từ khóa khác nhé.'}
          </p>
        ) : (
          <div className="luoi-homestay">
            {dangTai
              ? Array.from({ length: 6 }, (_, i) => <KhungXuong key={i} />)
              : ketQua.map((h) => <TheHomestay key={h.id} homestay={h} khiXemNhanh={setDangXem} />)}
          </div>
        )}
      </section>

      {dangXem && <ModalChiTiet homestay={dangXem} khiDong={dongModal} />}
    </>
  )
}