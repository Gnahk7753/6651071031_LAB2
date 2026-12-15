import { Link } from 'react-router-dom'
import { useYeuThich } from '../ngucanh/useYeuThich'

export default function DauTrang() {
  const { danhSachId } = useYeuThich()
  return (
    <header className="dau-trang">
      <div className="dau-trang-trong">
        <Link to="/" className="logo">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="Logo Homestay Việt" width={28} height={28} />
          Homestay Việt
        </Link>
        <p className="nhan-yeu-thich">Đã yêu thích: {danhSachId.length}</p>
      </div>
    </header>
  )
}