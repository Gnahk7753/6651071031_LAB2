import { Link } from 'react-router-dom'
import { useYeuThich } from '../ngucanh/useYeuThich'

export default function DauTrang() {
  const { danhSachId } = useYeuThich()

  // Đường dẫn logo tương thích với GitHub Pages và localhost
  const logoUrl = `${import.meta.env.BASE_URL}favicon.svg`

  return (
    <header className="dau-trang">
      <div className="dau-trang-trong">

        {/* Logo và điều hướng về trang chủ */}
        <Link to="/" className="logo">
          <img
            src={logoUrl}
            alt="Logo Homestay Việt"
            width={28}
            height={28}
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />

          <span>Homestay Việt</span>
        </Link>

        {/* Số lượng homestay yêu thích */}
        <p className="nhan-yeu-thich">
          Đã yêu thích: {danhSachId.length}
        </p>

      </div>
    </header>
  )
}