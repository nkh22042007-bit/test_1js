//nguyên nhân là do vòng lặp for đang sử dụng từ khóa var
//nên biến i bị hoisting và có phạm vi toàn cục (hoặc phạm vi hàm). Vòng lặp đồng bộ này chạy rất nhanh và kết thúc với i = 3
//Trong khi đó, setTimeout là một hàm bất đồng bộ, các callback của nó bị đẩy vào Web API rồi chờ trong Event Loop.
//Khi các callback này được thực thi thì chúng đều tham chiếu đến cùng một biến i trong bộ nhớ

//viết laij: 

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}