
/* =========================================================
   APP CODE (khởi động chỉ khi đã đăng nhập)
   ========================================================= */
if(!window.__USER){
  // chưa đăng nhập -> không chạy app
} else {

/* =========================================================
   0) BÀI HỌC + LỘ TRÌNH (mở khóa khi PASS)
   ========================================================= */
const LESSONS = [
{
    id:"A1",
    level:"easy",
    title:"A1 — In lời chào",
    short:"Làm quen print()",
    skill:"print, chuỗi",
    input:"(không có)",
    output:"Hello Python",
    text:"Viết chương trình in ra đúng một dòng: Hello Python",
    sampleIn:"",
    sampleOut:"Hello Python\n",
    tests:[{stdin:"", expected:"Hello Python\n"}],
    scaffold:`# A1: In lời chào
# Yêu cầu: in ra đúng 1 dòng "Hello Python"
# (Không cần nhập)
`,
    snips:[{d:"Gợi ý: dùng print()", t:"# Gợi ý: dùng print(\"...\")\n"}, {d:"Ví dụ lệnh in", t:"print(\"Hello Python\")\n"}]
  },
{
    id:"A2",
    level:"easy",
    title:"A2 — Tổng 2 số",
    short:"Nhập 2 số, in tổng",
    skill:"input, int, +",
    input:"1 dòng gồm 2 số nguyên a b",
    output:"Tổng a+b",
    text:"Nhập a và b, in ra tổng của chúng.",
    sampleIn:"3 5\n",
    sampleOut:"8\n",
    tests:[{stdin:"3 5\n", expected:"8\n"}, {stdin:"-2 10\n", expected:"8\n"}],
    scaffold:`# A2: Tổng 2 số
# Đọc a, b và in a+b
`,
    snips:[{d:"Đọc 2 số trên 1 dòng", t:"a, b = map(int, input().split())\n"}, {d:"In tổng", t:"print(a + b)\n"}]
  },
{
    id:"A3",
    level:"easy",
    title:"A3 — Hiệu và tích",
    short:"Tính a-b và a*b",
    skill:"toán cơ bản",
    input:"1 dòng gồm 2 số nguyên a b",
    output:"2 dòng: a-b và a*b",
    text:"Nhập a b. Dòng 1 in a-b. Dòng 2 in a*b.",
    sampleIn:"7 2\n",
    sampleOut:"5\n14\n",
    tests:[{stdin:"7 2\n", expected:"5\n14\n"}, {stdin:"-3 4\n", expected:"-7\n-12\n"}],
    scaffold:`# A3: Hiệu và tích
# In ra 2 dòng: a-b và a*b
`,
    snips:[{d:"Tách input", t:"a, b = map(int, input().split())\n"}, {d:"In 2 dòng", t:"print(a - b)\nprint(a * b)\n"}]
  },
{
    id:"A4",
    level:"easy",
    title:"A4 — Phân loại học lực",
    short:"if/elif theo điểm",
    skill:"if/elif",
    input:"1 số thực x (0..10)",
    output:"Chuỗi: Gioi/Kha/TB/Yeu",
    text:"Nhập điểm x. In: \"Gioi\" (>=8), \"Kha\" (>=6.5), \"TB\" (>=5), còn lại \"Yeu\".",
    sampleIn:"7.8\n",
    sampleOut:"Kha\n",
    tests:[{stdin:"8\n", expected:"Gioi\n"}, {stdin:"6.5\n", expected:"Kha\n"}, {stdin:"4.9\n", expected:"Yeu\n"}],
    scaffold:`# A4: Phân loại học lực
# Điều kiện: >=8 Gioi, >=6.5 Kha, >=5 TB, else Yeu
`,
    snips:[{d:"Khung if/elif", t:"x = float(input())\nif x >= 8:\n    ...\nelif x >= 6.5:\n    ...\n"}, {d:"Lưu ý in đúng chữ", t:"# In đúng một trong: Gioi / Kha / TB / Yeu\n"}]
  },
{
    id:"A5",
    level:"easy",
    title:"A5 — Tổng 1..n",
    short:"Vòng lặp cơ bản",
    skill:"for, tổng dồn",
    input:"1 số nguyên n (n>=1)",
    output:"Tổng 1+2+...+n",
    text:"Nhập n, tính và in tổng từ 1 đến n.",
    sampleIn:"5\n",
    sampleOut:"15\n",
    tests:[{stdin:"5\n", expected:"15\n"}, {stdin:"1\n", expected:"1\n"}, {stdin:"10\n", expected:"55\n"}],
    scaffold:`# A5: Tổng 1..n
# Gợi ý: dùng for hoặc công thức n*(n+1)//2
`,
    snips:[{d:"Gợi ý công thức", t:"# total = n*(n+1)//2\n"}, {d:"Gợi ý vòng lặp", t:"total = 0\nfor i in range(1, n+1):\n    total += i\n"}]
  },
{
    id:"A6",
    level:"easy",
    title:"A6 — Năm nhuận",
    short:"Điều kiện nhiều nhánh",
    skill:"if, chia hết",
    input:"1 số nguyên y",
    output:"YES nếu năm nhuận, NO nếu không",
    text:"Quy tắc: nhuận nếu (chia hết 400) hoặc (chia hết 4 và không chia hết 100).",
    sampleIn:"2000\n",
    sampleOut:"YES\n",
    tests:[{stdin:"2000\n", expected:"YES\n"}, {stdin:"1900\n", expected:"NO\n"}, {stdin:"2024\n", expected:"YES\n"}],
    scaffold:`# A6: Năm nhuận
# In YES/NO theo quy tắc nhuận.
`,
    snips:[{d:"Gợi ý điều kiện", t:"# if (y%400==0) or (y%4==0 and y%100!=0):\n"}, {d:"In YES/NO", t:"print(\"YES\")\n# hoặc print(\"NO\")\n"}]
  },
{
    id:"A7",
    level:"easy",
    title:"A7 — Chẵn hay lẻ",
    short:"Toán chia dư",
    skill:"%, if",
    input:"1 số nguyên n",
    output:"EVEN hoặc ODD",
    text:"Nhập n. Nếu n chẵn in \"EVEN\", ngược lại in \"ODD\".",
    sampleIn:"9\n",
    sampleOut:"ODD\n",
    tests:[{stdin:"9\n", expected:"ODD\n"}, {stdin:"10\n", expected:"EVEN\n"}],
    scaffold:`# A7: Chẵn hay lẻ
# In EVEN nếu n%2==0, else ODD
`,
    snips:[{d:"Gợi ý %", t:"n = int(input())\nif n % 2 == 0:\n    ...\n"}, {d:"Chuỗi in ra", t:"# In đúng: EVEN hoặc ODD\n"}]
  },
{
    id:"A8",
    level:"easy",
    title:"A8 — Số lớn nhất (3 số)",
    short:"So sánh max",
    skill:"max, if",
    input:"1 dòng gồm 3 số nguyên a b c",
    output:"Số lớn nhất",
    text:"Nhập a b c. In ra giá trị lớn nhất.",
    sampleIn:"1 9 3\n",
    sampleOut:"9\n",
    tests:[{stdin:"1 9 3\n", expected:"9\n"}, {stdin:"-5 -2 -7\n", expected:"-2\n"}],
    scaffold:`# A8: Max 3 số
# Có thể dùng max(a,b,c)
`,
    snips:[{d:"Đọc 3 số", t:"a, b, c = map(int, input().split())\n"}, {d:"Dùng max", t:"print(max(a, b, c))\n"}]
  },
{
    id:"A9",
    level:"easy",
    title:"A9 — Số nguyên tố",
    short:"Kiểm tra prime",
    skill:"for, căn bậc hai",
    input:"1 số nguyên n (n>=0)",
    output:"YES/NO",
    text:"In YES nếu n là số nguyên tố, ngược lại NO.",
    sampleIn:"17\n",
    sampleOut:"YES\n",
    tests:[{stdin:"17\n", expected:"YES\n"}, {stdin:"1\n", expected:"NO\n"}, {stdin:"49\n", expected:"NO\n"}],
    scaffold:`# A9: Số nguyên tố
# Gợi ý: n<2 => NO; thử i từ 2..sqrt(n)
`,
    snips:[{d:"Khung kiểm tra", t:"n = int(input())\nif n < 2:\n    ...\n"}, {d:"Vòng lặp tới sqrt", t:"import math\nr = int(math.isqrt(n))\nfor i in range(2, r+1):\n    ...\n"}]
  },
{
    id:"A10",
    level:"easy",
    title:"A10 — Tổng chữ số",
    short:"Tổng các chữ số của n",
    skill:"while, //, %",
    input:"1 số nguyên n (n>=0)",
    output:"Tổng các chữ số",
    text:"Ví dụ 123 -> 6. Nếu n=0 thì tổng là 0.",
    sampleIn:"123\n",
    sampleOut:"6\n",
    tests:[{stdin:"123\n", expected:"6\n"}, {stdin:"0\n", expected:"0\n"}, {stdin:"907\n", expected:"16\n"}],
    scaffold:`# A10: Tổng chữ số
# Dùng while: total += n%10; n//=10
`,
    snips:[{d:"Gợi ý vòng while", t:"total = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\n"}, {d:"Trường hợp n=0", t:"# Nếu n==0 thì in 0\n"}]
  },
{
    id:"A11",
    level:"easy",
    title:"A11 — Giai thừa",
    short:"Tính n!",
    skill:"for",
    input:"1 số nguyên n (0<=n<=12)",
    output:"n!",
    text:"Nhập n, in ra giai thừa n! (0! = 1).",
    sampleIn:"5\n",
    sampleOut:"120\n",
    tests:[{stdin:"5\n", expected:"120\n"}, {stdin:"0\n", expected:"1\n"}, {stdin:"12\n", expected:"479001600\n"}],
    scaffold:`# A11: Giai thừa
# Dùng for i=1..n nhân dồn
`,
    snips:[{d:"Khung nhân dồn", t:"fact = 1\nfor i in range(1, n+1):\n    fact *= i\n"}, {d:"In kết quả", t:"print(fact)\n"}]
  },
{
    id:"A12",
    level:"easy",
    title:"A12 — Bảng nhân n",
    short:"In bảng nhân 1..10",
    skill:"for, format",
    input:"1 số nguyên n",
    output:"10 dòng: n*i",
    text:"Nhập n. In 10 dòng, mỗi dòng là n*i với i từ 1 đến 10.",
    sampleIn:"3\n",
    sampleOut:"3\n6\n9\n12\n15\n18\n21\n24\n27\n30\n",
    tests:[{stdin:"3\n", expected:"3\n6\n9\n12\n15\n18\n21\n24\n27\n30\n"}, {stdin:"0\n", expected:"0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n"}],
    scaffold:`# A12: Bảng nhân
# for i in range(1,11): print(n*i)
`,
    snips:[{d:"Vòng for 1..10", t:"for i in range(1, 11):\n    ...\n"}, {d:"In n*i", t:"print(n * i)\n"}]
  },
{
    id:"A13",
    level:"easy",
    title:"A13 — Đếm số chẵn",
    short:"Đếm số chẵn từ 1..n",
    skill:"for, if",
    input:"1 số nguyên n (n>=1)",
    output:"Số lượng số chẵn",
    text:"Nhập n. Đếm xem từ 1 đến n có bao nhiêu số chẵn.",
    sampleIn:"10\n",
    sampleOut:"5\n",
    tests:[{stdin:"10\n", expected:"5\n"}, {stdin:"1\n", expected:"0\n"}, {stdin:"7\n", expected:"3\n"}],
    scaffold:`# A13: Đếm số chẵn
# Gợi ý: n//2
`,
    snips:[{d:"Cách nhanh", t:"# print(n//2)\n"}, {d:"Cách vòng lặp", t:"cnt = 0\nfor i in range(1, n+1):\n    if i%2==0:\n        cnt += 1\n"}]
  },
{
    id:"A14",
    level:"easy",
    title:"A14 — Trung bình cộng",
    short:"TB của dãy số",
    skill:"list, sum",
    input:"2 dòng: n; dòng 2 gồm n số nguyên",
    output:"Giá trị trung bình (dạng thập phân nếu cần)",
    text:"Nhập n và n số. In trung bình cộng (sum/n).",
    sampleIn:"4\n1 2 3 4\n",
    sampleOut:"2.5\n",
    tests:[{stdin:"4\n1 2 3 4\n", expected:"2.5\n"}, {stdin:"1\n7\n", expected:"7.0\n"}],
    scaffold:`# A14: Trung bình cộng
# Đọc n, danh sách a. In sum(a)/n
`,
    snips:[{d:"Đọc n và list", t:"n = int(input())\na = list(map(int, input().split()))\n"}, {d:"In trung bình", t:"print(sum(a)/n)\n"}]
  },
{
    id:"A15",
    level:"easy",
    title:"A15 — Tìm vị trí x",
    short:"Tìm x trong dãy",
    skill:"for, index",
    input:"2 dòng: n; dòng 2 gồm n số; dòng 3 là x",
    output:"Vị trí đầu tiên (0-based), nếu không có in -1",
    text:"Nhập dãy n số và x. In vị trí đầu tiên của x (đánh số từ 0). Nếu không có, in -1.",
    sampleIn:"5\n1 3 3 2 9\n3\n",
    sampleOut:"1\n",
    tests:[{stdin:"5\n1 3 3 2 9\n3\n", expected:"1\n"}, {stdin:"3\n5 6 7\n4\n", expected:"-1\n"}],
    scaffold:`# A15: Tìm vị trí x
# Duyệt từ trái sang phải, gặp x thì in i và dừng.
`,
    snips:[{d:"Duyệt và break", t:"pos = -1\nfor i, v in enumerate(a):\n    if v == x:\n        pos = i\n        break\n"}, {d:"In pos", t:"print(pos)\n"}]
  },
{
    id:"B1",
    level:"hard",
    title:"B1 — UCLN và BCNN",
    short:"Euclid",
    skill:"while, gcd",
    input:"1 dòng gồm 2 số nguyên a b (a,b>0)",
    output:"2 dòng: UCLN, BCNN",
    text:"Nhập a b. Dòng 1: UCLN(a,b). Dòng 2: BCNN(a,b).",
    sampleIn:"12 18\n",
    sampleOut:"6\n36\n",
    tests:[{stdin:"12 18\n", expected:"6\n36\n"}, {stdin:"7 5\n", expected:"1\n35\n"}],
    scaffold:`# B1: UCLN & BCNN
# Gợi ý: Euclid; bcnn = a*b//ucln
`,
    snips:[{d:"Khung Euclid", t:"while b != 0:\n    a, b = b, a % b\n"}, {d:"BCNN", t:"# lcm = a0*b0//g\n"}]
  },
{
    id:"B2",
    level:"hard",
    title:"B2 — Fibonacci thứ n",
    short:"DP cơ bản",
    skill:"for, biến tạm",
    input:"1 số nguyên n (0<=n<=40)",
    output:"F(n) với F(0)=0, F(1)=1",
    text:"Nhập n, in số Fibonacci thứ n.",
    sampleIn:"10\n",
    sampleOut:"55\n",
    tests:[{stdin:"0\n", expected:"0\n"}, {stdin:"1\n", expected:"1\n"}, {stdin:"10\n", expected:"55\n"}],
    scaffold:`# B2: Fibonacci
# Dùng lặp: a,b = 0,1; lặp n lần.
`,
    snips:[{d:"Cập nhật a,b", t:"a, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\n"}, {d:"In a", t:"print(a)\n"}]
  },
{
    id:"B3",
    level:"hard",
    title:"B3 — Đếm số nguyên tố ≤ n",
    short:"Sàng đơn giản",
    skill:"for, prime",
    input:"1 số nguyên n (n<=10^5)",
    output:"Số lượng số nguyên tố <= n",
    text:"Nhập n. Đếm số nguyên tố không vượt quá n.",
    sampleIn:"10\n",
    sampleOut:"4\n",
    tests:[{stdin:"10\n", expected:"4\n"}, {stdin:"1\n", expected:"0\n"}, {stdin:"100\n", expected:"25\n"}],
    scaffold:`# B3: Đếm prime <= n
# Gợi ý: sàng Eratosthenes.
`,
    snips:[{d:"Tạo mảng is_prime", t:"is_prime = [True]*(n+1)\n"}, {d:"Vòng sàng", t:"for i in range(2, int(n**0.5)+1):\n    if is_prime[i]:\n        for j in range(i*i, n+1, i):\n            is_prime[j] = False\n"}]
  },
{
    id:"B4",
    level:"hard",
    title:"B4 — Chuỗi đối xứng",
    short:"Palindrome",
    skill:"string, reverse",
    input:"1 dòng là chuỗi s (không chứa khoảng trắng)",
    output:"YES/NO",
    text:"In YES nếu s là chuỗi đối xứng, ngược lại NO.",
    sampleIn:"abba\n",
    sampleOut:"YES\n",
    tests:[{stdin:"abba\n", expected:"YES\n"}, {stdin:"abc\n", expected:"NO\n"}],
    scaffold:`# B4: Palindrome
# So sánh s và s[::-1]
`,
    snips:[{d:"Đảo chuỗi", t:"# s[::-1]\n"}, {d:"So sánh", t:"print(\"YES\" if s == s[::-1] else \"NO\")\n"}]
  },
{
    id:"B5",
    level:"hard",
    title:"B5 — Đếm ký tự",
    short:"Tần suất chữ cái",
    skill:"dict, loop",
    input:"1 dòng chuỗi s",
    output:"In: mỗi ký tự và số lần xuất hiện theo thứ tự tăng dần ký tự",
    text:"Nhập s. In các cặp \"ký_tự số_lần\" mỗi cặp trên 1 dòng, sắp xếp theo ký tự.",
    sampleIn:"banana\n",
    sampleOut:"a 3\nb 1\nn 2\n",
    tests:[{stdin:"banana\n", expected:"a 3\nb 1\nn 2\n"}, {stdin:"a\n", expected:"a 1\n"}],
    scaffold:`# B5: Đếm ký tự
# Dùng dict đếm rồi in theo sorted(keys)
`,
    snips:[{d:"Đếm", t:"cnt = {}\nfor ch in s:\n    cnt[ch] = cnt.get(ch, 0) + 1\n"}, {d:"In theo sorted", t:"for k in sorted(cnt):\n    print(k, cnt[k])\n"}]
  },
{
    id:"B6",
    level:"hard",
    title:"B6 — Số lớn thứ 2",
    short:"Second max",
    skill:"list, sort/scan",
    input:"2 dòng: n; dòng 2 gồm n số (n>=2)",
    output:"Số lớn thứ 2 (phân biệt)",
    text:"Nhập n và dãy số. In số lớn thứ 2 (giá trị khác max). Nếu không tồn tại, in -1.",
    sampleIn:"5\n5 1 5 3 2\n",
    sampleOut:"3\n",
    tests:[{stdin:"5\n5 1 5 3 2\n", expected:"3\n"}, {stdin:"3\n7 7 7\n", expected:"-1\n"}],
    scaffold:`# B6: Second max phân biệt
# Gợi ý: dùng set rồi sort, hoặc scan giữ max1, max2.
`,
    snips:[{d:"Cách set+sort", t:"b = sorted(set(a), reverse=True)\n"}, {d:"Kết luận", t:"# nếu len(b)<2 -> -1, else b[1]\n"}]
  },
{
    id:"B7",
    level:"hard",
    title:"B7 — Hai số có tổng bằng K",
    short:"Two-sum",
    skill:"set, loop",
    input:"2 dòng: n k; dòng 2 gồm n số",
    output:"YES/NO",
    text:"Kiểm tra có tồn tại hai phần tử khác vị trí có tổng bằng k hay không.",
    sampleIn:"5 9\n2 7 11 1 5\n",
    sampleOut:"YES\n",
    tests:[{stdin:"5 9\n2 7 11 1 5\n", expected:"YES\n"}, {stdin:"4 100\n1 2 3 4\n", expected:"NO\n"}],
    scaffold:`# B7: Two-sum
# Duyệt, lưu phần đã gặp vào set. Nếu k-x đã có -> YES.
`,
    snips:[{d:"Khung set", t:"seen = set()\nfor x in a:\n    if (k - x) in seen:\n        ...\n    seen.add(x)\n"}, {d:"Kết thúc", t:"# Nếu không tìm thấy: print(\"NO\")\n"}]
  },
{
    id:"B8",
    level:"hard",
    title:"B8 — Độ dài đoạn tăng liên tiếp dài nhất",
    short:"Longest increasing run",
    skill:"for, tracking",
    input:"2 dòng: n; dòng 2 gồm n số",
    output:"Độ dài lớn nhất",
    text:"Đếm độ dài lớn nhất của đoạn tăng liên tiếp (a[i] > a[i-1]).",
    sampleIn:"8\n1 2 2 3 4 1 2 3\n",
    sampleOut:"3\n",
    tests:[{stdin:"8\n1 2 2 3 4 1 2 3\n", expected:"3\n"}, {stdin:"5\n5 4 3 2 1\n", expected:"1\n"}],
    scaffold:`# B8: Đoạn tăng liên tiếp dài nhất
# Duyệt, giữ cur và best.
`,
    snips:[{d:"Cập nhật cur", t:"cur = 1\nfor i in range(1, n):\n    if a[i] > a[i-1]:\n        cur += 1\n    else:\n        cur = 1\n"}, {d:"best", t:"best = max(best, cur)\n"}]
  },
{
    id:"B9",
    level:"hard",
    title:"B9 — Chuẩn hóa khoảng trắng",
    short:"Xử lý chuỗi",
    skill:"split/join",
    input:"1 dòng chuỗi (có thể nhiều khoảng trắng)",
    output:"Chuỗi đã chuẩn hóa",
    text:"Xóa khoảng trắng thừa: giữa các từ chỉ còn 1 dấu cách, không có cách đầu/cuối.",
    sampleIn:"  Xin   chao   Python  \n",
    sampleOut:"Xin chao Python\n",
    tests:[{stdin:"  Xin   chao   Python  \n", expected:"Xin chao Python\n"}, {stdin:"a\n", expected:"a\n"}],
    scaffold:`# B9: Chuẩn hóa khoảng trắng
# Gợi ý: words = s.split(); out = ' '.join(words)
`,
    snips:[{d:"split() tự bỏ khoảng trắng thừa", t:"words = s.split()\n"}, {d:"join", t:"print(' '.join(words))\n"}]
  },
{
    id:"B10",
    level:"hard",
    title:"B10 — Đếm phần tử xuất hiện nhiều nhất",
    short:"Mode",
    skill:"dict, max",
    input:"2 dòng: n; dòng 2 gồm n số",
    output:"Giá trị có tần suất lớn nhất (nếu hòa chọn nhỏ nhất)",
    text:"Nhập dãy. Tìm giá trị xuất hiện nhiều nhất; nếu nhiều giá trị cùng tần suất, chọn giá trị nhỏ nhất.",
    sampleIn:"7\n1 2 2 3 3 3 2\n",
    sampleOut:"2\n",
    tests:[{stdin:"7\n1 2 2 3 3 3 2\n", expected:"2\n"}, {stdin:"4\n5 6 7 8\n", expected:"5\n"}],
    scaffold:`# B10: Mode
# Đếm tần suất, chọn theo (freq cao nhất, giá trị nhỏ nhất).
`,
    snips:[{d:"Đếm freq", t:"freq = {}\nfor x in a:\n    freq[x] = freq.get(x, 0) + 1\n"}, {d:"Chọn theo tiêu chí", t:"best = None\nbestf = -1\nfor x in freq:\n    f = freq[x]\n    if f > bestf or (f == bestf and x < best):\n        best, bestf = x, f\n"}]
  },
{
    id:"B11",
    level:"hard",
    title:"B11 — Tổng đoạn con K",
    short:"Two pointers (số dương)",
    skill:"two pointers",
    input:"2 dòng: n k; dòng 2 gồm n số dương",
    output:"Số lượng đoạn con có tổng đúng k",
    text:"Đếm số đoạn con liên tiếp có tổng bằng k (giả sử các số đều dương).",
    sampleIn:"5 5\n1 2 1 1 3\n",
    sampleOut:"2\n",
    tests:[{stdin:"5 5\n1 2 1 1 3\n", expected:"2\n"}, {stdin:"3 3\n1 1 1\n", expected:"1\n"}],
    scaffold:`# B11: Đếm đoạn con tổng K (số dương)
# Dùng 2 con trỏ l,r và sum hiện tại.
`,
    snips:[{d:"Khung 2 con trỏ", t:"l = 0\ns = 0\ncnt = 0\nfor r in range(n):\n    s += a[r]\n    while s > k and l <= r:\n        s -= a[l]\n        l += 1\n    if s == k:\n        cnt += 1\n"}, {d:"In cnt", t:"print(cnt)\n"}]
  },
{
    id:"B12",
    level:"hard",
    title:"B12 — Ma trận: tổng 2 đường chéo",
    short:"Matrix",
    skill:"nested loops",
    input:"n (1<=n<=50) rồi n dòng mỗi dòng n số",
    output:"Tổng đường chéo chính + phụ (không double-count tâm)",
    text:"Tính tổng các phần tử thuộc đường chéo chính và chéo phụ; nếu n lẻ, ô trung tâm chỉ tính 1 lần.",
    sampleIn:"3\n1 2 3\n4 5 6\n7 8 9\n",
    sampleOut:"25\n",
    tests:[{stdin:"3\n1 2 3\n4 5 6\n7 8 9\n", expected:"25\n"}, {stdin:"2\n1 2\n3 4\n", expected:"10\n"}],
    scaffold:`# B12: Tổng 2 đường chéo
# Duyệt i=0..n-1: sum += a[i][i] + a[i][n-1-i]; nếu i==n-1-i trừ bớt 1 lần.
`,
    snips:[{d:"Đọc ma trận", t:"mat = [list(map(int, input().split())) for _ in range(n)]\n"}, {d:"Cộng 2 chéo", t:"total = 0\nfor i in range(n):\n    total += mat[i][i] + mat[i][n-1-i]\n    if i == n-1-i:\n        total -= mat[i][i]\n"}]
  },
{
    id:"C1",
    level:"adv",
    title:"C1 — Mã Caesar",
    short:"Mã hóa chữ cái",
    skill:"string, ord/chr",
    input:"2 dòng: s (chỉ chữ cái thường a-z); k (0..25)",
    output:"Chuỗi mã hóa",
    text:"Dịch mỗi ký tự trong s sang phải k bước (vòng từ z về a).",
    sampleIn:"abcxyz\n2\n",
    sampleOut:"cdezab\n",
    tests:[{stdin:"abcxyz\n2\n", expected:"cdezab\n"}, {stdin:"z\n1\n", expected:"a\n"}],
    scaffold:`# C1: Caesar cipher
# Gợi ý: (ord(ch)-97+k)%26 + 97
`,
    snips:[{d:"Công thức dịch", t:"x = (ord(ch) - 97 + k) % 26\nch2 = chr(x + 97)\n"}, {d:"Nối kết quả", t:"out.append(ch2)\n"}]
  },
{
    id:"C2",
    level:"adv",
    title:"C2 — Nén chuỗi RLE",
    short:"Run-length encoding",
    skill:"loop, count",
    input:"1 dòng chuỗi s (chỉ chữ cái, không khoảng trắng)",
    output:"Chuỗi nén dạng ký_tự + số_lượng",
    text:"Ví dụ aaabbc -> a3b2c1. In liên tiếp, không có dấu cách.",
    sampleIn:"aaabbc\n",
    sampleOut:"a3b2c1\n",
    tests:[{stdin:"aaabbc\n", expected:"a3b2c1\n"}, {stdin:"a\n", expected:"a1\n"}],
    scaffold:`# C2: RLE
# Duyệt, đếm run liên tiếp.
`,
    snips:[{d:"Giữ current và count", t:"cur = s[0]\ncnt = 1\nfor ch in s[1:]:\n    if ch == cur:\n        cnt += 1\n    else:\n        ...\n        cur = ch\n        cnt = 1\n"}, {d:"Đẩy kết quả", t:"out.append(cur + str(cnt))\n"}]
  },
{
    id:"C3",
    level:"adv",
    title:"C3 — Kiểm tra ngoặc đúng",
    short:"Parentheses",
    skill:"stack",
    input:"1 dòng chuỗi chỉ gồm ()[]{}",
    output:"YES/NO",
    text:"In YES nếu chuỗi ngoặc hợp lệ, NO nếu không.",
    sampleIn:"([]{})\n",
    sampleOut:"YES\n",
    tests:[{stdin:"([]{})\n", expected:"YES\n"}, {stdin:"([)]\n", expected:"NO\n"}, {stdin:"((\n", expected:"NO\n"}],
    scaffold:`# C3: Ngoặc đúng
# Dùng stack, map dấu đóng->mở.
`,
    snips:[{d:"Map và stack", t:"pair = {')':'(', ']':'[', '}':'{'}\nstack = []\n"}, {d:"Xử lý ký tự", t:"for ch in s:\n    if ch in '([{':\n        stack.append(ch)\n    else:\n        if not stack or stack[-1] != pair[ch]:\n            ...\n        stack.pop()\n"}]
  },
{
    id:"C4",
    level:"adv",
    title:"C4 — Xoay mảng k bước",
    short:"Rotate array",
    skill:"mod, slicing",
    input:"2 dòng: n k; dòng 2 gồm n số",
    output:"Mảng sau khi xoay phải k bước",
    text:"Xoay mảng sang phải k bước (k có thể lớn hơn n). In n số cách nhau 1 dấu cách.",
    sampleIn:"5 2\n1 2 3 4 5\n",
    sampleOut:"4 5 1 2 3\n",
    tests:[{stdin:"5 2\n1 2 3 4 5\n", expected:"4 5 1 2 3\n"}, {stdin:"3 10\n7 8 9\n", expected:"8 9 7\n"}],
    scaffold:`# C4: Xoay mảng
# Gợi ý: k %= n; out = a[-k:] + a[:-k]
`,
    snips:[{d:"Slicing", t:"k %= n\nb = a[-k:] + a[:-k]\n"}, {d:"In", t:"print(' '.join(map(str, b)))\n"}]
  },
{
    id:"C5",
    level:"adv",
    title:"C5 — Đường đi tối thiểu trên lưới (chỉ phải & xuống)",
    short:"DP grid",
    skill:"dp 2D",
    input:"n m rồi n dòng m số (0/1), 0 là ô trống, 1 là chặn",
    output:"Số đường đi từ (0,0) đến (n-1,m-1)",
    text:"Chỉ được đi sang phải hoặc xuống. Ô chặn không được đi qua. In số đường đi (số nguyên).",
    sampleIn:"2 3\n0 0 0\n0 1 0\n",
    sampleOut:"1\n",
    tests:[{stdin:"2 3\n0 0 0\n0 1 0\n", expected:"1\n"}, {stdin:"2 2\n0 0\n0 0\n", expected:"2\n"}],
    scaffold:`# C5: Đếm đường đi (DP)
# dp[i][j] = 0 nếu blocked; else dp[i-1][j] + dp[i][j-1]
`,
    snips:[{d:"Khởi tạo dp", t:"dp = [[0]*m for _ in range(n)]\n"}, {d:"Cập nhật", t:"for i in range(n):\n  for j in range(m):\n    if grid[i][j]==1: continue\n    if i==0 and j==0: dp[i][j]=1\n    else:\n      dp[i][j] = (dp[i-1][j] if i>0 else 0) + (dp[i][j-1] if j>0 else 0)\n"}]
  },
{
    id:"C6",
    level:"adv",
    title:"C6 — Truy vấn tổng đoạn (Prefix sum)",
    short:"Nhiều truy vấn nhanh",
    skill:"prefix sum",
    input:"n q; dòng 2 n số; q dòng mỗi dòng l r (0-based, l<=r)",
    output:"Mỗi truy vấn 1 dòng: tổng a[l..r]",
    text:"Trả lời q truy vấn tổng đoạn con liên tiếp bằng prefix sum.",
    sampleIn:"5 3\n1 2 3 4 5\n0 2\n1 3\n2 4\n",
    sampleOut:"6\n9\n12\n",
    tests:[{stdin:"5 3\n1 2 3 4 5\n0 2\n1 3\n2 4\n", expected:"6\n9\n12\n"}, {stdin:"3 1\n10 20 30\n0 0\n", expected:"10\n"}],
    scaffold:`# C6: Prefix sum
# pre[i+1]=pre[i]+a[i]; sum(l,r)=pre[r+1]-pre[l]
`,
    snips:[{d:"Tạo prefix", t:"pre = [0]\nfor x in a:\n    pre.append(pre[-1] + x)\n"}, {d:"Trả lời truy vấn", t:"print(pre[r+1] - pre[l])\n"}]
  }
];

/* =========================================================
   1) STATE + STORAGE
   ========================================================= */
let current = LESSONS[0];
let editor;
let pyodide = null;
let pyReady = false;
let autoSuggest = true;

let suggestTimer = null;
let lastRunError = "";
let lastTestsResult = "";
let lastRunOrTestTs = 0;

// Focus mode
let focus = false;

// Think-Guard + Copilot-like
let thinkMode = true;
let guardStage = 1;
let acceptStreak = 0;
let lastManualTypeTs = Date.now();
let thinkScore = 0;

// Progress unlock per student (tách theo mã HS)
const user = window.__USER;
const PROG_KEY = `py10:progress:${user.id}`;
let progress = loadJSON(PROG_KEY, { unlocked: {A1:true, B1:true, C1:true}, passed: {}, passCount:0 });

// Logging per student
const LOG_KEY = `py10:log:${user.id}`;
let logData = loadJSON(LOG_KEY, { events: [] });

// Assignments (teacher -> student)
const ASSIGN_KEY = "py10:assignments";
function getAssignments(){
  try{ return JSON.parse(localStorage.getItem(ASSIGN_KEY) || "[]") || []; }catch{ return []; }
}
function isDoneForAssignment(as){
  // done if lesson already PASS
  return !!progress.passed[as.lessonId];
}
function formatDate(iso){
  if(!iso) return "";
  try{
    const d = new Date(iso);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth()+1).padStart(2,"0");
    const dd = String(d.getDate()).padStart(2,"0");
    return `${dd}/${mm}/${yyyy}`;
  }catch{ return String(iso); }
}
function renderStudentTodo(){
  const box = document.getElementById("todoBox");
  const list = document.getElementById("todoList");
  if(!box || !list) return;

  // Lấy các bài giáo viên giao cho học sinh này (hoặc giao toàn lớp)
  const all = getAssignments().filter(a => a && a.active !== false);
  const mine = all.filter(a => assignmentMatchesStudent(a, user));
  const pending = mine
    .filter(a => !isDoneForAssignment(a))
    .sort((a,b)=> String(a.due||"9999").localeCompare(String(b.due||"9999")));

  // Helper: chọn "bài mặc định" để học sinh luôn có việc làm
  const pickDefaultLessonId = ()=>{
    // ưu tiên bài chưa PASS gần nhất trong lộ trình
    for(const l of LESSONS){
      if(isUnlocked(l.id) && !progress.passed[l.id]) return l.id;
    }
    // nếu đã PASS hết: chọn bài cuối cùng đã mở
    for(let i = LESSONS.length - 1; i >= 0; i--){
      if(isUnlocked(LESSONS[i].id)) return LESSONS[i].id;
    }
    return (LESSONS[0] && LESSONS[0].id) || "A1";
  };

  const cardHtml = (lessonId, title, dueIso, note, prefix)=>{
    const due = dueIso ? (" • Hạn: <b>"+formatDate(dueIso)+"</b>") : "";
    const n = note ? ("<br><span class='muted' style='color:#0b3b7a'>Ghi chú: "+escapeHtml(note)+"</span>") : "";
    return `<div style="padding:10px 12px; border:1px solid var(--border); border-radius:14px; background: rgba(255,255,255,.78); margin-top:8px;">
      <b>${escapeHtml(prefix || "")}${escapeHtml(title)}</b> <span class="chip" style="margin-left:8px;">${escapeHtml(lessonId)}</span>${due}
      ${n}
      <div style="margin-top:8px;">
        <button class="btn primary" style="padding:8px 10px; border-radius:999px; font-size:12px;"
          onclick="window.__openLesson && window.__openLesson('${lessonId}')">Làm ngay</button>
      </div>
    </div>`;
  };

  // Nếu có bài giáo viên giao -> hiện như trước
  if(pending.length){
    box.style.display = "block";
    const lines = pending.slice(0,4).map(a=>{
      const title = a.title || ("Bài " + a.lessonId);
      return cardHtml(a.lessonId, title, a.due, a.note, "");
    }).join("");
    list.innerHTML = "Bạn đang có <b>"+pending.length+"</b> bài cần hoàn thành:" + lines;
    return;
  }

  // Không có bài giao: luôn hiển thị "bài mặc định" để học sinh học mượt (không bị trống)
  const defId = pickDefaultLessonId();
  const l = LESSONS.find(x=>x.id===defId) || current || LESSONS[0];
  box.style.display = "block";

  const hadAssigned = mine.length > 0;
  const head = hadAssigned
    ? "✅ Bạn đã hoàn thành hết bài giáo viên giao. Bài luyện tập mặc định:"
    : "Chưa có bài giáo viên giao. Bài luyện tập mặc định:";
  const title = l ? l.title : ("Bài " + defId);
  list.innerHTML = head + cardHtml(defId, title, "", "Hoàn thành bài này để mở khóa bài tiếp theo.", "");
}

