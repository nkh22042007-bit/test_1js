// hàm .map() sinh ra để biến đổi và luôn trả về một mảng mới có độ dài y hệt mảng ban đầu
// Nếu mình lồng if vào mà không xử lý trường hợp else, các phần tử không thỏa điều kiện sẽ ngầm định bị biến thành undefined
// Kết quả trả về sẽ là một mảng bị lẫn dữ liệu rác

// code tối ưu áp dụng arrow funtion:
const users = [
  { id: 1, role: 'admin', active: true },
  { id: 2, role: 'user', active: false },
  { id: 3, role: 'admin', active: true }
];

const adminIds = users
  .filter(user => user.role === 'admin' && user.active)
  .map(user => user.id);

console.log(adminIds); 