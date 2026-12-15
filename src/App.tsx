import { Link, Route, Routes } from 'react-router-dom'
import NhaCungCapYeuThich from './components/NhaCungCapYeuThich'
import DauTrang from './components/DauTrang'
import ChanTrang from './components/ChanTrang'
import TrangDanhSach from './pages/TrangDanhSach'
import TrangChiTiet from './pages/TrangChiTiet'

export default function App() {
  return (
    <NhaCungCapYeuThich>
      <DauTrang />
      <main id="noidung-chinh" className="khu-noidung">
        <Routes>
          <Route path="/" element={<TrangDanhSach />} />
          <Route path="/item/:id" element={<TrangChiTiet />} />
          <Route
            path="*"
            element={
              <p className="thong-bao-trong">
                Không tìm thấy trang này.{' '}
                <Link to="/" className="lien-ket-nhan">Về trang chủ</Link>
              </p>
            }
          />
        </Routes>
      </main>
      <ChanTrang />
    </NhaCungCapYeuThich>
  )
}