// Inline ghost UI
let ghost = { el:null, active:false, text:"", lastShown:0 };

const el = (id)=>document.getElementById(id);
function setPyStatus(kind, text){
  const dot = el("pyDot");
  dot.classList.remove("ok","warn");
  dot.classList.add(kind);
  el("pyStatus").textContent = text;
}
function toast(msg){
  const t = el("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toast._tm);
  toast._tm = setTimeout(()=> t.style.display="none", 2400);
}
function escapeHtml(s){
  return String(s)
    .replaceAll("&","&amp;").replaceAll("<","&lt;")
    .replaceAll(">","&gt;").replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}
function saveJSON(key, obj){ localStorage.setItem(key, JSON.stringify(obj)); }
function loadJSON(key, fallback){
  try{ return JSON.parse(localStorage.getItem(key) || "") || fallback; }
  catch{ return fallback; }
}
function nowISO(){ return new Date().toISOString(); }

/* =========================================================
   2) UI — LEFT DROPDOWN + SEARCH + LOCK
   ========================================================= */
function setPickedLessonUI(){
  el("pickId").textContent = current.id;
  el("pickTitle").textContent = current.title;
  el("pickSub").textContent = current.short + " • " + current.skill;
}
function toggleLessonDrop(force){
  const drop = el("lessonDrop");
  const chev = el("chev");
  const open = typeof force === "boolean" ? force : !drop.classList.contains("open");
  drop.classList.toggle("open", open);
  chev.classList.toggle("open", open);
}
function isUnlocked(id){ return !!progress.unlocked[id]; }
function markPassed(id){
  progress.passed[id] = true;
  progress.passCount = Object.keys(progress.passed).length;
  const idx = LESSONS.findIndex(x=>x.id===id);
  if(idx >= 0){
    const cur = LESSONS[idx];
    const curLevel = (cur && cur.level) ? cur.level : "easy";
    // Mở bài tiếp theo trong CÙNG mức độ (Dễ/Khó/Nâng cao)
    for(let j = idx + 1; j < LESSONS.length; j++){
      const nx = LESSONS[j];
      const nxLevel = (nx && nx.level) ? nx.level : "easy";
      if(nxLevel === curLevel){
        progress.unlocked[nx.id] = true;
        break;
      }
    }
  }
  saveJSON(PROG_KEY, progress);
  updateScoreUI();
  renderLessonList();
  renderStudentTodo();
}
function renderLessonList(){
  const list = el("lessonList");
  const q = (el("lessonSearch").value || "").trim().toLowerCase();
  const lv = (el("levelFilter") ? el("levelFilter").value : "all");
  list.innerHTML = "";
  for(const l of LESSONS){
    const searchable = (l.id+" "+l.title+" "+l.short+" "+l.skill+" "+l.text).toLowerCase();
    if(q && !searchable.includes(q)) continue;
    const lvl = (l.level || "easy");
    if(lv !== "all" && lvl !== lv) continue;

    const div = document.createElement("div");
    const locked = !isUnlocked(l.id);
    div.className = "item" + (l.id===current.id ? " active" : "") + (locked ? " locked" : "");
    const badge = progress.passed[l.id] ? `<span class="badge pass">PASS</span>`
                  : locked ? `<span class="badge lock">KHÓA</span>` : "";

    const lvlTxt = (lvl==="hard") ? "Khó" : (lvl==="adv") ? "Nâng cao" : "Dễ";
    div.innerHTML = `
      ${badge}
      <div class="k">${l.id}</div>
      <div class="t">${escapeHtml(l.title)}</div>
      <div class="s">${escapeHtml(l.short)} • <b>${escapeHtml(l.skill)}</b></div>
      <div class="tagrow"><span class="tag ${lvl}">${lvlTxt}</span></div>
    `;
    div.onclick = ()=>{
      if(locked){ toast("🔒 Bài này đang khóa. Hãy PASS bài trước để mở."); return; }
      current = l;
      document.querySelectorAll(".item").forEach(x=>x.classList.remove("active"));
      div.classList.add("active");
      setPickedLessonUI();
      renderTask();
      loadProgressFor(l);
      toggleLessonDrop(false);
      logEvent("lesson_select", {id:l.id});
    };
    list.appendChild(div);
  }
}

/* =========================================================
   3) UI — RIGHT TASK + TABS + FOCUS
   ========================================================= */
function renderTask(){
  el("taskTitle").textContent = current.title;
  el("taskDesc").textContent = current.short + " • " + current.skill;
  el("taskText").textContent = current.text;
  el("chipIn").textContent = "Input: " + current.input;
  el("chipOut").textContent = "Output: " + current.output;
  el("chipSkill").textContent = "Kỹ năng: " + current.skill;
  el("testsInfo").textContent = `Bộ test: ${current.tests.length} case • Ví dụ output: ${JSON.stringify(current.sampleOut)}`;
}
function initTabs(){
  document.querySelectorAll(".tab").forEach(t=>{
    t.onclick = ()=>{
      document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
      t.classList.add("active");
      const key = t.dataset.tab;
      document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));
      el("panel-" + key).classList.add("active");
    };
  });
}
function toggleFocus(){
  focus = !focus;
  const grid = el("grid");
  const left = el("leftCard");
  grid.classList.toggle("focus", focus);
  left.classList.toggle("hidden", focus);
  el("btnFocus").textContent = focus ? "Thoát Focus" : "Focus";
  toast(focus ? "🎯 Focus Mode: tập trung editor" : "🧩 Đã hiện sidebar");
}

