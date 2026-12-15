import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDuLieu } from '../hooks/useDuLieu'
import { useYeuThich } from '../ngucanh/useYeuThich'
import { formatCurrency } from '../utils'
import NutTim from '../components/NutTim'

export default function TrangChiTiet() {
  const { id } = useParams()
  const { danhSach, dangTai } = useDuLieu()
  const { laYeuThich, ganDoi } = useYeuThich()
  const [daGui, setDaGui] = useState(false)
  const homestay = danhSach.find((h) => h.id === Number(id))

  return (
    <div className="trang-chi-tiet">
      <Link to="/" className="lien-ket-quaylai">← Quay lại danh sách</Link>

      {dangTai ? (
        <div aria-hidden="true" className="xuong-chitiet">
          <div className="xuong-anh-lon" />
          <div className="xuong-cot">
            <div className="xuong-khoi xuong-tieude-lon" />
            <div className="xuong-khoi xuong-dong-ngan" />
            <div className="xuong-khoi xuong-khoi-lon" />
          </div>
        </div>
      ) : !homestay ? (
        <p className="chitiet-khongthay">Không tìm thấy homestay này.</p>
      ) : (
        <article className="chitiet-luoi">
          <img src={homestay.anh} alt={`Ảnh homestay ${homestay.ten} tại ${homestay.diaDiem}`} width={800} height={600} className="chitiet-anh" />
          <div className="chitiet-noidung">
            <div className="chitiet-dau">
              <div>
                <h1 className="chitiet-tieude">{homestay.ten}</h1>
                <p className="chitiet-diadiem">{homestay.diaDiem} · ★ {homestay.danhGia.toFixed(1)}</p>
              </div>
              <NutTim dangChon={laYeuThich(homestay.id)} khiBam={() => ganDoi(homestay.id)} ten={homestay.ten} />
            </div>
            <p className="chitiet-mota">{homestay.moTa}</p>
            <p className="chitiet-thongso">{homestay.soPhong} phòng ngủ · tối đa {homestay.soKhach} khách</p>
            <ul className="danh-sach-tien-nghi">
              {homestay.tienNghi.map((t) => (
                <li key={t} className="tien-nghi">{t}</li>
              ))}
            </ul>
            <p className="chitiet-gia">
              {formatCurrency(homestay.gia)}
              <span className="gia-donvi-lon"> /đêm</span>
            </p>
            <button type="button" onClick={() => setDaGui(true)} className="nut-chinh-lon">
              Gửi yêu cầu đặt phòng
            </button>
            {daGui && <p role="status" className="chitiet-thongbao">Đã ghi nhận yêu cầu đặt phòng (bản demo).</p>}
          </div>
        </article>
      )}
    </div>
  )
}