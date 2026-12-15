import { Link } from 'react-router-dom'
import type { Homestay } from '../kieuDuLieu'
import { formatCurrency, truncateText } from '../utils'
import { useYeuThich } from '../ngucanh/useYeuThich'
import NutTim from './NutTim'

interface Props {
  homestay: Homestay
  khiXemNhanh: (h: Homestay) => void
}

export default function TheHomestay({ homestay, khiXemNhanh }: Props) {
  const { laYeuThich, ganDoi } = useYeuThich()
  return (
    <article className="the-homestay">
      <div className="the-anh">
        <img
          src={homestay.anh}
          alt={`Ảnh homestay ${homestay.ten} tại ${homestay.diaDiem}`}
          loading="lazy"
          width={800}
          height={600}
          className="the-anh-hinh"
        />
        <div className="the-nut-tim">
          <NutTim dangChon={laYeuThich(homestay.id)} khiBam={() => ganDoi(homestay.id)} ten={homestay.ten} />
        </div>
        <span className="the-danh-gia">
          ★ {homestay.danhGia.toFixed(1)}
        </span>
      </div>
      <div className="the-noidung">
        <h3 className="the-tieude">
          <Link to={`/item/${homestay.id}`} className="the-lienket">{homestay.ten}</Link>
        </h3>
        <p className="the-diadiem">{homestay.diaDiem} · tối đa {homestay.soKhach} khách</p>
        <p className="the-mota">{truncateText(homestay.moTa, 80)}</p>
        <div className="the-chan">
          <p className="the-gia">
            {formatCurrency(homestay.gia)}
            <span className="gia-donvi"> /đêm</span>
          </p>
          <button
            type="button"
            onClick={() => khiXemNhanh(homestay)}
            className="nut-vien"
          >
            Xem nhanh
          </button>
        </div>
      </div>
    </article>
  )
}