/* =========================================================
   4) SAVE/LOAD + SCORE + LOG
   ========================================================= */
function saveProgress(){
  localStorage.setItem(`py10:${user.id}:${current.id}`, editor.getValue());
  localStorage.setItem(`py10:last:${user.id}`, current.id);
  toast("✅ Đã lưu " + current.id);
  logEvent("save", {id: current.id});
}
function loadProgressFor(lesson){
  const key = `py10:${user.id}:${lesson.id}`;
  const v = localStorage.getItem(key);
  const draft = localStorage.getItem(`py10:draft:${user.id}:${lesson.id}`);
  editor.setValue((v && v.trim()) ? v : (draft && draft.trim() ? draft : blankStarter(lesson)));
  el("stdin").value = lesson.sampleIn || "";
  el("console").textContent = "";
  lastRunError = "";
  lastTestsResult = "";
  clearErrorHighlight();
  updateCoach();
  updateGuard();
  updateLogView();
  renderStudentTodo();
}

function blankStarter(lesson){
  // Editor trống theo tinh thần "tự làm": chỉ gợi ý tối thiểu, không đưa lời giải.
  const title = (lesson && lesson.title) ? lesson.title : "Bài tập";
  const id = (lesson && lesson.id) ? lesson.id : "";
  return `# ${id} ${title}\n# Gõ lời giải của em ở đây.\n`;
}


