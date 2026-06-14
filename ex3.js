// Cú pháp ... chỉ giúp mình tạo ra bản sao 
// Với các thuộc tính lồng nhau (nested properties) như một mảng hay object con 
// nó vẫn chỉ sao chép địa chỉ tham chiếu
// Nếu em thay đổi mảng con trong biến copy, biến gốc cũng sẽ bị mutate theo

// thực hành :
const state = { user: 'Admin', privileges: ['read', 'write'] };
const newState = {
  ...state, 
  privileges: [...state.privileges, 'delete'] 
};

console.log(newState.privileges);
console.log(state.privileges);   