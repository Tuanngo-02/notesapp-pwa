# Ứng dụng ghi chú (PWA)

## Mô tả dự án

- Ứng dụng cho phép người dùng tạo, lưu trữ, xóa các ghi chú cá nhân ngay trên trình duyệt (dữ liệu lưu bằng localStorage).
- Giao diện đơn giản, thân thiện, tối ưu cho cả máy tính và thiết bị di động.
- Hỗ trợ cài đặt như một ứng dụng PWA (có thể thêm vào màn hình chính, hoạt động offline cơ bản).

## Cách cài đặt và chạy ứng dụng

### 1. Cài đặt Node.js và npm
- Tải và cài đặt Node.js tại: https://nodejs.org/

### 2. Cài đặt thư viện
```bash
npm install
```

### 3. Chạy ứng dụng ở chế độ phát triển
```bash
npm start
```
- Truy cập: http://localhost:3000

### 4. Build bản production
```bash
npm run build
```
- Thư mục `build/` sẽ chứa mã nguồn đã tối ưu sẵn sàng để deploy.

## Hướng dẫn sử dụng

- **Ghi chú:**
	- Nhập nội dung vào ô, nhấn "Thêm" để lưu ghi chú.
	- Nhấn biểu tượng ❌ để xóa ghi chú.
	- Ghi chú sẽ được lưu tự động trên trình duyệt, không bị mất khi tải lại trang.
- **Cài đặt PWA:**
	- Trên trình duyệt hỗ trợ (Chrome, Edge, v.v.), nhấn "Cài đặt ứng dụng" hoặc "Add to Home Screen" để sử dụng như app di động.

## Công nghệ sử dụng
- ReactJS
- Progressive Web App (PWA)
- LocalStorage

## Tác giả
- Ngô Thanh Tuấn