/* =========================================================
   6.5) TỰ RA ĐỀ (bài của học sinh) — lưu cục bộ theo tài khoản
   - Không sinh lời giải hoàn chỉnh
   - Gợi ý theo 4 tầng để giữ thói quen tư duy
   ========================================================= */
const CP_LIST_KEY  = `py10:customLessons:${user.id}`;
const CP_DRAFT_KEY = `py10:customDraft:${user.id}`;

function getCustomLessons(){
  const list = loadJSON(CP_LIST_KEY, []);
  return Array.isArray(list) ? list : [];
}
function saveCustomLessons(list){ saveJSON(CP_LIST_KEY, list); }

function loadCustomLessons(){
  const list = getCustomLessons();
  if(!list.length) return;
  const existing = new Set(LESSONS.map(x=>x.id));
  for(const l of list){
    if(!l || !l.id || existing.has(l.id)) continue;
    progress.unlocked[l.id] = true;
    LESSONS.unshift(l);
    existing.add(l.id);
  }
}

function upsertCustomLesson(lesson){
  const list = getCustomLessons();
  const idx = list.findIndex(x => x && x.id === lesson.id);
  if(idx >= 0) list[idx] = lesson;
  else list.unshift(lesson);
  saveCustomLessons(list);
}

function readCpForm(){
  return {
    level: (el("cpLevel") && el("cpLevel").value) || "easy",
    title: (el("cpTitle") && el("cpTitle").value || "").trim(),
    text: (el("cpText") && el("cpText").value || "").trim(),
    input: (el("cpInput") && el("cpInput").value || "").trim(),
    output: (el("cpOutput") && el("cpOutput").value || "").trim(),
    sampleIn: (el("cpSampleIn") && el("cpSampleIn").value || ""),
    sampleOut: (el("cpSampleOut") && el("cpSampleOut").value || "")
  };
}
function writeCpForm(d){
  if(!d) return;
  if(el("cpLevel")) el("cpLevel").value = d.level || "easy";
  if(el("cpTitle")) el("cpTitle").value = d.title || "";
  if(el("cpText")) el("cpText").value = d.text || "";
  if(el("cpInput")) el("cpInput").value = d.input || "";
  if(el("cpOutput")) el("cpOutput").value = d.output || "";
  if(el("cpSampleIn")) el("cpSampleIn").value = d.sampleIn || "";
  if(el("cpSampleOut")) el("cpSampleOut").value = d.sampleOut || "";
}
function saveCpDraft(){ saveJSON(CP_DRAFT_KEY, readCpForm()); }
function restoreCpDraft(){
  const d = loadJSON(CP_DRAFT_KEY, null);
  if(d) writeCpForm(d);
}
function clearCpDraft(){
  localStorage.removeItem(CP_DRAFT_KEY);
  writeCpForm({ level:"easy", title:"", text:"", input:"", output:"", sampleIn:"", sampleOut:"" });
  if(el("cpAnalysisOut")) el("cpAnalysisOut").textContent = "—";
  renderMyCustomList();
}

