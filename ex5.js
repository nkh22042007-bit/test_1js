//yc1 :Gọi hàm Status là null là sai vì trong ES6, default parameter chỉ kích hoạt khi đối số truyền vào bị thiếu hẳn hoặc là giá trị undefined. 
//Khác với undefined, null là một kiểu dữ liệu hợp lệ thể hiện giá trị rỗng có chủ đích. 
//Do đó JavaScript vẫn sẽ gán status là null chứ không fallback về "pending"

//yc2 : Em dùng ...items để gom các tham số sản phẩm đằng sau thành một mảng
//Sau đó em check độ dài của mảng này để dùng ` trả về chuỗi tương ứng như thầy yêu cầu

function createOrderMessage(user, status = "pending", ...items) {
  if (items.length > 0) {
    return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items.join(', ')}.`;
  } else {
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống.`;
  }
}
console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột")); 
console.log(createOrderMessage("Lan", "completed")); 
console.log(createOrderMessage("Hải", null, "Bàn phím cơ")); 