function norm(s){ return String(s||"").toLowerCase(); }
function summarizeOneLine(text){
  const t = String(text||"").replace(/\s+/g,' ').trim();
  if(!t) return "—";
  return t.length > 120 ? t.slice(0,118) + "…" : t;
}

function detectTopics(all){
  const t = norm(all);
  const topics = [];
  const add = (name, re)=>{ if(re.test(t) && !topics.includes(name)) topics.push(name); };

  add("toán số", /(ước|bội|nguyên tố|gcd|lcm|chia hết|tổng chữ số|chữ số|cơ số)/);
  add("rẽ nhánh", /(nếu|if|elif|điều kiện|so sánh|>=|<=|>|<)/);
  add("vòng lặp", /(for|while|lặp|từ\s*\d+\s*đến|1\.\.n|1\.\. n|1..n|đếm|duyệt|lần)/);
  add("chuỗi", /(chuỗi|string|ký tự|palindrome|đảo|tách|split|strip)/);
  add("danh sách", /(mảng|danh sách|list|phần tử|dãy số)/);
  add("sắp xếp", /(sắp xếp|sort|tăng dần|giảm dần)/);
  add("nhập/xuất", /(input|stdin|output|in ra|nhập)/);

  if(!topics.length) topics.push("nhập/xuất");
  return topics.slice(0,5);
}

function inferInputFrames(sampleIn){
  const raw = String(sampleIn||"");
  const lines = raw.split(/\r?\n/).filter(x=>x.trim().length);
  if(!lines.length){
    return [{d:"Đọc input", t:"# (Đề không yêu cầu nhập)\n"}];
  }
  if(lines.length === 1){
    const tok = lines[0].trim().split(/\s+/);
    if(tok.length === 1){
      if(/^[-+]?\d+$/.test(tok[0])) return [{d:"Đọc 1 số", t:"n = int(input())\n"}];
      if(/^[-+]?\d+\.\d+$/.test(tok[0])) return [{d:"Đọc 1 số thực", t:"x = float(input())\n"}];
      return [{d:"Đọc 1 chuỗi", t:"s = input().strip()\n"}];
    }
    if(tok.length === 2) return [{d:"Đọc 2 số", t:"a, b = map(int, input().split())\n"}];
    if(tok.length === 3) return [{d:"Đọc 3 số", t:"a, b, c = map(int, input().split())\n"}];
    return [{d:"Đọc nhiều số trên 1 dòng", t:"arr = list(map(int, input().split()))\n"}];
  }
  const first = lines[0].trim().split(/\s+/);
  if(first.length === 1 && /^\d+$/.test(first[0]) && lines.length >= 2){
    return [
      {d:"Đọc n rồi đọc tiếp", t:"n = int(input())\n# TODO: đọc tiếp theo đúng đề\n"},
      {d:"Gợi ý danh sách", t:"arr = [int(input()) for _ in range(n)]\n"}
    ];
  }
  return [{d:"Gợi ý đọc input", t:"# TODO: đọc theo từng dòng và split() đúng định dạng\n"}];
}

function analyzeProblem(payload){
  const all = [payload.title, payload.text, payload.input, payload.output].join("\n");
  const topics = detectTopics(all);
  const skills = topics.join(", ");

  const tier1 = [
    "Tóm tắt yêu cầu (1 câu): " + summarizeOneLine(payload.text),
    "Xác định đúng Input/Output theo đề (đúng số dòng, khoảng trắng, xuống dòng).",
    "Chia bài thành 3 phần: Đầu vào → Xử lý → Đầu ra (viết ý tưởng trước rồi mới code)."
  ];

  const tier2 = [
    "Đầu vào: " + (payload.input ? summarizeOneLine(payload.input) : "(chưa mô tả)"),
    "Đầu ra: " + (payload.output ? summarizeOneLine(payload.output) : "(chưa mô tả)"),
    "Rà các trường hợp biên (n=0/1, số âm, chuỗi rỗng, dữ liệu nhiều dòng…) nếu đề có."
  ];

  const tier3 = ["Lập kế hoạch thuật toán (mỗi bước 1 dòng):"];
  if(topics.includes("toán số")) tier3.push("- Tách dữ liệu (chữ số/ước/bội…), kiểm tra điều kiện, cộng/đếm/so sánh theo đề.");
  if(topics.includes("vòng lặp")) tier3.push("- Dùng vòng lặp để duyệt; cập nhật biến tổng/đếm/max/min.");
  if(topics.includes("rẽ nhánh")) tier3.push("- Dùng if/elif; kiểm tra thứ tự điều kiện để tránh chồng chéo.");
  if(topics.includes("chuỗi")) tier3.push("- Chuẩn hoá chuỗi (strip/lower); duyệt ký tự hoặc tách bằng split().");
  if(topics.includes("danh sách")) tier3.push("- Đọc list; duyệt list; xử lý từng phần tử theo đề.");
  if(topics.includes("sắp xếp")) tier3.push("- Sắp xếp rồi xử lý/so sánh; chú ý thứ tự tăng/giảm.");
  tier3.push("- In kết quả đúng định dạng (đây là lỗi hay gặp nhất).");

  const frames = inferInputFrames(payload.sampleIn || "");
  frames.push({d:"Khung xử lý", t:"# TODO: viết thuật toán theo ý tưởng (không cần dài)\n"});
  frames.push({d:"Khung in kết quả", t:"# TODO: print(...) đúng định dạng đề\n"});

  const cloze = [];
  if(topics.includes("vòng lặp")) cloze.push({d:"Khung vòng lặp", t:"for i in range(___, ___):\n    # TODO\n"});
  if(topics.includes("rẽ nhánh")) cloze.push({d:"Khung if/elif", t:"if ___:\n    ...\nelif ___:\n    ...\nelse:\n    ...\n"});
  if(topics.includes("chuỗi")) cloze.push({d:"Xử lý chuỗi", t:"s = input().strip()\n# TODO: xử lý s\n"});
  if(topics.includes("danh sách")) cloze.push({d:"Duyệt list", t:"for x in arr:\n    # TODO\n"});
  if(!cloze.length) cloze.push({d:"Khung chung", t:"# TODO: triển khai theo 3 phần (Input → Process → Output)\n"});

  const tier4 = [
    "Tầng 4 chỉ gợi ý mức 'một dòng/ý' — em vẫn tự ghép thành bài hoàn chỉnh.",
    "Nếu output sai: dùng nút So sánh Output để kiểm tra xuống dòng / khoảng trắng.",
    "Luôn bấm Test để xác nhận PASS trước khi nộp."
  ];

  return { topics, skills, tier1, tier2, tier3, tier4, frames, cloze };
}

function formatAnalysisForPanel(ana){
  const lines = [];
  lines.push("Kỹ năng/Chủ đề nhận diện: " + (ana.skills || "—"));
  lines.push("");
  lines.push("Tầng 1 (Ý):");
  ana.tier1.forEach(x=>lines.push("- " + x));
  lines.push("");
  lines.push("Tầng 2 (Khung):");
  ana.tier2.forEach(x=>lines.push("- " + x));
  lines.push("");
  lines.push("Tầng 3 (Điền khuyết):");
  ana.tier3.forEach(x=>lines.push("- " + x));
  lines.push("");
  lines.push("Tầng 4 (Hoàn thiện dòng):");
  ana.tier4.forEach(x=>lines.push("- " + x));
  return lines.join("\n");
}

function newCustomId(){
  const list = getCustomLessons();
  const nums = list.map(x=>String(x.id||"").match(/^U(\d+)$/)).filter(Boolean).map(m=>parseInt(m[1],10));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return "U" + String(next).padStart(3,'0');
}

function buildCustomLesson(payload, ana){
  const id = newCustomId();
  const title = payload.title || ("Bài tự tạo " + id);
  const scaffold = `# ${id} — ${title}\n# Đề: ${summarizeOneLine(payload.text)}\n# Gõ lời giải của em ở dưới:\n`;
  const tests = [];
  const sin = payload.sampleIn || "";
  const sout = payload.sampleOut || "";
  if((sin.trim() || sout.trim())) tests.push({stdin: sin, expected: sout});
  // Nếu không có ví dụ thì vẫn cho 1 test rỗng để tránh lỗi
  if(!tests.length) tests.push({stdin:"", expected:""});
  return {
    id,
    level: payload.level || "easy",
    title: `${id} — ${title}`,
    short: "Bài tự ra đề",
    skill: ana.skills || "nhập/xuất",
    input: payload.input || "(theo đề tự tạo)",
    output: payload.output || "(theo đề tự tạo)",
    text: payload.text || "",
    sampleIn: payload.sampleIn || "",
    sampleOut: payload.sampleOut || "",
    tests,
    scaffold,
    snips: [
      {d:"Tầng 1: Ý tưởng", t:(ana.tier1||[]).slice(0,2).join("\n") + "\n"},
      {d:"Tầng 2: Input/Output", t:(ana.tier2||[]).slice(0,2).join("\n") + "\n"}
    ],
    analysis: ana,
    isCustom: true
  };
}

function renderMyCustomList(){
  const box = el("cpMyList");
  if(!box) return;
  const list = getCustomLessons();
  if(!list.length){
    box.innerHTML = '<span class="chip">Chưa có bài tự tạo</span>';
    return;
  }
  box.innerHTML = '';
  list.slice(0,12).forEach(l=>{
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = l.id + ' • ' + String(l.title||'').replace(/^U\d+\s—\s/, '');
    b.onclick = ()=>{ if(window.__openLesson) window.__openLesson(l.id); };
    box.appendChild(b);
  });
}

function doCpAnalyze(){
  const p = readCpForm();
  if(!p.text){
    toast("✍️ Em hãy nhập mô tả đề bài trước.");
    return;
  }
  const ana = analyzeProblem(p);
  if(el("cpAnalysisOut")) el("cpAnalysisOut").textContent = formatAnalysisForPanel(ana);
  saveCpDraft();
}

function doCpCreateAndOpen(){
  const p = readCpForm();
  if(!p.text){
    toast("✍️ Em hãy nhập mô tả đề bài trước.");
    return;
  }
  if(!p.title){
    p.title = "Bài tự tạo";
  }
  const ana = analyzeProblem(p);
  const lesson = buildCustomLesson(p, ana);

  // Lưu + nạp vào danh sách bài hiện tại
  upsertCustomLesson(lesson);
  progress.unlocked[lesson.id] = true;
  saveJSON(PROG_KEY, progress);

  // Đưa vào LESSONS (đầu danh sách)
  if(!LESSONS.find(x=>x.id===lesson.id)) LESSONS.unshift(lesson);

  // render list + mở luôn
  renderLessonList();
  renderMyCustomList();
  if(el("cpAnalysisOut")) el("cpAnalysisOut").textContent = formatAnalysisForPanel(ana);
  if(window.__openLesson) window.__openLesson(lesson.id);
  toast("📌 Đã tạo bài và mở để làm ngay.");
}

function updateScoreUI(){
  el("thinkScore").textContent = String(Math.max(0, Math.round(thinkScore)));
  el("passCount").textContent = String(progress.passCount || 0);
}
function logEvent(type, payload){
  logData.events.push({ t: nowISO(), type, lesson: current.id, ...payload });
  if(logData.events.length > 200) logData.events = logData.events.slice(-200);
  saveJSON(LOG_KEY, logData);
  updateLogView();
}
function updateLogView(){
  const last = logData.events.slice(-12).reverse();
  if(!last.length){ el("logView").textContent = "Chưa có nhật ký."; return; }
  const lines = last.map(e=>{
    const time = e.t.replace("T"," ").replace("Z","");
    let extra = "";
    if(e.type==="test") extra = ` • ${e.result || ""}`;
    if(e.type==="run" && e.ok===false) extra = ` • lỗi`;
    if(e.type==="pass") extra = ` • MỞ BÀI TIẾP`;
    return `• [${time}] (${e.lesson}) ${e.type}${extra}`;
  });
  el("logView").textContent = lines.join("\n");
}
function exportCSV(){
  const header = ["time","student_id","student_name","lesson","type","result","detail"];
  const rows = logData.events.map(e=>{
    const detail = e.errorLine ? `line=${e.errorLine}` : (e.detail || "");
    return [
      e.t, user.id, user.name || "", e.lesson, e.type, (e.result || ""), (detail || "")
    ].map(x => `"‎${String(x).replaceAll('"','""')}"`).join(",");
  });
  const csv = [header.join(","), ...rows].join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `nhatky_${user.id}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  toast("📄 Đã xuất CSV");
}

/* =========================================================
   5) PYODIDE RUN/TEST + DEBUG HIGHLIGHT
   ========================================================= */
async function initPyodide(){
  try{
    setPyStatus("warn", "Đang tải Python…");
    pyodide = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/" });
    pyReady = true;
    setPyStatus("ok", "Python sẵn sàng");
    el("btnRun").disabled = false;
    el("btnTest").disabled = false;
    el("console").textContent = "✅ Python sẵn sàng. Bấm Run hoặc Test.\n";
  }catch(e){
    setPyStatus("warn", "Lỗi tải Python");
    el("console").textContent = "❌ Không tải được Pyodide. Kiểm tra mạng.\n" + String(e);
  }
}
async function runPython(code, stdin){
  if(!pyReady) return {stdout:"", error:"Pyodide chưa sẵn sàng."};
  pyodide.globals.set("USER_CODE", code);
  pyodide.globals.set("USER_STDIN", stdin ?? "");
  const runner = `
import sys, io, traceback, contextlib
code = USER_CODE
stdin = USER_STDIN
_out = io.StringIO()
_err = io.StringIO()
sys.stdin = io.StringIO(stdin)
ns = {"__name__":"__main__"}
try:
    with contextlib.redirect_stdout(_out), contextlib.redirect_stderr(_err):
        exec(code, ns)
except Exception:
    traceback.print_exc(file=_err)
{"stdout": _out.getvalue(), "error": _err.getvalue()}
`;
  const res = await pyodide.runPythonAsync(runner);

  let stdout = "";
  let error  = "";

  // Pyodide trả về dict dưới dạng PyProxy (có .get), đôi khi toJs() ra Map.
  try{
    if(res && typeof res.get === "function"){
      const outP = res.get("stdout");
      const errP = res.get("error");
      stdout = outP == null ? "" : String(outP);
      error  = errP == null ? "" : String(errP);
      if(outP && typeof outP.destroy === "function") outP.destroy();
      if(errP && typeof errP.destroy === "function") errP.destroy();
    } else {
      const js = (res && typeof res.toJs === "function") ? res.toJs() : res;
      if(js && typeof js.get === "function"){
        stdout = js.get("stdout") == null ? "" : String(js.get("stdout"));
        error  = js.get("error")  == null ? "" : String(js.get("error"));
      } else {
        stdout = js?.stdout ?? js?.["stdout"] ?? "";
        error  = js?.error  ?? js?.["error"]  ?? "";
        stdout = String(stdout);
        error  = String(error);
      }
    }
  }catch(e){
    error = String(e);
  } finally {
    if(res && typeof res.destroy === "function") res.destroy();
  }

  return { stdout, error };
}
function normalize(s){ return String(s).replace(/\r\n/g,"\n").replace(/[ \t]+$/gm,"").trimEnd(); }
let errorLineHandle = null;
function clearErrorHighlight(){
  if(errorLineHandle !== null){
    editor.removeLineClass(errorLineHandle, "background", "cm-errorline");
    errorLineHandle = null;
  }
}
function extractErrorLine(trace){
  const m = String(trace).match(/line\s+(\d+)/i);
  if(!m) return null;
  const n = parseInt(m[1],10);
  if(!Number.isFinite(n)) return null;
  return n;
}
function extractErrorType(trace){
  const lines = String(trace||"").trim().split(/\n/);
  for(let i=lines.length-1;i>=0;i--){
    const s = (lines[i]||"").trim();
    if(!s) continue;
    const m = s.match(/^([A-Za-z_][A-Za-z0-9_]*):/);
    if(m) return m[1];
  }
  return "";
}
function highlightErrorLine(lineNumber1Based){
  clearErrorHighlight();
  const ln = lineNumber1Based - 1;
  if(ln >= 0 && ln < editor.lineCount()){ 
    errorLineHandle = ln;
    editor.addLineClass(ln, "background", "cm-errorline");
    editor.setCursor({line: ln, ch: 0});
    editor.focus();
  }
}
async function runTests(){
  const code = editor.getValue();
  let pass = 0;
  let details = [];
  clearErrorHighlight();

  for(let i=0;i<current.tests.length;i++){ 
    const tc = current.tests[i];
    const r = await runPython(code, tc.stdin);
    const out = (r.stdout || "");
    const err = (r.error || "");
    if(err.trim()){ 
      details.push(`❌ Test ${i+1}: Lỗi khi chạy\n${err}`);
      lastRunError = err;
      const ln = extractErrorLine(err);
      if(ln) highlightErrorLine(ln);
      break;
    }
    const ok = normalize(out) === normalize(tc.expected);
    if(ok){ pass++; details.push(`✅ Test ${i+1}: PASS`); }
    else{ details.push(`❌ Test ${i+1}: FAIL\n- Output: ${JSON.stringify(out)}\n- Expected: ${JSON.stringify(tc.expected)}`); }
  }

  lastRunOrTestTs = Date.now();
  lastTestsResult = `Đạt ${pass}/${current.tests.length} test`;
  el("console").textContent = details.join("\n") + "\n\n" + lastTestsResult + "\n";
  document.querySelector('.tab[data-tab="tests"]').click();

  logEvent("test", { result: lastTestsResult });
  if(pass === current.tests.length){
    if(!progress.passed[current.id]){
      markPassed(current.id);
      logEvent("pass", { result: "PASS" });
      toast("🎉 PASS! Đã mở khóa bài tiếp theo.");
      thinkScore += Math.max(3, 10 - acceptStreak * 2);
    } else {
      toast("✅ PASS (đã PASS trước đó)");
      thinkScore += 1;
    }
  } else {
    thinkScore = Math.max(0, thinkScore - 1);
  }
  updateScoreUI();
  updateCoach();
  updateGuard();
  updateInlineGhost(editor);
}

/* =========================================================
   6) COACH + Checklist
   ========================================================= */
function analyzeChecklist(code){
  const c = code || "";
  const needInput = current.input !== "(không có)";
  const needLoop = /vòng lặp|Tổng 1\.\.n|nguyên tố/i.test(current.title + " " + current.text + " " + current.skill);
  const hasInput = /input\s*\(/.test(c);
  const hasParse = /map\(|int\(|float\(|split\(/.test(c);
  const hasIf = /\bif\b/.test(c);
  const hasLoop = /\bfor\b|\bwhile\b/.test(c);
  const hasPrint = /print\s*\(/.test(c);
  return [
    {ok: !needInput || hasInput,  title:"Đọc input", desc: needInput ? "Dùng input()." : "Bài không cần input."},
    {ok: !needInput || hasParse,  title:"Ép kiểu / tách dữ liệu", desc:"int/float + split/map."},
    {ok: !needLoop || (hasLoop || hasIf), title:"Thuật toán", desc:"if/for/while theo đề."},
    {ok: hasPrint, title:"In kết quả", desc:"print(...) đúng định dạng."},
  ];
}
function parseCommonPitfalls(errText){
  const e = (errText || "").toLowerCase();
  const tips = [];
  if(!e.trim()){ 
    tips.push("Nếu sai test: kiểm tra xuống dòng, khoảng trắng, format output.");
    tips.push("In tạm biến trung gian để debug.");
    return tips;
  }
  if(e.includes("syntaxerror")) tips.push("SyntaxError: thiếu ':' hoặc sai ngoặc/nháy.");
  if(e.includes("indentationerror")) tips.push("IndentationError: thụt lề 4 dấu cách.");
  if(e.includes("nameerror")) tips.push("NameError: biến chưa khai báo hoặc gõ sai.");
  if(e.includes("valueerror")) tips.push("ValueError: ép kiểu sai, kiểm tra input.split().");
  tips.push("Mẹo: chạy với input mẫu rồi test lại.");
  return tips;
}
function generateCoach(code, errText, testsText, level){
  const checklist = analyzeChecklist(code);
  const missing = checklist.filter(x=>!x.ok);

  let hint = "";
  const steps = [];

  if(errText && errText.trim()){ 
    const ln = extractErrorLine(errText);
    hint = ln ? `Có lỗi ở khoảng dòng ${ln}. Sửa lỗi trước rồi Run/Test lại.` : "Ưu tiên sửa lỗi trước → Run/Test lại.";
    steps.push("Đọc traceback: tên lỗi + dòng lỗi.");
    steps.push("Sửa cú pháp/indent/biến → chạy lại.");
  } else if(testsText && /đạt 0\//i.test(testsText)) {
    hint = "Chạy được nhưng output chưa khớp test → kiểm tra format in.";
    steps.push("So sánh output với expected (xuống dòng/space).");
  } else if(missing.length) {
    hint = "Hoàn thiện theo checklist (từng bước nhỏ).";
    missing.slice(0,3).forEach(m=> steps.push(m.title + " → " + m.desc));
  } else {
    hint = "Bạn đã đủ bước cơ bản. Hãy bấm Test để chắc chắn PASS.";
    steps.push("Nếu FAIL: xem lại đề và xử lý trường hợp đặc biệt.");
  }

  if(level === 1) return {hint, steps: steps.slice(0,2), checklist, pitfalls: parseCommonPitfalls(errText)};
  if(level === 3) steps.push("Bạn có thể bấm 'Nạp khung' để xem cấu trúc mẫu.");
  return {hint, steps, checklist, pitfalls: parseCommonPitfalls(errText)};
}
function renderCoachUI(coach){
  el("coachHint").textContent = coach.hint;
  const ul = el("coachSteps"); ul.innerHTML = "";
  coach.steps.forEach(s=>{ const li = document.createElement("li"); li.textContent = s; ul.appendChild(li); });
  const cl = el("checklist"); cl.innerHTML = "";
  coach.checklist.forEach(it=>{
    const row = document.createElement("div"); row.className = "c";
    const tick = document.createElement("div"); tick.className = "tick" + (it.ok ? " ok" : ""); tick.textContent = it.ok ? "✓" : "•";
    const ct = document.createElement("div"); ct.className = "ct"; ct.innerHTML = `<b>${escapeHtml(it.title)}</b><br>${escapeHtml(it.desc)}`;
    row.appendChild(tick); row.appendChild(ct); cl.appendChild(row);
  });
  const pf = el("pitfalls"); pf.innerHTML = "";
  coach.pitfalls.slice(0,5).forEach(p=>{ const li=document.createElement("li"); li.textContent=p; pf.appendChild(li); });
}
function updateCoach(){
  const code = editor ? editor.getValue() : "";
  const level = parseInt(el("levelSel").value, 10);
  const coach = generateCoach(code, lastRunError, lastTestsResult, level);
  renderCoachUI(coach);
}

/* =========================================================
   7) AUTOCOMPLETE + INLINE GHOST + Think-Guard
   ========================================================= */
const PY_KEYWORDS = ["print","input","range","len","int","float","str","list","dict","set","tuple","map","sum","min","max","abs","round","sorted","for","while","if","elif","else","break","continue","pass","return","True","False","None"];
function customPythonHint(cm){
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line);
  let from = cur.ch;
  while (from && /[A-Za-z0-9_\.]/.test(line.charAt(from-1))) from--;
  const prefix = line.slice(from, cur.ch);

  const lessonSnips = (current.snips || []).map(s => ({ text: s.t, displayText: "◦ " + s.d }));
  const base = PY_KEYWORDS.filter(k => k.toLowerCase().startsWith(prefix.toLowerCase())).map(k => ({text: k, displayText: k}));
  const extra = [];
  if(prefix === ""){ extra.push({text:"print()", displayText:"print()"}); extra.push({text:"input()", displayText:"input()"}); }
  return { list: [...lessonSnips, ...extra, ...base].slice(0,18), from: CodeMirror.Pos(cur.line, from), to: CodeMirror.Pos(cur.line, cur.ch) };
}
function maybeAutoComplete(cm, changeObj){
  const txt = changeObj.text && changeObj.text[0] ? changeObj.text[0] : "";
  if(!txt) return;
  if (/^[A-Za-z0-9_\.]$/.test(txt)) {
    const cur = cm.getCursor();
    const line = cm.getLine(cur.line);
    let from = cur.ch;
    while (from && /[A-Za-z0-9_\.]/.test(line.charAt(from-1))) from--;
    const prefix = line.slice(from, cur.ch);
    if(prefix.length >= 1) CodeMirror.showHint(cm, customPythonHint, {completeSingle:false});
  }
}
function noteAccept(){
  acceptStreak++;
  setTimeout(()=>{ acceptStreak = Math.max(0, acceptStreak - 1); }, 45000);
  thinkScore = Math.max(0, thinkScore - 0.5);
  updateScoreUI();
}
function noteManualTyping(){
  lastManualTypeTs = Date.now();
  thinkScore += 0.08;
  updateScoreUI();
}
function canAcceptSuggestion(cm){
  if(!thinkMode) return true;
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line) || "";
  const typed = line.slice(0, cur.ch).replace(/\s+/g,"");
  const now = Date.now();
  if(now - lastRunOrTestTs < 25000) return true;
  if(typed.length >= 6) return true;
  if(acceptStreak >= 3) return false;
  return false;
}
function ensureGhostEl(){
  if(ghost.el) return;
  const div = document.createElement("div");
  div.className = "ghost-inline";
  div.style.display = "none";
  div.innerHTML = `<span class="hint" id="ghostText"></span>`;
  document.body.appendChild(div);
  ghost.el = div;
}
function hideGhost(){ if(!ghost.el) return; ghost.active=false; ghost.el.style.display="none"; }
function showGhostAt(cm, remainderText){
  ensureGhostEl();
  const cur = cm.getCursor();
  const coords = cm.cursorCoords(cur, "page");
  const box = ghost.el;
  const textEl = box.querySelector("#ghostText");
  ghost.active = true;
  ghost.text = remainderText;
  textEl.textContent = "Tab: " + remainderText;
  box.style.left = (coords.left + 6) + "px";
  box.style.top  = (coords.top  - 2) + "px";
  box.style.display = "block";
}
function getLineIndent(line){ const m = line.match(/^\s*/); return m ? m[0] : ""; }
function proposeNext(cm){
  const code = cm.getValue();
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line) || "";
  const before = line.slice(0, cur.ch);
  const after  = line.slice(cur.ch);
  if(after.trim().length) return "";
  if(before.trim().startsWith("#")) return "";
  const indent = getLineIndent(line);

  if (/^\s*(if|elif|for|while)\b/.test(before) && !before.trimEnd().endsWith(":")) {
    if(before.trim().length >= 2) return ":\n" + indent + "    ";
  }
  if(before.trim() === "") {
    const snips = current.snips || [];
    for(const s of snips){
      const needle = s.d.replace(/\s+/g," ").trim();
      if(needle && !code.replace(/\s+/g," ").includes(needle)) return s.t;
    }
    if(current.input !== "(không có)" && !/input\s*\(/.test(code)) return "n = int(input().strip())\n";
    if(!/print\s*\(/.test(code)) return "print()\n";
  }
  const m = before.match(/[A-Za-z_][A-Za-z0-9_]*$/);
  const word = m ? m[0] : "";
  const templ = {
    "pri":"print()","print":"print()","inp":"input()","input":"input()",
    "for":"for i in range(1, n + 1):\n" + indent + "    ",
    "while":"while condition:\n" + indent + "    ",
    "if":"if condition:\n" + indent + "    ",
    "elif":"elif condition:\n" + indent + "    "
  };
  for(const k of Object.keys(templ)) {
    if(word && k.startsWith(word)) {
      const full = templ[k];
      return full.startsWith(word) ? full.slice(word.length) : full;
    }
  }
  return "";
}
function computeRemainder(cm){
  const cur = cm.getCursor();
  const line = cm.getLine(cur.line) || "";
  const before = line.slice(0, cur.ch);
  const sug = proposeNext(cm);
  if(!sug) return "";
  if(sug.startsWith(before)) return sug.slice(before.length);
  return sug;
}
function updateInlineGhost(cm){
  const now = Date.now();
  if(now - ghost.lastShown < 140) return;
  ghost.lastShown = now;
  if(thinkMode && guardStage !== 4) { hideGhost(); return; }
  const rem = computeRemainder(cm);
  if(!rem) { hideGhost(); return; }
  showGhostAt(cm, rem.replace(/\n/g,"↵ "));
}

/* ---- Guard chips ---- */

function stageIdea(){
  // Nếu là bài tự tạo: ưu tiên gợi ý theo đề (tầng 1)
  if(current && current.analysis && Array.isArray(current.analysis.tier1) && current.analysis.tier1.length){
    const out = [];
    // nếu vừa Run/Test lỗi thì nhắc sửa lỗi trước
    if(lastRunError && lastRunError.trim()){
      out.push("Ưu tiên 1: đọc lỗi và sửa đúng dòng bị báo lỗi trước (tránh viết tiếp khi chương trình chưa chạy).");
    }
    current.analysis.tier1.slice(0,3).forEach(x=>out.push(x));
    return out;
  }

  // mặc định: dựa theo trạng thái code
  const checklist = analyzeChecklist(editor.getValue());
  const hasInput = checklist.inputs.length>0;
  const hasPrint = checklist.prints.length>0;
  if(!hasInput && !hasPrint) return ["Bắt đầu bằng cách viết lại yêu cầu đề bằng 1 câu ngắn.", "Xác định rõ Input/Output rồi mới code."];
  if(!hasInput) return ["Thiếu phần đọc dữ liệu vào. Em cần input() / split() / int(...) đúng định dạng đề."];
  if(!hasPrint) return ["Thiếu phần in kết quả. Em cần print(...) đúng theo Output của đề."];
  if(lastRunError.trim()) return ["Em đang có lỗi khi chạy. Đọc lỗi, sửa lỗi trước rồi hãy tiếp tục."];
  return ["Viết ý tưởng theo 3 phần: Input → Process → Output.", "Tách bài thành bước nhỏ (1 bước = 1 dòng) rồi mới code."];
}

function stageFrame(){
  const suggestions = [];

  // Bài tự tạo: thêm khung theo phân tích đề (tầng 2)
  if(current && current.analysis && Array.isArray(current.analysis.frames)){
    current.analysis.frames.slice(0,4).forEach(f=>{
      if(f && (f.d||f.t)) suggestions.push({d: f.d || "Khung", t: f.t || ""});
    });
  }

  // Khung mặc định theo tình trạng code hiện tại
  const code = editor.getValue();
  const checklist = analyzeChecklist(code);
  const hasInput = checklist.inputs.length>0;
  const hasPrint = checklist.prints.length>0;

  if(!hasInput){
    suggestions.push({d:"Khung đọc input", t:"data = input().strip()\n# TODO: tách/ép kiểu theo đề\n"});
  }
  if(hasInput && !checklist.types.length){
    suggestions.push({d:"Nhắc ép kiểu", t:"# TODO: nếu đề yêu cầu số, dùng int(...) hoặc float(...)\n"});
  }
  if(!hasPrint){
    suggestions.push({d:"Khung in output", t:"# TODO: print(...) đúng định dạng đề\n"});
  }

  // chống lạm dụng: không đưa khung quá dài
  return suggestions.slice(0,5);
}

function stageCloze(){
  const out = [];

  // Bài tự tạo: dùng mẫu điền khuyết theo phân tích (tầng 3)
  if(current && current.analysis && Array.isArray(current.analysis.cloze) && current.analysis.cloze.length){
    current.analysis.cloze.slice(0,4).forEach(x=>{
      out.push({d: x.d || "Điền khuyết", t: x.t || ""});
    });
    return out;
  }

  // Mặc định theo bài có sẵn
  if(current.id==="A1") out.push({d:"Hello", t:"print(____)\n"});
  if(current.id==="A2") out.push({d:"Tổng 2 số", t:"a, b = map(int, input().split())\nprint(a ____ b)\n"});
  if(current.id==="A3") out.push({d:"Diện tích", t:"r = float(input())\nprint(____ * r * r)\n"});
  if(current.id==="B1") out.push({d:"Nếu… thì…", t:"x = int(input())\nif x ____ 0:\n    print('...')\nelse:\n    print('...')\n"});
  if(current.id==="B2") out.push({d:"Vòng lặp", t:"n = int(input())\ns = 0\nfor i in range(____):\n    s += ____\nprint(s)\n"});
  if(current.id==="C1") out.push({d:"List", t:"arr = list(map(int, input().split()))\nprint(max(arr))\n"});
  return out.length? out : [{d:"Khung chung", t:"# TODO: Input → Process → Output\n"}];
}
function stageFullLine(){
  const list = [];
  const rem = computeRemainder(editor);
  if(rem) list.push({label:"Hoàn thiện tại con trỏ (Tab)", text:""});
  (current.snips || []).slice(0,4).forEach(s=> list.push({label:s.d, text:s.t}));
  return list;
}
function insertAtCursor(text){
  const cur = editor.getCursor();
  editor.replaceRange(text, cur);
  editor.focus();
}
function renderGuardChips(){
  const box = el("guardChips");
  box.innerHTML = "";
  let items = [];
  if(guardStage === 1) items = stageIdea().map(x=>({label:x, text:""}));
  else if(guardStage === 2) items = stageFrame();
  else if(guardStage === 3) items = stageCloze();
  else items = stageFullLine();

  items.slice(0,7).forEach(it=>{
    const b = document.createElement("button");
    b.className = "chipBtn";
    b.textContent = it.label;
    b.onclick = ()=>{
      if(guardStage === 1) {
        toast("💡 " + it.label);
        logEvent("hint", { detail: "stage1" });
        thinkScore += 0.2; updateScoreUI();
        return;
      }
      if(guardStage === 4 && thinkMode) {
        if(!canAcceptSuggestion(editor)) {
          toast("🧠 Hãy tự gõ thêm (≥ 6 ký tự/dòng) hoặc Run/Test rồi mới dùng Hoàn thiện dòng.");
          logEvent("hint_blocked", { detail: "stage4_block" });
          thinkScore = Math.max(0, thinkScore - 0.5); updateScoreUI();
          return;
        }
      }
      if(it.text) {
        insertAtCursor(it.text);
        logEvent("hint", { detail: "stage"+guardStage });
        if(guardStage >= 3) noteAccept();
        else thinkScore += 0.2;
        updateScoreUI();
      } else {
        toast("👉 Nhấn Tab để chèn ghost tại con trỏ.");
      }
      updateInlineGhost(editor);
    };
    box.appendChild(b);
  });
}
function updateGuard(){
  const msg = {
    1: "Tầng 1: Chỉ nêu mục tiêu bước tiếp theo (không đưa code).",
    2: "Tầng 2: Đưa khung câu lệnh (bạn tự điền chi tiết).",
    3: "Tầng 3: Điền khuyết (bạn hoàn thiện chỗ ___).",
    4: "Tầng 4: Hoàn thiện dòng (mạnh nhất, có Think-Guard)."
  }[guardStage];
  el("guardText").textContent = msg;
  renderGuardChips();
}

/* =========================================================
   8) EVENTS + INIT EDITOR
   ========================================================= */
function bindEvents(){
  el("lessonHeader").onclick = ()=> toggleLessonDrop();
  document.addEventListener("click", (e)=>{
    const dropOpen = el("lessonDrop").classList.contains("open");
    if(dropOpen && !e.target.closest("#lessonHeader") && !e.target.closest("#lessonDrop")) toggleLessonDrop(false);
  });
  el("lessonSearch").addEventListener("input", renderLessonList);
  const lf = el("levelFilter");
  if(lf) lf.addEventListener("change", renderLessonList);
  el("btnFocus").onclick = toggleFocus;
  el("autoTog").onclick = ()=>{
    autoSuggest = !autoSuggest;
    el("autoTog").classList.toggle("on", autoSuggest);
    el("autoTog").setAttribute("aria-checked", autoSuggest ? "true" : "false");
    toast(autoSuggest ? "🤖 Bật tự gợi ý" : "🧠 Tắt tự gợi ý");
  };
  el("thinkTog").onclick = ()=>{
    thinkMode = !thinkMode;
    el("thinkTog").classList.toggle("on", thinkMode);
    el("thinkTog").setAttribute("aria-checked", thinkMode ? "true" : "false");
    toast(thinkMode ? "🧠 Bật Tư duy" : "⚡ Tắt Tư duy");
    updateGuard();
    updateInlineGhost(editor);
  };
  document.querySelectorAll(".stage").forEach(btn=>{
    btn.onclick = ()=>{
      document.querySelectorAll(".stage").forEach(x=>x.classList.remove("active"));
      btn.classList.add("active");
      guardStage = parseInt(btn.dataset.stage, 10);
      updateGuard();
      updateInlineGhost(editor);
      logEvent("stage", { detail: "stage="+guardStage });
    };
  });

  el("btnRun").onclick = async ()=>{
    const code = editor.getValue();
    const stdin = el("stdin").value;
    clearErrorHighlight();
    el("console").textContent = "▶ Đang chạy...\n";
    const r = await runPython(code, stdin);
    lastRunOrTestTs = Date.now();
    lastRunError = (r.error || "");
    lastTestsResult = "";

    if(r.error && r.error.trim()) {
      el("console").textContent = "❌ Lỗi:\n" + r.error;
      toast("❌ Có lỗi — xem Output/Lỗi");
      const ln = extractErrorLine(r.error);
      if(ln) highlightErrorLine(ln);
      logEvent("run", { ok:false, errorLine: ln || "", errorType: extractErrorType(r.error), errorMsg: String(r.error||"").slice(-220) });
      thinkScore = Math.max(0, thinkScore - 1);
      updateScoreUI();
      document.querySelector('.tab[data-tab="coach"]').click();
    } else {
      el("console").textContent = r.stdout || "(không có output)\n";
      toast("✅ Run xong");
      logEvent("run", { ok:true });
      thinkScore += 0.4;
      updateScoreUI();
    }
    updateCoach();
    updateGuard();
    updateInlineGhost(editor);
  };

  el("btnTest").onclick = runTests;
  el("btnClear").onclick = ()=>{
    el("console").textContent = "";
    lastRunError = "";
    lastTestsResult = "";
    clearErrorHighlight();
    updateCoach(); updateGuard(); updateInlineGhost(editor);
    toast("🧹 Đã xóa output");
    logEvent("clear", {});
  };
  el("btnSample").onclick = ()=>{ el("stdin").value = current.sampleIn || ""; toast("📌 Đã nạp input mẫu"); logEvent("sample", {}); };
  el("btnScaffold").onclick = ()=>{ const cur=editor.getValue().trim(); if(cur){ if(!confirm("Nạp khung sẽ ghi đè phần đang viết. Bạn có chắc?")) return; } editor.setValue(current.scaffold); updateCoach(); updateGuard(); updateInlineGhost(editor); toast("🧩 Đã nạp khung"); logEvent("scaffold", {}); };
  el("btnSave").onclick = saveProgress;
  el("btnExport").onclick = exportCSV;

  // --- Tự ra đề ---
  if(el("btnCpAnalyze")) el("btnCpAnalyze").onclick = doCpAnalyze;
  if(el("btnCpCreate")) el("btnCpCreate").onclick = doCpCreateAndOpen;
  if(el("btnCpClear"))  el("btnCpClear").onclick  = clearCpDraft;

  // Tự lưu nháp khi gõ
  ["cpTitle","cpText","cpInput","cpOutput","cpSampleIn","cpSampleOut","cpLevel"].forEach(id=>{
    const node = el(id);
    if(!node) return;
    node.addEventListener("input", ()=>{ try{ saveCpDraft(); }catch(e){} });
    node.addEventListener("change", ()=>{ try{ saveCpDraft(); }catch(e){} });
  });

  el("levelSel").onchange = ()=> { updateCoach(); updateGuard(); };
  el("btnLogout").onclick = ()=>{
    localStorage.removeItem(SESSION_KEY);
    location.reload();
  };

  window.addEventListener("keydown", (e)=>{
    if((e.ctrlKey || e.metaKey) && e.key === "Enter"){ e.preventDefault(); if(!el("btnRun").disabled) el("btnRun").click(); }
    if((e.ctrlKey || e.metaKey) && e.code === "Space"){ e.preventDefault(); CodeMirror.showHint(editor, customPythonHint, {completeSingle:false}); }
  });
}
function initEditor(){
  editor = CodeMirror.fromTextArea(el("code"), {
    mode: "python",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    extraKeys: {
      "Ctrl-Space": function(cm){ CodeMirror.showHint(cm, customPythonHint, {completeSingle:false}); },
      "Tab": function(cm){
        if(ghost.active){
          if(!canAcceptSuggestion(cm)){
            toast("🧠 Hãy tự gõ thêm (≥ 6 ký tự/dòng) hoặc Run/Test rồi mới dùng Hoàn thiện dòng.");
            logEvent("ghost_blocked", { detail: "blocked" });
            thinkScore = Math.max(0, thinkScore - 0.5);
            updateScoreUI();
            return;
          }
          const real = computeRemainder(cm).replace(/↵/g,"\n");
          cm.replaceRange(real, cm.getCursor());
          noteAccept();
          hideGhost();
          logEvent("ghost_accept", { detail: "accept" });
          updateGuard();
          return;
        }
        cm.execCommand("indentMore");
      },
      "Esc": function(cm){ hideGhost(); cm.execCommand("singleSelection"); }
    }
  });

  editor.on("change", (cm, changeObj)=>{
    localStorage.setItem(`py10:draft:${user.id}:${current.id}`, editor.getValue());
    if(changeObj && changeObj.origin === "+input") noteManualTyping();
    if(!autoSuggest){ updateGuard(); updateInlineGhost(editor); return; }
    clearTimeout(suggestTimer);
    suggestTimer = setTimeout(()=>{ updateCoach(); updateGuard(); updateInlineGhost(editor); }, 1300);
  });

  editor.on("cursorActivity", ()=>{ updateGuard(); updateInlineGhost(editor); });
  editor.on("inputRead", (cm, changeObj)=>{ maybeAutoComplete(cm, changeObj); updateInlineGhost(cm); });
  ensureGhostEl();
}

/* =========================================================
   10) BOOT
   ========================================================= */

// external helper for Todo button (click "Làm ngay")
window.__openLesson = function(lessonId){
  const l = LESSONS.find(x=>x.id===lessonId);
  if(!l) return;
  if(!isUnlocked(l.id)){ toast("🔒 Bài này đang khóa. Hãy PASS bài trước để mở."); return; }
  current = l;
  setPickedLessonUI();
  renderTask();
  loadProgressFor(l);
  renderLessonList();
  updateCoach();
  updateGuard();
  toggleLessonDrop(false);
  logEvent("assignment_open", { id:l.id });
};

function bootApp(){

  initTabs();

  // Nạp bài tự tạo của học sinh + khôi phục nháp
  loadCustomLessons();
  restoreCpDraft();
  renderMyCustomList();

  // 1) Ưu tiên mở bài đang được giao (nếu có)
  const allAs = getAssignments().filter(a => a && a.active !== false);
  const mineAs = allAs.filter(a => assignmentMatchesStudent(a, user));
  const pendingAs = mineAs
    .filter(a => !isDoneForAssignment(a))
    .sort((a,b)=> String(a.due||"9999").localeCompare(String(b.due||"9999")))[0] || null;

  // 2) Nếu không có bài giao: mở bài gần nhất học sinh học dở
  const last = localStorage.getItem(`py10:last:${user.id}`);
  const lastLesson = LESSONS.find(x=>x.id===last);

  // 3) Nếu vẫn chưa có: chọn bài chưa PASS đầu tiên trong lộ trình (bài mặc định)
  const defaultLesson = (()=>{
    for(const l of LESSONS){
      if(isUnlocked(l.id) && !progress.passed[l.id]) return l;
    }
    for(const l of LESSONS){
      if(isUnlocked(l.id)) return l;
    }
    return LESSONS[0];
  })();

  if(pendingAs){
    const l = LESSONS.find(x=>x.id===pendingAs.lessonId);
    if(l && isUnlocked(l.id)) current = l;
  } else if(lastLesson && isUnlocked(lastLesson.id)){
    current = lastLesson;
  } else if(defaultLesson){
    current = defaultLesson;
  }

  setPickedLessonUI();
  renderLessonList();
  renderTask();
  updateScoreUI();
  updateLogView();

  initEditor();
  bindEvents();

  const saved = localStorage.getItem(`py10:${user.id}:${current.id}`);
  const draft = localStorage.getItem(`py10:draft:${user.id}:${current.id}`);
  editor.setValue((saved && saved.trim()) ? saved : (draft && draft.trim() ? draft : blankStarter(current)));

  el("stdin").value = current.sampleIn || "";
  updateCoach();
  updateGuard();

  // Hiển thị "Bài tập cần làm ngay" ngay khi vào (không cần bấm gì thêm)
  renderStudentTodo();

  initPyodide();
}

bootApp();

} // end logged-in
