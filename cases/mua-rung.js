// Sinh tu file mua-rung.json theo dung dinh dang cases/<ma>.js cua Kich Ban Sat
window.KBS_CASES = window.KBS_CASES || {};
window.KBS_CASES["mua-rung"] = {
 "ballot": {
  "culprit": {
   "answer": "NV2",
   "label": "Ai đã giết Nguyên?"
  },
  "motive": {
   "answer": "huong",
   "label": "Vì sao hung thủ ra tay?",
   "options": [
    {
     "id": "giayphep",
     "text": "Để bịt đầu mối chuyện giấy phép lữ hành hết hạn"
    },
    {
     "id": "huong",
     "text": "Để chôn vùi sự thật về cái chết của Hương năm năm trước"
    },
    {
     "id": "tinhcam",
     "text": "Vì ghen tuông, mâu thuẫn tình cảm"
    },
    {
     "id": "tien",
     "text": "Để chiếm số tiền Nguyên mang theo"
    }
   ],
   "scoreText": "Đúng động cơ",
   "short": "Động cơ"
  },
  "time": {
   "answer": "s1",
   "label": "Nguyên chết vào khoảng thời gian nào?",
   "options": [
    {
     "id": "s1",
     "text": "Trước mười giờ tối (khoảng chín giờ năm mươi)"
    },
    {
     "id": "s2",
     "text": "Khoảng mười giờ bốn mươi tối"
    },
    {
     "id": "s3",
     "text": "Sau mười một giờ tối"
    }
   ],
   "scoreText": "Đúng giờ chết thật",
   "short": "Giờ chết"
  }
 },
 "brand": "Mưa Rừng",
 "cardIds": true,
 "cards": {
  "private": [
   {
    "gm": "Bí mật của Khang. Thật ra Nguyên định giúp anh gia hạn — anh hiểu lầm tin nhắn.",
    "id": "P-K",
    "kind": "Bí mật",
    "owner": "NV1",
    "text": "Giấy phép lữ hành của công ty Đường Mòn Xanh, hết hạn từ tháng trước. Kèm ảnh chụp tin nhắn của Nguyên gửi bạn tuần trước: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\"",
    "title": "Giấy phép đã hết hạn"
   },
   {
    "gm": "Bằng chứng động cơ của hung thủ, nằm ngay trong tay hung thủ.",
    "id": "P-A",
    "kind": "Bí mật",
    "owner": "NV2",
    "text": "Ảnh chụp màn hình Nguyên gửi bạn tuần trước: tin nhắn của chính bạn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết — \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — kèm dòng của Nguyên: \"Cậu còn nhớ cái này không?\"",
    "title": "Ảnh chụp màn hình từ Nguyên"
   },
   {
    "gm": "Bí mật của Vũ. Nguyên biết nhưng chọn im lặng; cô không định vạch trần anh.",
    "id": "P-V",
    "kind": "Bí mật",
    "owner": "NV3",
    "text": "Ảnh chụp đoạn nhắn tin qua lại của bạn với một người con gái khác trong ba tháng gần đây. Nguyên đã biết chuyện này từ tuần trước — và không nói gì cả.",
    "title": "Đoạn nhắn tin riêng"
   },
   {
    "gm": "Bằng chứng ông Lực giữ năm năm: đêm đó điện thoại của Hương nằm trong tay Phương Anh.",
    "id": "P-L",
    "kind": "Bí mật",
    "owner": "NV4",
    "text": "Bức ảnh rửa ra từ thẻ nhớ của chiếc máy ảnh hỏng của Hương: chụp cả nhóm lúc 20 giờ 58, đêm năm năm trước. Trong ảnh, Phương Anh đang cầm điện thoại của Hương và cười, còn Hương đang quay đi tìm gì đó trong ba lô của mình.",
    "title": "Bức ảnh cuối cùng"
   }
  ],
  "r1": [
   {
    "gm": "Thiếu đúng 2 lá — liều đã pha vào bình trà của Nguyên.",
    "id": "V1-05",
    "kind": "Then chốt",
    "loc": "Bếp",
    "star": false,
    "text": "Lọ thủy tinh trên kệ bếp, nhãn viết tay của ông Lực: \"Lá ngón khô — bẫy thú — 8 lá\". Cả bàn cùng đếm lại: trong lọ chỉ còn 6 lá.",
    "title": "Lọ lá ngón"
   },
   {
    "gm": "Dấu vết của việc rửa bình và đổ bỏ bã lá sau khi Nguyên chết.",
    "id": "V1-06",
    "kind": "Hỗ trợ",
    "loc": "Bếp",
    "star": false,
    "text": "Trong chậu rửa bát có một chiếc rổ lọc nhỏ, dính một mẩu lá xanh sẫm đã bị nghiền nát, vết nước còn tươi như vừa được dùng trong đêm nay.",
    "title": "Rổ lọc ở chậu rửa"
   },
   {
    "gm": "Lá ngón được giã trong cối này trước khi pha vào trà.",
    "id": "V1-07",
    "kind": "Hỗ trợ",
    "loc": "Bếp",
    "star": false,
    "text": "Cối giã của ông Lực vừa được rửa sạch, nhưng trong kẽ cối còn vệt xanh của lá nghiền chưa trôi hết.",
    "title": "Cối giã"
   },
   {
    "gm": "Củng cố lời khai của ông Lực: lúc trà bị pha, ông ở kho củi, Khang nhìn thấy từ hiên.",
    "id": "V1-08",
    "kind": "Hỗ trợ",
    "loc": "Kho củi",
    "star": false,
    "text": "Một đống củi vừa chẻ, mặt gỗ còn sáng và ẩm hơi mưa, xếp ngay ngắn cạnh vách kho. Đây là công việc của ít nhất mười lăm phút, quanh khoảng 20 giờ 45.",
    "title": "Củi mới chẻ"
   },
   {
    "gm": "Mở ra quá khứ của ông Lực và chiếc máy ảnh chứa thẻ P-L.",
    "id": "V1-09",
    "kind": "Bí mật",
    "loc": "Kho củi",
    "star": true,
    "text": "Trong góc kho củi, một hộp thiếc bọc khăn vải: một chiếc máy ảnh hỏng và một chiếc vòng tay nữ đã đứt, được giữ gìn cẩn thận suốt năm năm. Ông Lực nói khẽ: \"Của con bé Hương. Tôi nhặt được đêm đó.\"",
    "title": "Hộp thiếc của ông Lực"
   },
   {
    "gm": "Nguyên định tự nhận phần lỗi của mình — gợi ý bài đăng 0 giờ không phải lời vạch trần.",
    "id": "V1-10",
    "kind": "Động cơ",
    "loc": "Gác xép",
    "star": false,
    "text": "Cuốn sổ tay dưới gối của Nguyên. Trang cuối chỉ viết một dòng: \"0 giờ. Nói hết. Cả phần của mình.\"",
    "title": "Sổ tay của Nguyên"
   },
   {
    "gm": "Thẻ nhiễu. Bã lá không bị vứt ở đây — nó bị đổ xuống chậu rửa trong bếp.",
    "id": "V1-11",
    "kind": "Nhiễu",
    "loc": "Hiên nhà",
    "star": false,
    "text": "Thùng rác ở hiên có vỏ gói trà gừng, giấy ăn và hai đầu lọc thuốc lá của Khang. Không có bã lá, không có gì lạ.",
    "title": "Thùng rác ở hiên"
   },
   {
    "gm": "Thẻ nhiễu, chỉ giải thích vì sao cả nhà dùng nến và đèn dầu.",
    "id": "V1-12",
    "kind": "Nhiễu",
    "loc": "Hiên nhà",
    "star": false,
    "text": "Chiếc đèn pin của nhóm treo ở hiên đã hết pin từ lúc vào rừng. Cạnh đó là bó đuốc dầu của ông Lực, còn mới.",
    "title": "Đèn pin của nhóm"
   }
  ],
  "r2": [
   {
    "gm": "Bằng chứng vật chất: độc được pha ngay trong bình của nạn nhân.",
    "id": "V2-01",
    "kind": "Then chốt",
    "loc": "Gác xép",
    "star": true,
    "text": "Tháo nắp bình giữ nhiệt ra xem kỹ: trong rãnh gioăng cao su còn mắc một mẩu lá nhỏ màu xanh sẫm, đã ngấm nước trà — đúng loại lá trong lọ của ông Lực.",
    "title": "Gioăng nắp bình giữ nhiệt"
   },
   {
    "gm": "Chiếc điện thoại mẹ Hương đưa cho Nguyên. Người gửi tin nhắn trêu đùa đó là Phương Anh — xem P-A.",
    "id": "V2-02",
    "kind": "Then chốt",
    "loc": "Ba lô",
    "star": false,
    "text": "Trong túi khóa kéo của ba lô Nguyên: một chiếc điện thoại cũ bọc khăn, kèm tờ giấy in ảnh chụp màn hình một đoạn tin nhắn từ năm năm trước. Tin nhắn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết: \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — và câu trả lời của Hương: \"Đùa ác thế. Tao ra ngoài tìm đây.\"",
    "title": "Điện thoại cũ của Hương"
   },
   {
    "gm": "Ông Lực chờ sự thật, không trả thù. Loại ông khỏi diện hung thủ về động cơ.",
    "id": "V2-03",
    "kind": "Động cơ",
    "loc": "Phòng ông Lực",
    "star": false,
    "text": "Trong ngăn kéo bàn của ông Lực: quyết định kỷ luật A Sáu từ năm năm trước, và một lá thư ông viết cho mẹ Hương chưa bao giờ gửi: \"Tôi không tin con trai tôi bỏ mặc cháu. Nhưng tôi không có bằng chứng.\"",
    "title": "Giấy tờ của ông Lực"
   },
   {
    "gm": "Cuống lá thừa Phương Anh nhét vội vào túi khi Vũ bước vào bếp lúc 20:52, rồi quên mất.",
    "id": "V2-04",
    "kind": "Then chốt",
    "loc": "Bếp",
    "star": true,
    "text": "Chiếc áo khoác len xám treo trên móc ở bếp. Trong túi áo có một tờ khăn giấy vo tròn; mở ra là hai cuống lá đã bị cắt, còn tươi vết cắt — cùng loại lá trong lọ của ông Lực.",
    "title": "Túi áo khoác treo ở bếp"
   },
   {
    "gm": "Khóa chặt người giả giờ chết: Phương Anh lên gác 22:05. Vũ lên 22:20, sau khi báo thức đã được đặt.",
    "id": "V2-05",
    "kind": "Then chốt",
    "loc": "Gác xép",
    "star": true,
    "text": "Kiểm tra kỹ điện thoại của Nguyên: lịch sử báo thức cho thấy báo thức 22 giờ 40 được tạo lúc 22 giờ 07 — sau khi cô đã chết, và đúng vào lúc có người nói mình lên gác \"kiểm tra\" cô.",
    "title": "Nhật ký báo thức"
   },
   {
    "gm": "Chỉ người rành lá rừng mới dám pha: Phương Anh — quê miền núi, bà ngoại thầy lang, làm tiệm thuốc đông y.",
    "id": "V2-06",
    "kind": "Hỗ trợ",
    "loc": "Phòng chính",
    "star": false,
    "text": "Cuốn sổ tay ghi chép thuốc rừng của ông Lực để trên kệ cạnh lò sưởi. Trang về lá ngón ghi: \"Ủ trong nước nóng, 30–45 phút mới phát độc. Nhầm lá, nhầm liều là chết cả người pha. Người không rành, chớ đụng vào.\"",
    "title": "Sổ thuốc rừng của ông Lực"
   },
   {
    "gm": "Bí mật của Vũ — động cơ giả. Xem P-V.",
    "id": "V2-07",
    "kind": "Bí mật",
    "loc": "Ba lô",
    "star": false,
    "text": "Trong ba lô của Vũ có một chiếc điện thoại phụ. Màn hình còn sáng thông báo tin nhắn chưa đọc từ một cái tên con gái lạ, với dòng cuối: \"Anh bảo tuần này anh đi công tác mà?\"",
    "title": "Điện thoại phụ của Vũ"
   }
  ],
  "scene": [
   {
    "gm": "Giờ chết thật khoảng 21:50. Mốc này phá vỡ bằng chứng ngoại phạm giả từ tiếng ghi âm 22:40.",
    "id": "V1-01",
    "kind": "Then chốt",
    "loc": "Gác xép",
    "star": false,
    "text": "Nguyên nằm im trên tấm nệm gác xép, mặt hướng vào vách. Người đã lạnh, tay chân bắt đầu cứng. Ông Lực xem qua rồi nói chắc chắn: chết ít nhất hai tiếng rồi — tức là trước khoảng mười giờ tối, không thể là mười giờ bốn mươi.",
    "title": "Thi thể trên gác xép"
   },
   {
    "gm": "Bình đã bị rửa sau khi cô chết. Người rửa là người đã pha độc vào đó.",
    "id": "V1-02",
    "kind": "Then chốt",
    "loc": "Gác xép",
    "star": false,
    "text": "Bình giữ nhiệt của Nguyên nằm cạnh thi thể. Miệng bình còn ướt, bên trong chỉ còn ít nước trong, không còn mùi trà gừng — dù cô uống trà từ nó cả buổi tối và không ai nói đã rửa nó.",
    "title": "Bình giữ nhiệt màu hồng"
   },
   {
    "gm": "Bài đăng hẹn giờ là thẻ twist T-01. Báo thức ghi âm là công cụ giả giờ chết.",
    "id": "V1-03",
    "kind": "Hỗ trợ",
    "loc": "Gác xép",
    "star": false,
    "text": "Điện thoại của Nguyên đặt úp cạnh gối. Báo thức 22 giờ 40 phát đoạn ghi âm giọng cô — trò đùa cô hay dùng với cả nhóm. Có một bài đăng được hẹn giờ lúc 0 giờ, chưa đăng.",
    "title": "Điện thoại của Nguyên"
   },
   {
    "gm": "Chứng minh Vũ không tới gần thi thể trong chuyến lên gác 22:20.",
    "id": "V1-04",
    "kind": "Hỗ trợ",
    "loc": "Gác xép",
    "star": false,
    "text": "Chiếc chăn Vũ mang lên lúc 22 giờ 20 vẫn nằm nguyên trên bậc thang gác, gấp ngay ngắn. Không ai đắp cho cô ấy — và không ai tới gần cô ấy sau thời điểm đó.",
    "title": "Chiếc chăn trên bậc thang"
   }
  ],
  "twist": [
   {
    "gm": "Đòn bẻ hiểu lầm: nạn nhân không hề định vạch trần ai. Động cơ 'bịt miệng kẻ sắp tố cáo' sụp đổ — trừ với người mà sự thật nào cũng là án tử cho danh dự.",
    "id": "T-01",
    "kind": "Then chốt",
    "loc": "Gác xép",
    "star": false,
    "text": "Vũ mở khóa điện thoại của Nguyên. Bài đăng hẹn giờ không phải lời vạch trần. Đó là một video cô quay sẵn: cô xin lỗi mẹ Hương, nói đêm nay cô sẽ kể hết cho bạn bè nghe, và ngày mai cô sẽ tự ra cơ quan công an nhận phần lỗi của mình trong cái chết của Hương — phần lỗi mà đến giờ không ai trong nhóm biết cô mang theo. Cô không hề định tố cáo hay bêu rếu bất kỳ ai.",
    "title": "Bài đăng lúc 0 giờ"
   }
  ]
 },
 "characters": [
  {
   "age": 27,
   "color": "#3e6da8",
   "gender": "nam",
   "id": "NV1",
   "look": "Áo mưa vàng, lúc nào cũng cầm bản đồ",
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
    "Giữ kín chuyện giấy phép lữ hành đã hết hạn. Thẻ P-K đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
    "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ],
   "name": "Trần Minh Khang",
   "role": "Trưởng nhóm, chủ công ty trekking Đường Mòn Xanh",
   "room": "Phòng chính",
   "short": "Khang",
   "story": [
    "Tôi là Trần Minh Khang. Năm năm trước tôi là lớp trưởng; bây giờ tôi là người tổ chức chuyến đi này — ít nhất là trên danh nghĩa. Công ty trekking của tôi, Đường Mòn Xanh, nghe thì oách, thực ra đang chết dần: tour ít, nợ tiền thuê xe hai tháng, và tệ nhất — giấy phép lữ hành của tôi đã hết hạn từ tháng trước mà chưa gia hạn được vì thiếu giấy chứng nhận an toàn. Chuyến đi này, nói cho đúng, không có phép. Nếu có chuyện gì xảy ra trong rừng đêm nay, tôi là người đầu tiên phải chịu trách nhiệm.",
    "Tuần trước, Nguyên nhắn cho tôi đúng một dòng: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\" Tôi đã mất ngủ ba đêm vì dòng tin ấy. Tôi hiểu nó theo cách tệ nhất: cô ấy sẽ phơi bày mọi thứ trước cả nhóm — chuyện giấy phép, chuyện công ty, và biết đâu cả chuyện năm năm trước. Tôi đã định tối nay, trước nửa đêm, sẽ gặp riêng cô ấy để xin cô ấy đừng nói.",
    "Chiều nay, 19 giờ 45, tôi nghe Vũ và Nguyên cãi nhau ngoài hiên về cái \"bất ngờ lúc nửa đêm\" của cô ấy. Vũ gằn giọng: \"Em định phá nát cả nhóm này à?\" Nguyên chỉ cười, không trả lời.",
    "Tối nay: 20 giờ 30 đến 21 giờ, tôi ở ngoài hiên căng lại tấm bạt và hút thuốc. Khoảng 20 giờ 45, qua cửa sổ bếp, tôi thấy ông Lực đang chẻ củi trong kho sau nhà — ông ở đó ít nhất mười phút. 20 giờ 52, tôi thấy Vũ mở cửa bếp đi vào, chừng hai phút sau đi ra với chai nước. Phương Anh phụ ông Lực nấu ăn trong bếp từ khoảng 20 giờ 35 — chuyện ai cũng biết, cô ấy vẫn hay phụ bếp mỗi lần đi dã ngoại.",
    "21 giờ, cả nhà ăn tối ở phòng chính. 21 giờ 15, Nguyên uống trà gừng từ bình hồng của cô như mọi khi. 21 giờ 20, cô đứng dậy nói: \"Đúng 0 giờ, mọi người sẽ nghe một đoạn ghi âm. Sau đêm nay, không ai trong chúng ta phải giấu gì nữa.\" Rồi cô nhìn từng người một. Tôi thề là cô đã nhìn tôi lâu nhất.",
    "21 giờ 45, Nguyên chóng mặt, nói mệt, lên gác xép nằm. 22 giờ 5, Phương Anh lên xem cô ấy, xuống nói cô ấy ngủ rồi, \"còn trở mình, thở đều lắm\". Khoảng 22 giờ 12, tôi nghe tiếng nước chảy trong bếp một lúc — chắc ai đó rửa bát. 22 giờ 20, Vũ cầm chăn lên thang gác, gọi \"Nguyên ơi\", không ai trả lời; cậu ta để chăn lại trên bậc thang rồi xuống. 22 giờ 40, trên gác vang lên giọng Nguyên từ điện thoại của cô — tiếng báo thức ghi âm cô hay dùng để trêu cả nhóm: \"Mọi người ơi, xuống ăn khuya nè!\" Cả nhà cười, không ai lên gọi cô.",
    "23 giờ 5, mưa ngớt. Tôi quyết định lên gác nói chuyện riêng với cô ấy trước nửa đêm. Cô ấy nằm im. Người lạnh ngắt. Tay chân đã bắt đầu cứng.",
    "Tôi không giết Nguyên. Nhưng tôi là người có lý do rõ ràng nhất để muốn cô ấy im lặng — và tôi biết điều đó trông tệ thế nào."
   ]
  },
  {
   "age": 25,
   "color": "#7a4f9d",
   "culprit": true,
   "gender": "nữ",
   "id": "NV2",
   "look": "Áo len xám, nói năng nhỏ nhẹ",
   "missionsText": [
    "Thoát tội: cuối ván, số phiếu chọn bạn là hung thủ ít hơn một người khác (+3 điểm).",
    "Giữ kín tin nhắn năm năm trước: đừng tự chia sẻ thẻ P-A cho ai trước khi hết vòng điều tra 2, và đừng để nó bị công khai (+2 điểm).",
    "Có ít nhất một người khác chọn ông Lực là hung thủ (+1 điểm)."
   ],
   "name": "Lê Phương Anh",
   "role": "Bạn thân của Nguyên từ nhỏ, nhân viên tiệm thuốc đông y",
   "room": "Phòng chính",
   "short": "Phương Anh",
   "story": [
    "Tôi là Lê Phương Anh. Người ta nói tôi hiền. Tôi làm ở tiệm thuốc đông y của gia đình — thực ra tôi lớn lên ở vùng núi, bà ngoại tôi là thầy lang; tôi nhận mặt được từng lá thuốc và từng lá độc trong rừng này trước khi biết đọc chữ.",
    "Tôi và Nguyên là bạn thân từ năm mười tuổi. Và tôi là người đã giết cô ấy đêm nay. Tôi phải kể từ năm năm trước.",
    "Chuyến cắm trại sinh viên năm ấy, Hương — cô bạn ồn ào nhất nhóm — cứ chọc tôi là \"gái quê nhát gan\" trước mặt cả nhóm. Tối đó, để trả đũa một cách trẻ con, tôi giấu điện thoại của Hương và nhắn trêu: \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\". 21 giờ 3 phút. Hương tưởng thật, một mình ra ngoài trong đêm mưa để tìm. Cô ấy trượt chân ở đường mòn ven vực. Sáng hôm sau người ta tìm thấy cô ấy ở dưới khe. Tôi xóa tin nhắn ngay đêm đó và không bao giờ nói với ai. Kết luận chính thức: tai nạn, cô ấy tự đi một mình. Người bị kỷ luật và mang tiếng oan là anh dẫn đường hôm ấy — A Sáu, con trai ông Lực. Anh ấy bỏ nghề, bỏ làng, và chết trong một tai nạn đốn gỗ hai năm sau.",
    "Tuần trước, Nguyên đến thăm mẹ Hương. Bà cụ đưa cô ấy hộp đồ cũ của Hương — trong đó có chiếc điện thoại cũ, và trong điện thoại, tin nhắn của tôi vẫn còn, vì Hương chưa từng xóa. Nguyên chụp màn hình gửi cho tôi, kèm một dòng: \"Cậu còn nhớ cái này không? Đêm đó tớ sẽ nói hết. Cả phần của tớ nữa.\" Nếu chuyện này lộ ra, tôi mất việc, mất danh dự, và có thể phải chịu trách nhiệm hình sự. Đêm nay, lúc 0 giờ, cô ấy sẽ nói.",
    "Vậy nên lúc 20 giờ 35, khi tôi vào bếp phụ ông Lực nấu ăn như mọi khi, tôi đã lấy hai lá ngón khô từ lọ trên kệ — tôi biết rõ lá nào, liều nào, và biết trà gừng nóng sẽ rút độc ra trong vòng nửa giờ. Tôi giã nhỏ lá trong cối của ông Lực, pha vào bình trà gừng màu hồng của Nguyên để trên bàn bếp — cô ấy đang thay đồ khô, bình để quên như mọi lần vô tâm của cô ấy. Vũ vào bếp lấy nước lúc 20 giờ 52 làm tôi giật mình — tôi vội nhét cuống lá thừa vào túi áo khoác, trong một tờ khăn giấy. Về sau tôi mới nhớ ra mình chưa vứt nó đi.",
    "Nguyên uống trà lúc 21 giờ 15. 21 giờ 45 cô ấy chóng mặt lên gác nằm — đúng như tôi tính. Lá ngón giết người lặng lẽ: yếu cơ, nghẹt thở, không tiếng kêu. Khoảng 21 giờ 50, cô ấy chết.",
    "22 giờ 5, tôi lên gác \"kiểm tra\". Cô ấy đã lạnh dần. Tôi làm ba việc: mở điện thoại của cô ấy bằng mã PIN — 2408, ngày sinh của Hương, mã cô ấy dùng cho mọi thứ và chỉ bạn thân mới biết; đặt báo thức 22 giờ 40 phát đoạn ghi âm giọng cô ấy, để cả nhà tin cô ấy còn sống đến lúc đó; và mang bình giữ nhiệt xuống bếp rửa sạch, đổ hết trà còn lại, rồi mang lên đặt lại cạnh cô ấy. Tôi nói dối cả nhà rằng cô ấy \"còn trở mình, thở đều\".",
    "Phần còn lại của đêm, tôi chỉ có một việc: đừng để ai nhìn về phía tôi. Khang có động cơ tiền bạc. Vũ cãi nhau với cô ấy và cũng biết mã PIN. Ông Lực có lọ lá ngón, có dao, và có mối thù năm năm với cả nhóm này. Tôi chỉ cần ngồi yên và buồn bã như một người bạn thân nên thế.",
    "Tôi là hung thủ. Tôi phải thoát khỏi đêm nay."
   ]
  },
  {
   "age": 26,
   "color": "#3f7d4e",
   "gender": "nam",
   "id": "NV3",
   "look": "Áo thun đen, tay lúc nào cũng nghịch điện thoại",
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
    "Giữ kín chuyện nhắn tin với người khác. Thẻ P-V đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
    "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ],
   "name": "Nguyễn Tuấn Vũ",
   "role": "Bạn trai của Nguyên, kỹ sư phần mềm",
   "room": "Phòng chính",
   "short": "Vũ",
   "story": [
    "Tôi là Nguyễn Tuấn Vũ, bạn trai của Nguyên được hai năm. Tối nay tôi là người trông giống hung thủ nhất, và tôi biết điều đó: lúc 19 giờ 45 ngoài hiên, tôi cãi nhau to tiếng với Nguyên vì cái \"bất ngờ lúc nửa đêm\" của cô ấy. Tôi gằn: \"Em định phá nát cả nhóm này à?\" — cả nhà đều nghe. Tôi cãi không phải vì tôi biết cô ấy định nói gì. Tôi cãi vì tôi sợ: ba tháng nay tôi nhắn tin qua lại với một người khác. Nguyên chưa biết — tôi tưởng thế. Nếu \"nói hết\" của cô ấy gồm cả chuyện này, tôi xong.",
    "Sự thật là cô ấy biết từ tuần trước. Cô ấy không nói gì. Điều đó làm tôi còn sợ hơn.",
    "Tối nay: 20 giờ 52, tôi vào bếp lấy chai nước. Phương Anh đang đứng ở bếp lò, giật mình thấy rõ khi tôi mở cửa — cô ấy nói đang pha trà cho mọi người. Tôi không để ý gì thêm; tôi lấy nước rồi ra. 21 giờ, ăn tối. Nguyên uống trà, nói câu \"đúng 0 giờ\" quái quỷ đó, rồi 21 giờ 45 lên gác nằm vì chóng mặt.",
    "22 giờ 20, tôi cầm chăn lên thang gác, gọi \"Nguyên ơi, đắp chăn này\". Không tiếng trả lời. Tôi đã định leo lên hẳn, nhưng lại thôi — tôi sợ cô ấy còn giận chuyện cãi nhau, và tôi không muốn làm lành trước mặt cái điện thoại ghi âm của cô ấy. Tôi để chăn trên bậc thang rồi xuống. Sau này tôi mới hiểu cái chăn chưa từng được đắp ấy nói lên điều gì: tôi chưa hề tới gần cô ấy.",
    "Tôi biết mã PIN điện thoại của Nguyên — 2408 — vì cô ấy chẳng giấu tôi điều gì bao giờ. Tôi cũng biết cô ấy hẹn giờ một bài đăng lúc 0 giờ. 22 giờ 40, nghe giọng cô ấy từ gác vọng xuống, tôi đã thở phào: cô ấy còn sống, còn trêu cả nhà được. Tôi đã sai.",
    "23 giờ 5, Khang lên gác rồi hét lên. Tôi là người thứ hai chạy lên. Tôi không giết Nguyên. Tôi chỉ là một thằng bạn trai tồi đang sợ mất cô ấy — theo cách khác hẳn."
   ]
  },
  {
   "age": 58,
   "color": "#8a6d3b",
   "gender": "nam",
   "id": "NV4",
   "look": "Áo vải thô bạc màu, ít nói, mắt rất tinh",
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết cô bé (+3 điểm).",
    "Tự tay đưa bức ảnh cuối cùng trong máy ảnh của Hương (thẻ P-L) ra cho cả bàn xem trước khi bỏ phiếu (+2 điểm).",
    "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ],
   "name": "Sáu Lực",
   "role": "Thợ săn, chủ căn nhà gỗ giữa rừng",
   "room": "Phòng ông Lực",
   "short": "Ông Lực",
   "story": [
    "Tôi là Sáu Lực. Tôi ở căn nhà này từ khi vợ tôi mất, sống bằng nghề săn và hái thuốc rừng. Người ta trong vùng gọi tôi là \"ông Lực khó tính\". Tôi không khó tính. Tôi chỉ không còn gì để nói với người đời nữa.",
    "Năm năm trước, con trai tôi, A Sáu, dẫn một đoàn sinh viên đi rừng — chính là bốn đứa này, thêm một đứa con gái nữa tên Hương. Đêm mưa, con bé ngã xuống khe chết. Đoàn sinh viên khai con bé tự đi một mình. Công ty tour kỷ luật con tôi vì \"bỏ mặc khách\", dân làng nhìn nó như đứa làm chết người. Nó bỏ làng đi làm gỗ thuê, và hai năm sau chết trong một vụ tai nạn đốn gỗ ở rừng khác. Tôi chôn nó sau nhà, cạnh mẹ nó.",
    "Tôi chưa bao giờ tin câu chuyện \"con bé tự đi một mình\". Đêm đó, chính tôi là người xuống khe đưa xác con bé lên. Trong ba lô của nó có chiếc máy ảnh hỏng mà nó nhặt được ở gần đường mòn, chắc của đoàn sinh viên đánh rơi. Tôi giữ chiếc máy ảnh và chiếc vòng tay đứt của con bé trong hộp thiếc ở kho củi suốt năm năm, không biết để làm gì. Tối nay, khi bốn đứa nó gõ cửa xin trú mưa, tôi nhận ra chúng ngay từ cái nhìn đầu tiên. Tôi mở cửa. Tôi muốn nghe chúng nói chuyện với nhau một đêm. Tôi muốn biết sự thật trước khi tôi chết.",
    "Nhưng tôi không giết ai. Tối nay: tôi nấu ăn trong bếp đến 20 giờ 40, rồi ra kho củi chẻ thêm củi đến gần 21 giờ — cậu Khang ngồi ở hiên, nó thấy tôi. Tôi ăn tối cùng cả nhà. Sau 22 giờ tôi ngồi bên lò sưởi trong phòng chính cùng mọi người — tôi không lên gác, không vào bếp. Khi cậu Khang hét lên lúc 23 giờ 5, tôi là người xem thi thể đầu tiên. Ba mươi năm lột da thú rừng dạy tôi một điều: cái lạnh của xác chết không nói dối. Cô bé đó đã chết ít nhất hai tiếng — lâu hơn nhiều so với cái giờ 22 giờ 40 mà tiếng ghi âm muốn chúng tôi tin. Tôi nói điều đó cho cả nhà nghe, vì đó là sự thật duy nhất tôi chắc chắn đêm nay.",
    "Lọ lá ngón trên kệ bếp là của tôi — tôi dùng bẫy thú dữ quanh nhà, và tôi đếm từng lá như đếm đạn. Tối nay sau khi mọi chuyện xảy ra, tôi đếm lại: lọ ghi 8 lá, chỉ còn 6.",
    "Tôi không giết cô bé. Tôi chỉ là một người cha đã chờ năm năm để nghe một câu nói thật."
   ]
  }
 ],
 "difficulty": "Trung bình",
 "hero": "Ai đã giết\nNguyên trong rừng?",
 "hints": [
  "Tiếng nói lúc mười giờ bốn mươi có chắc là của một người còn sống không?",
  "Ai là người duy nhất ở một mình trong bếp trước bữa tối — và trong căn nhà này, ai dám chắc mình biết rõ từng lá trong lọ của ông Lực?",
  "Bài đăng lúc không giờ cho thấy Nguyên thật sự định làm gì. Vậy ai là người sợ một sự thật mà chính cô ấy cũng mang phần lỗi?"
 ],
 "id": "mua-rung",
 "intro": [
  "Bốn người bạn thân từ thời sinh viên — Khang, Phương Anh, Vũ và Nguyên — hẹn nhau chuyến trekking kỷ niệm 5 năm ngày ra trường, quay lại cánh rừng già nơi họ từng cắm trại hồi sinh viên. Người khởi xướng chuyến đi là Nguyên. Cô chỉ nói một câu: \"Chuyến này, tớ có chuyện muốn nói với tất cả mọi người. Đúng nửa đêm.\"",
  "16 giờ, cả nhóm vào rừng. 18 giờ 30, cơn mưa rừng ập xuống sớm hơn dự báo, suối dâng nhanh, con đường mòn độc đạo bị nước cắt đứt. Ướt sũng và kiệt sức, bốn người gõ cửa căn nhà gỗ của ông Sáu Lực — người thợ săn sống một mình giữa rừng. Ông nhìn bốn người rất lâu, rồi mở cửa: \"Vào đi. Đêm nay rừng không cho ai về đâu.\"",
  "### Những điều ai cũng biết",
  "Căn nhà thợ săn. Phòng chính có lò sưởi; gian bếp ở phía sau; một gác xép là chỗ ngủ nhờ; phòng riêng của ông Lực; hiên nhà và kho củi ở sau nhà. Điện thoại không có sóng. Mưa mỗi lúc một nặng hạt.",
  "Nguyên luôn mang theo bình giữ nhiệt màu hồng, chỉ uống trà gừng, và hầu như không rời nó. Ông Lực giữ trên kệ bếp một lọ thủy tinh dán nhãn viết tay: \"Lá ngón khô — bẫy thú. Chạm vào là chết.\" Cả nhóm đã nghe ông cảnh báo lúc mới vào nhà.",
  "Năm năm trước, trong chuyến cắm trại sinh viên ở chính cánh rừng này, một người bạn trong nhóm tên Hương đã ngã chết ở đường mòn ven vực trong một đêm mưa. Kết luận khi ấy: tai nạn — cô đi một mình trong đêm và trượt chân. Người dẫn đường hôm ấy là A Sáu, con trai ông Lực; anh bị kỷ luật vì \"bỏ mặc đoàn khách\", bỏ làng đi làm gỗ thuê, và chết trong một tai nạn đốn gỗ hai năm sau."
 ],
 "locations": {
  "r1": [
   "Bếp",
   "Hiên nhà",
   "Kho củi",
   "Gác xép"
  ],
  "r2": [
   "Gác xép",
   "Bếp",
   "Phòng ông Lực",
   "Ba lô",
   "Phòng chính"
  ]
 },
 "map": {
  "floors": [
   {
    "name": "Tầng 1",
    "rooms": [
     {
      "loc": "Phòng chính",
      "name": "Phòng chính"
     },
     {
      "loc": "Bếp",
      "name": "Bếp"
     },
     {
      "loc": "Hiên nhà",
      "name": "Hiên nhà"
     },
     {
      "loc": "Kho củi",
      "name": "Kho củi"
     },
     {
      "loc": "Phòng ông Lực",
      "name": "Phòng ông Lực"
     },
     {
      "loc": "Ba lô",
      "name": "Chỗ để ba lô"
     }
    ]
   },
   {
    "name": "Gác xép",
    "rooms": [
     {
      "loc": "Gác xép",
      "name": "Gác xép"
     }
    ]
   }
  ]
 },
 "mapTitle": "Sơ đồ căn nhà thợ săn",
 "minutes": 105,
 "narration": {
  "intro": [
   {
    "pause": 1.2,
    "sfx": "thunder",
    "vfx": "lightning"
   },
   {
    "mood": "slow",
    "say": "Rừng già. Đêm mưa. Bốn người bạn trẻ gõ cửa căn nhà gỗ của một người thợ săn."
   },
   {
    "mood": "slow",
    "say": "Sáu giờ rưỡi tối, mưa ập xuống. Suối dâng, đường mòn bị cắt đứt. Ông Sáu Lực nhìn bốn người rất lâu, rồi mở cửa."
   },
   {
    "say": "Vào đi. Đêm nay rừng không cho ai về đâu."
   },
   {
    "say": "Chín giờ tối, cả nhà ăn tối bên lò sưởi. Chín giờ mười lăm, Nguyên uống trà gừng từ chiếc bình hồng cô luôn mang theo.",
    "sfx": "glass"
   },
   {
    "mood": "tense",
    "say": "Chín giờ hai mươi, cô đứng dậy và nói: đúng không giờ, mọi người sẽ nghe một đoạn ghi âm. Sau đêm nay, không ai trong chúng ta phải giấu gì nữa."
   },
   {
    "mood": "slow",
    "say": "Chín giờ bốn mươi lăm, Nguyên chóng mặt, lên gác xép nằm. Mười giờ bốn mươi, giọng cô vang xuống từ chiếc điện thoại: mọi người ơi, xuống ăn khuya nè. Cả nhà cười."
   },
   {
    "mood": "shock",
    "say": "Mười một giờ năm phút. Khang hét lên trên gác.",
    "sfx": "scream",
    "vfx": "flash"
   },
   {
    "mood": "slow",
    "say": "Nguyên nằm im. Người lạnh ngắt. Tay chân đã bắt đầu cứng. Ông thợ săn xem qua, và nói một câu khiến cả nhà im bặt: cô bé này chết ít nhất hai tiếng rồi."
   },
   {
    "mood": "slow",
    "say": "Suối chưa rút. Công an chỉ vào được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay."
   },
   {
    "mood": "whisper",
    "say": "Và kẻ đó... đang ở trong căn nhà này."
   }
  ],
  "intros": [
   {
    "say": "Bên lò sưởi. Lần lượt từng người: bạn là ai, và đêm nay bạn đã ở đâu, từ tám giờ rưỡi đến mười một giờ năm phút.",
    "sfx": "fireCrackle"
   }
  ],
  "read": [
   {
    "say": "Bây giờ, mỗi người đọc kịch bản của riêng mình. Đừng nói chuyện. Hãy nhớ kỹ các mốc giờ.",
    "sfx": "clockStrike"
   }
  ],
  "reveal": [
   {
    "mood": "calm",
    "say": "Suối đã rút. Ánh sáng đầu tiên lọt qua khe cửa. Đã đến lúc nghe toàn bộ sự thật của đêm mưa này.",
    "sfx": "chime1"
   }
  ],
  "search1": [
   {
    "say": "Đèn dầu được thắp lên. Hãy lục soát căn nhà. Nhớ: mỗi manh mối đều có thể là một lời nói dối bằng vật chứng.",
    "sfx": "whoosh"
   }
  ],
  "search2": [
   {
    "say": "Đã qua nửa đêm. Bài đăng mà Nguyên hẹn giờ... không phải thứ mọi người vẫn sợ. Hãy lục soát tiếp. Sự thật nằm ở những chỗ riêng tư nhất.",
    "sfx": "message"
   }
  ],
  "talk1": [
   {
    "say": "Mưa vẫn chưa ngớt. Hãy nói cho nhau nghe những gì các người đã tìm thấy — và những gì các người đang giấu."
   }
  ],
  "talk2": [
   {
    "say": "Trời sắp sáng. Đây là cơ hội cuối để hỏi nhau. Sau đó, mỗi người trình bày kết luận của mình.",
    "sfx": "clockStrike"
   }
  ],
  "vote": [
   {
    "say": "Đến lúc bỏ phiếu. Ba câu hỏi. Ai đã giết Nguyên?",
    "sfx": "heartbeat"
   }
  ]
 },
 "phases": [
  {
   "ambience": "storm",
   "help": "Nghe quản trò kể lại đêm hôm ấy. Đọc kỹ luật chơi bên dưới.",
   "key": "intro",
   "minutes": 6,
   "name": "Mở màn",
   "narrate": "intro",
   "scene": "Căn nhà gỗ giữa rừng, 23:05"
  },
  {
   "ambience": "clock",
   "help": "Đọc kỹ kịch bản riêng của bạn. Không nói chuyện. Ghi lại các mốc giờ vào sổ tay.",
   "key": "read",
   "minutes": 12,
   "name": "Đọc kịch bản",
   "narrate": "read",
   "scene": "Mỗi người một góc tối",
   "showScript": true
  },
  {
   "ambience": "fire",
   "help": "Lần lượt từng người tự giới thiệu và khai mình ở đâu từ 20:30 đến 23:05. Khi đến lượt, bấm 'Tôi nói xong' để chuyển người.",
   "key": "intros",
   "minutes": 12,
   "name": "Tự giới thiệu và lời khai",
   "narrate": "intros",
   "scene": "Phòng chính, bên lò sưởi",
   "spotlight": {
    "label": "Lời khai",
    "seconds": 120,
    "startAtRemaining": null
   }
  },
  {
   "ambience": "storm",
   "help": "Mỗi người được 2 lượt lục soát. Chọn một địa điểm để rút thẻ trên cùng.",
   "key": "search1",
   "minutes": 15,
   "name": "Điều tra vòng 1",
   "narrate": "search1",
   "reveal": "scene",
   "scene": "Căn nhà gỗ, dưới ánh đèn dầu",
   "search": {
    "ownRoom": true,
    "perPlayer": 2,
    "round": "r1"
   }
  },
  {
   "ambience": "fire",
   "help": "Thảo luận tự do. Bạn có thể nhắn riêng cho một người.",
   "key": "talk1",
   "minutes": 15,
   "name": "Thảo luận 1",
   "narrate": "talk1",
   "scene": "Phòng chính"
  },
  {
   "ambience": "storm",
   "help": "Phòng riêng và ba lô đã mở. Mỗi người 2 lượt, không được lục phòng của chính mình.",
   "key": "search2",
   "minutes": 15,
   "name": "Điều tra vòng 2",
   "narrate": "search2",
   "reveal": "twist",
   "revealStarsAtEnd": true,
   "scene": "Sau nửa đêm",
   "search": {
    "ownRoom": false,
    "perPlayer": 2,
    "round": "r2"
   }
  },
  {
   "ambience": "clock",
   "help": "Thảo luận. Khi còn 5 phút, mỗi người có 1 phút trình bày kết luận. Có thể bấm 'Xin gợi ý' (cần quá nửa bàn đồng ý).",
   "hints": true,
   "key": "talk2",
   "minutes": 15,
   "name": "Thảo luận 2 và kết luận",
   "narrate": "talk2",
   "scene": "Trời sắp sáng",
   "spotlight": {
    "label": "Kết luận",
    "seconds": 60,
    "startAtRemaining": 300
   }
  },
  {
   "ambience": "heart",
   "help": "Điền phiếu kín. Kết quả chỉ mở khi mọi người đã nộp hoặc hết giờ.",
   "key": "vote",
   "minutes": 5,
   "name": "Bỏ phiếu",
   "narrate": "vote",
   "scene": "Bỏ phiếu kín",
   "vote": true
  },
  {
   "ambience": "dawn",
   "final": true,
   "help": "Đáp án, điểm số và câu chuyện thật.",
   "key": "reveal",
   "minutes": 0,
   "name": "Công bố và phục bàn",
   "narrate": "reveal",
   "scene": "Bình minh, suối đã rút"
  }
 ],
 "players": 4,
 "roomOwner": {
  "Phòng ông Lực": "NV4"
 },
 "rules": [
  "Mỗi người chỉ thấy kịch bản của mình. Bạn được nói dối trong phạm vi vai, trừ một điều: không được bịa nội dung một thẻ manh mối đã công khai.",
  "Ai không phải hung thủ thì kịch bản nói rõ điều đó. Hung thủ cũng được báo trong kịch bản của mình.",
  "Thẻ bạn rút được khi lục soát mở cho cả bàn ngay. Thẻ riêng (mã P-) chỉ mình bạn thấy: tự quyết giữ kín, gửi riêng cho một người, hoặc công khai.",
  "Quản trò là máy: tự đọc lời dẫn, đếm giờ, mở vòng, mở thẻ ★ chưa ai tìm thấy khi hết vòng 2, và tính điểm. Khi mọi người bấm 'Sẵn sàng', vòng sẽ kết thúc sớm."
 ],
 "scoring": {
  "culpritBallot": true,
  "innocent": {
   "culprit": 3,
   "motive": 1,
   "time": 1
  },
  "missions": {
   "NV1": [
    {
     "card": "P-K",
     "pts": 2,
     "text": "Giữ kín được chuyện giấy phép lữ hành hết hạn",
     "type": "cardHidden"
    },
    {
     "pts": 1,
     "text": "Khang không bị nhiều phiếu nhất",
     "type": "notTopVoted",
     "who": "NV1"
    }
   ],
   "NV2": [
    {
     "pts": 3,
     "text": "Thoát tội: phiếu chọn Phương Anh ít hơn một người khác",
     "type": "escape",
     "who": "NV2"
    },
    {
     "card": "P-A",
     "noGive": true,
     "pts": 2,
     "text": "Không tự chia sẻ P-A trước khi hết vòng 2",
     "type": "kept",
     "until": "search2"
    },
    {
     "min": 1,
     "pts": 1,
     "text": "Có người khác chọn ông Lực là hung thủ",
     "type": "votedFor",
     "who": "NV4"
    }
   ],
   "NV3": [
    {
     "card": "P-V",
     "pts": 2,
     "text": "Giữ kín được chuyện nhắn tin với người khác",
     "type": "cardHidden"
    },
    {
     "pts": 1,
     "text": "Vũ không bị nhiều phiếu nhất",
     "type": "notTopVoted",
     "who": "NV3"
    }
   ],
   "NV4": [
    {
     "card": "P-L",
     "pts": 2,
     "text": "Tự tay đưa bức ảnh cuối cùng (P-L) ra trước cả bàn trước khi bỏ phiếu",
     "type": "shown"
    },
    {
     "pts": 1,
     "text": "Ông Lực không bị nhiều phiếu nhất",
     "type": "notTopVoted",
     "who": "NV4"
    }
   ]
  }
 },
 "solution": {
  "chain": [
   [
    "Giờ chết 22 giờ 40 là giả",
    "Giọng nói lúc 22 giờ 40 chỉ là ghi âm báo thức (V1-03). Thi thể lúc 23 giờ 05 đã lạnh và bắt đầu cứng (V1-01) — ông Lực, người quen thuộc với xác thú rừng, khẳng định đã chết ít nhất hai tiếng. Nguyên chết trước khoảng 21 giờ 50."
   ],
   [
    "Báo thức được đặt sau khi cô ấy đã chết",
    "Nhật ký điện thoại ghi báo thức được tạo lúc 22 giờ 07 (V2-05). Người duy nhất lên gác trong khoảng đó là Phương Anh, lúc 22 giờ 05 — và cô ấy nói dối rằng Nguyên 'còn trở mình, thở đều'. Vũ lên lúc 22 giờ 20 nhưng chỉ đứng ở thang: chiếc chăn anh mang theo còn nguyên trên bậc thang (V1-04), anh không hề tới gần thi thể."
   ],
   [
    "Cái chết đến từ bình trà",
    "Mẩu lá ngón mắc trong gioăng nắp bình (V2-01). Bình đã bị rửa — trong bình không còn mùi trà nhưng miệng bình còn ướt (V1-02), rổ lọc ở chậu rửa dính lá nghiền (V1-06), cối giã còn vệt xanh (V1-07). Người rửa bình là người đã lên gác lúc 22 giờ 05 và có mặt ở bếp lúc 22 giờ 12, khi Khang nghe tiếng nước chảy."
   ],
   [
    "Thời điểm pha trà khóa chặt vòng nghi phạm",
    "Độc phát sau 30–45 phút (V2-06); Nguyên uống trà 21 giờ 15, vậy trà bị pha trước 21 giờ. Trong khoảng 20 giờ 30–21 giờ: ông Lực ở kho củi chẻ củi (V1-08, Khang nhìn thấy lúc 20 giờ 45); Vũ chỉ vào bếp hai phút lúc 20 giờ 52 lấy nước; Khang ở hiên suốt. Chỉ Phương Anh ở trong bếp một mình đủ lâu — và lọ lá ngón thiếu đúng hai lá (V1-05)."
   ],
   [
    "Chỉ cô ấy dám dùng lá ngón",
    "Sổ thuốc rừng của ông Lực ghi rõ: người không rành lá rừng không dám pha thứ này (V2-06). Phương Anh lớn lên ở vùng núi, bà ngoại là thầy lang, và cô làm ở tiệm thuốc đông y. Cuống lá cắt còn nằm trong túi áo khoác của cô (V2-04)."
   ],
   [
    "Động cơ nằm ở năm năm trước",
    "Tin nhắn trong điện thoại cũ của Hương (V2-02) và bức ảnh cuối cùng ông Lực giữ lại (P-L) cùng chỉ một hướng: đêm Hương chết, điện thoại của Hương nằm trong tay Phương Anh. Nguyên định nói ra điều đó sau đêm nay — và bài đăng 0 giờ (T-01) cho thấy cô ấy định nhận cả phần lỗi của mình, không hề định bêu rếu ai. Phương Anh đã giết bạn thân mình vì một sự vạch trần vốn không hề tồn tại như cô tưởng."
   ],
   [
    "Những người còn lại",
    "Khang sợ chuyện giấy phép — nhưng Nguyên biết và định giúp anh gia hạn; tin nhắn của cô bị anh hiểu lầm. Vũ cãi nhau to nhất và biết mã PIN — nhưng anh không lên tới gác, không rành thuốc, và không có phút nào một mình với bình trà. Ông Lực có lá ngón, có dao, có mối thù — nhưng ông là người vạch ra giờ chết giả, và năm năm qua ông chỉ giữ bằng chứng, chờ một đêm như đêm nay để sự thật tự nó lên tiếng."
   ]
  ],
  "debrief": [
   "Đâu là manh mối bạn đã bỏ qua?",
   "Nếu Phương Anh không rửa bình trà, liệu cô ấy có thoát không?",
   "Nguyên định 'nói hết' — nếu cô ấy nói ngay từ bữa tối thay vì chờ đến nửa đêm, chuyện gì đã khác?"
  ],
  "epilogue": [
   {
    "mood": "calm",
    "say": "Ông Lực đặt hộp thiếc lên bàn. \"Năm năm tôi chờ nghe một câu thật.\" Ông nhìn Phương Anh rất lâu, rồi quay đi nhóm lại lò sưởi. Sáng nay, khi nước suối rút, ông sẽ là người dẫn công an vào rừng — và lần này, câu chuyện về con trai ông sẽ được kể lại từ đầu.",
    "who": "NV4"
   },
   {
    "mood": "calm",
    "say": "Khang ngồi nhìn tấm bản đồ ướt nhẹp trên bàn. Chuyến đi không phép, người bạn đã chết, và sự thật năm năm trước — anh biết từ nay mình không còn là trưởng nhóm của bất cứ điều gì nữa. Nhưng lần đầu tiên sau năm năm, anh không phải giấu thêm một chuyện nào.",
    "who": "NV1"
   },
   {
    "mood": "calm",
    "say": "Vũ cầm chiếc chăn chưa từng được đắp, gấp lại, đặt lên bậc thang gác. \"Giá mà lúc mười giờ hai mươi tao leo lên hẳn.\" Không ai trả lời anh. Có những cái giá mà chỉ người ở lại mới phải trả.",
    "who": "NV3"
   },
   {
    "mood": "slow",
    "say": "Phương Anh ngồi im bên lò sưởi, hai tay ôm cốc nước đã nguội. Năm năm trước cô giấu một chiếc điện thoại. Đêm nay cô giấu một cái chết. Khi ông Lực hỏi cô có muốn nói gì với mẹ Hương không, cô khóc và nói câu đầu tiên thật lòng của cả đêm: \"Cháu xin lỗi.\"",
    "who": "NV2"
   }
  ],
  "summary": "Hung thủ là Lê Phương Anh. Cô pha lá ngón vào bình trà gừng của Nguyên khoảng 20 giờ 45, khi phụ bếp một mình trong bếp. Nguyên uống trà lúc 21 giờ 15, chết lặng lẽ trên gác xép khoảng 21 giờ 50. Lúc 22 giờ 07, Phương Anh lên gác, đặt báo thức ghi âm để giả giờ chết thành 22 giờ 40, và rửa sạch bình trà. Động cơ: năm năm trước, chính trò đùa giấu điện thoại của cô đã khiến Hương đi vào đêm mưa và chết; Nguyên vừa tìm lại được chiếc điện thoại cũ của Hương, và đêm nay cô ấy định nói ra tất cả."
 },
 "tagline": "Mưa như trút, suối dâng cắt đứt đường về. Bốn người bạn trẻ, một người thợ săn già — và một người không còn sống để đón nửa đêm.",
 "title": "Đêm Mưa Trong Rừng",
 "variantOf": {
  "MRVIP1": "khang",
  "MRVIP2": "vu",
  "MRVIP3": "luc"
 },
 "variants": {
  "khang": {
   "ballot": {
    "culprit": {
     "answer": "NV1",
     "label": "Ai đã giết Nguyên?"
    },
    "motive": {
     "answer": "giayphep",
     "label": "Vì sao hung thủ ra tay?",
     "options": [
      {
       "id": "giayphep",
       "text": "Để bịt đầu mối chuyện giấy phép lữ hành hết hạn"
      },
      {
       "id": "huong",
       "text": "Để chôn vùi sự thật về cái chết của Hương năm năm trước"
      },
      {
       "id": "tinhcam",
       "text": "Vì ghen tuông, mâu thuẫn tình cảm"
      },
      {
       "id": "tien",
       "text": "Để chiếm số tiền Nguyên mang theo"
      }
     ],
     "scoreText": "Đúng động cơ",
     "short": "Động cơ"
    },
    "time": {
     "answer": "s1",
     "label": "Nguyên chết vào khoảng thời gian nào?",
     "options": [
      {
       "id": "s1",
       "text": "Trước mười giờ tối (khoảng chín giờ năm mươi lăm)"
      },
      {
       "id": "s2",
       "text": "Khoảng mười giờ bốn mươi tối"
      },
      {
       "id": "s3",
       "text": "Sau mười một giờ tối"
      }
     ],
     "scoreText": "Đúng giờ chết thật",
     "short": "Giờ chết"
    }
   },
   "cards": {
    "private": [
     {
      "gm": "Bí mật của Khang. Thật ra Nguyên định giúp anh gia hạn — anh hiểu lầm tin nhắn.",
      "id": "P-K",
      "kind": "Bí mật",
      "owner": "NV1",
      "text": "Giấy phép lữ hành của công ty Đường Mòn Xanh, hết hạn từ tháng trước. Kèm ảnh chụp tin nhắn của Nguyên gửi bạn tuần trước: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\"",
      "title": "Giấy phép đã hết hạn"
     },
     {
      "gm": "Bằng chứng động cơ của hung thủ, nằm ngay trong tay hung thủ.",
      "id": "P-A",
      "kind": "Bí mật",
      "owner": "NV2",
      "text": "Ảnh chụp màn hình Nguyên gửi bạn tuần trước: tin nhắn của chính bạn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết — \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — kèm dòng của Nguyên: \"Cậu còn nhớ cái này không?\"",
      "title": "Ảnh chụp màn hình từ Nguyên"
     },
     {
      "gm": "Bí mật của Vũ. Nguyên biết nhưng chọn im lặng; cô không định vạch trần anh.",
      "id": "P-V",
      "kind": "Bí mật",
      "owner": "NV3",
      "text": "Ảnh chụp đoạn nhắn tin qua lại của bạn với một người con gái khác trong ba tháng gần đây. Nguyên đã biết chuyện này từ tuần trước — và không nói gì cả.",
      "title": "Đoạn nhắn tin riêng"
     },
     {
      "gm": "Bằng chứng ông Lực giữ năm năm: đêm đó điện thoại của Hương nằm trong tay Phương Anh. Trong bản này nó là manh mối nhiễu hướng về Phương Anh — cô vô tội trong vụ giết Nguyên.",
      "id": "P-L",
      "kind": "Bí mật",
      "owner": "NV4",
      "text": "Bức ảnh rửa ra từ thẻ nhớ của chiếc máy ảnh hỏng của Hương: chụp cả nhóm lúc 20 giờ 58, đêm năm năm trước. Trong ảnh, Phương Anh đang cầm điện thoại của Hương và cười, còn Hương đang quay đi tìm gì đó trong ba lô của mình.",
      "title": "Bức ảnh cuối cùng"
     }
    ],
    "r1": [
     {
      "gm": "Lọ lá ngón không hề bị đụng vào trong bản này. Cái chết không đến từ lá ngón của ông Lực.",
      "id": "V1-05",
      "kind": "Then chốt",
      "loc": "Bếp",
      "star": false,
      "text": "Lọ thủy tinh trên kệ bếp, nhãn viết tay của ông Lực: \"Lá ngón khô — bẫy thú — 8 lá\". Cả bàn cùng đếm lại: trong lọ còn đủ 8 lá, nguyên vẹn.",
      "title": "Lọ lá ngón"
     },
     {
      "gm": "Bằng chứng phủ định: không có việc rửa bình hay đổ bã lá nào diễn ra trong bếp đêm nay.",
      "id": "V1-06",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Chậu rửa bát sạch sẽ. Chiếc rổ lọc nhỏ treo trên móc, khô ráo, không dính mẩu lá hay bã gì — đêm nay chưa ai dùng tới nó.",
      "title": "Rổ lọc ở chậu rửa"
     },
     {
      "gm": "Củ ấu tàu được giã trong cối này trước khi pha vào bình trà. Hung thủ rửa cối nhưng không hết xơ củ.",
      "id": "V1-07",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Cối giã của ông Lực vừa được rửa, nhưng trong kẽ cối còn sót sợi xơ màu nâu sẫm và mùi ngai ngái đắng — không phải lá xanh, mà là củ gì đó vừa bị giã nát trong đêm nay.",
      "title": "Cối giã"
     },
     {
      "gm": "Củng cố lời khai của ông Lực: lúc trà bị pha, ông ở kho củi, Khang nhìn thấy từ hiên.",
      "id": "V1-08",
      "kind": "Hỗ trợ",
      "loc": "Kho củi",
      "star": false,
      "text": "Một đống củi vừa chẻ, mặt gỗ còn sáng và ẩm hơi mưa, xếp ngay ngắn cạnh vách kho. Đây là công việc của ít nhất mười lăm phút, quanh khoảng 20 giờ 45.",
      "title": "Củi mới chẻ"
     },
     {
      "gm": "Mở ra quá khứ của ông Lực và chiếc máy ảnh chứa thẻ P-L.",
      "id": "V1-09",
      "kind": "Bí mật",
      "loc": "Kho củi",
      "star": true,
      "text": "Trong góc kho củi, một hộp thiếc bọc khăn vải: một chiếc máy ảnh hỏng và một chiếc vòng tay nữ đã đứt, được giữ gìn cẩn thận suốt năm năm. Ông Lực nói khẽ: \"Của con bé Hương. Tôi nhặt được đêm đó.\"",
      "title": "Hộp thiếc của ông Lực"
     },
     {
      "gm": "Nguyên định tự nhận phần lỗi của mình — gợi ý bài đăng 0 giờ không phải lời vạch trần.",
      "id": "V1-10",
      "kind": "Động cơ",
      "loc": "Gác xép",
      "star": false,
      "text": "Cuốn sổ tay dưới gối của Nguyên. Trang cuối chỉ viết một dòng: \"0 giờ. Nói hết. Cả phần của mình.\"",
      "title": "Sổ tay của Nguyên"
     },
     {
      "gm": "Vệt củ ấu tàu trên găng tay người dẫn đường — anh ta nói chiều nay đeo găng để khuân đồ, nhưng vệt nâu chỉ ở hai ngón tay kẹp củ.",
      "id": "V1-11",
      "kind": "Hỗ trợ",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Đôi găng tay vải của Khang vắt trên lan can hiên, ngón cái và ngón trỏ tay phải dính vệt nâu sẫm đã khô, giặt không ra — như vết nhựa củ rừng.",
      "title": "Đôi găng tay của Khang"
     },
     {
      "gm": "Thẻ nhiễu, chỉ giải thích vì sao cả nhà dùng nến và đèn dầu.",
      "id": "V1-12",
      "kind": "Nhiễu",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Chiếc đèn pin của nhóm treo ở hiên đã hết pin từ lúc vào rừng. Cạnh đó là bó đuốc dầu của ông Lực, còn mới.",
      "title": "Đèn pin của nhóm"
     }
    ],
    "r2": [
     {
      "gm": "Bằng chứng vật chất: chất độc dạng củ được pha ngay trong bình của nạn nhân.",
      "id": "V2-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": true,
      "text": "Tháo nắp bình giữ nhiệt ra xem kỹ: trong rãnh gioăng cao su còn mắc một mẩu xơ củ màu nâu sẫm, đã ngấm nước trà — không phải lá, là củ rừng bị giã.",
      "title": "Gioăng nắp bình giữ nhiệt"
     },
     {
      "gm": "Chiếc điện thoại mẹ Hương đưa cho Nguyên. Người gửi tin nhắn trêu đùa đó là Phương Anh — xem P-A.",
      "id": "V2-02",
      "kind": "Then chốt",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong túi khóa kéo của ba lô Nguyên: một chiếc điện thoại cũ bọc khăn, kèm tờ giấy in ảnh chụp màn hình một đoạn tin nhắn từ năm năm trước. Tin nhắn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết: \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — và câu trả lời của Hương: \"Đùa ác thế. Tao ra ngoài tìm đây.\"",
      "title": "Điện thoại cũ của Hương"
     },
     {
      "gm": "Ông Lực chờ sự thật, không trả thù. Loại ông khỏi diện hung thủ về động cơ.",
      "id": "V2-03",
      "kind": "Động cơ",
      "loc": "Phòng ông Lực",
      "star": false,
      "text": "Trong ngăn kéo bàn của ông Lực: quyết định kỷ luật A Sáu từ năm năm trước, và một lá thư ông viết cho mẹ Hương chưa bao giờ gửi: \"Tôi không tin con trai tôi bỏ mặc cháu. Nhưng tôi không có bằng chứng.\"",
      "title": "Giấy tờ của ông Lực"
     },
     {
      "gm": "Hung khí còn giữ trong người hung thủ. Khang nhặt củ này ở chỗ nghỉ bên suối lúc 16:40 — Phương Anh đã nhìn thấy.",
      "id": "V2-04",
      "kind": "Then chốt",
      "loc": "Bếp",
      "star": true,
      "text": "Chiếc túi đựng bản đồ Khang luôn đeo bên hông, tối nay treo ở móc cạnh cửa bếp. Trong ngăn phụ: một mẩu củ màu nâu sẫm gói trong lá rừng, còn tươi vết cắt. Phương Anh nhìn là nhận ra ngay: củ ấu tàu — thứ củ dại ăn một miếng là tê liệt toàn thân.",
      "title": "Túi đựng bản đồ của Khang"
     },
     {
      "gm": "Hai khóa: báo thức không phải của hung thủ; và Nguyên đã hủy ý định trình báo từ chiều — Khang giết người vì một mối đe dọa không còn tồn tại.",
      "id": "V2-05",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": true,
      "text": "Kiểm tra kỹ điện thoại của Nguyên: báo thức 22 giờ 40 được tạo lúc 21 giờ 32 — chính Nguyên đặt trước cả bàn lúc ăn tối, như trò đùa mọi khi. Trong thư mục nháp có một bản \"Đơn trình báo hoạt động lữ hành không phép\" kèm ảnh chụp giấy phép hết hạn của Khang — nhưng bản nháp đã bị xóa lúc 17 giờ 20, kèm ghi chú cô gõ dở: \"Thôi. Giúp anh Khang làm lại giấy tờ vậy.\"",
      "title": "Nhật ký điện thoại của Nguyên"
     },
     {
      "gm": "Chỉ người dẫn đường chuyên nghiệp mới nhận mặt và dám dùng củ ấu tàu: Khang.",
      "id": "V2-06",
      "kind": "Hỗ trợ",
      "loc": "Phòng chính",
      "star": false,
      "text": "Cuốn sổ tay ghi chép thuốc rừng của ông Lực để trên kệ cạnh lò sưởi. Trang về củ ấu tàu ghi: \"Ngâm nước nóng phát độc rất nhanh, hai mươi đến ba mươi phút. Dấu hiệu đầu tiên: tê đầu lưỡi. Củ mọc lẫn trong đám củ dại ven suối — chỉ người đi rừng lâu năm mới nhận ra.\"",
      "title": "Sổ thuốc rừng của ông Lực"
     },
     {
      "gm": "Bí mật của Vũ — động cơ giả. Xem P-V.",
      "id": "V2-07",
      "kind": "Bí mật",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong ba lô của Vũ có một chiếc điện thoại phụ. Màn hình còn sáng thông báo tin nhắn chưa đọc từ một cái tên con gái lạ, với dòng cuối: \"Anh bảo tuần này anh đi công tác mà?\"",
      "title": "Điện thoại phụ của Vũ"
     }
    ],
    "scene": [
     {
      "gm": "Giờ chết thật khoảng 21:55. Tiếng báo thức 22:40 là do chính Nguyên đặt — mốc giả khiến cả nhà tưởng cô còn sống.",
      "id": "V1-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Nguyên nằm im trên tấm nệm gác xép, mặt hướng vào vách. Người đã lạnh, tay chân bắt đầu cứng. Ông Lực xem qua rồi nói chắc chắn: chết ít nhất một tiếng rưỡi, hai tiếng — tức là quanh khoảng mười giờ kém, không thể là mười giờ bốn mươi.",
      "title": "Thi thể trên gác xép"
     },
     {
      "gm": "Dấu hiệu đầu tiên của củ ấu tàu: tê đầu lưỡi. Bình không bị rửa trong bản này — hung thủ không nghĩ tới việc xóa dấu vết trong bình.",
      "id": "V1-02",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Bình giữ nhiệt của Nguyên nằm cạnh thi thể, trong bình còn lưng chén trà gừng đã nguội. Phương Anh nhúng đầu ngón tay chấm thử: đầu lưỡi tê rần ngay tức khắc. Cô nói khẽ: \"Trong trà có thứ gì đó. Không phải vị gừng.\"",
      "title": "Bình giữ nhiệt màu hồng"
     },
     {
      "gm": "Khác với lời đồn: báo thức này do chính Nguyên đặt lúc 21:32 trước cả bàn (xem V2-05). Bài đăng hẹn giờ là thẻ twist T-01.",
      "id": "V1-03",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Điện thoại của Nguyên đặt úp cạnh gối. Báo thức 22 giờ 40 phát đoạn ghi âm giọng cô — trò đùa cô hay dùng với cả nhóm. Có một bài đăng được hẹn giờ lúc 0 giờ, chưa đăng.",
      "title": "Điện thoại của Nguyên"
     },
     {
      "gm": "Chứng minh Vũ không tới gần thi thể trong chuyến lên gác 22:20.",
      "id": "V1-04",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Chiếc chăn Vũ mang lên lúc 22 giờ 20 vẫn nằm nguyên trên bậc thang gác, gấp ngay ngắn. Không ai đắp cho cô ấy — và không ai tới gần cô ấy sau thời điểm đó.",
      "title": "Chiếc chăn trên bậc thang"
     }
    ],
    "twist": [
     {
      "gm": "Đòn bẻ hiểu lầm: nạn nhân không hề định vạch trần ai. Động cơ 'bịt miệng kẻ sắp tố cáo' sụp đổ — trừ với người mà sự thật nào cũng là án tử cho danh dự.",
      "id": "T-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Vũ mở khóa điện thoại của Nguyên. Bài đăng hẹn giờ không phải lời vạch trần. Đó là một video cô quay sẵn: cô xin lỗi mẹ Hương, nói đêm nay cô sẽ kể hết cho bạn bè nghe, và ngày mai cô sẽ tự ra cơ quan công an nhận phần lỗi của mình trong cái chết của Hương — phần lỗi mà đến giờ không ai trong nhóm biết cô mang theo. Cô không hề định tố cáo hay bêu rếu bất kỳ ai.",
      "title": "Bài đăng lúc 0 giờ"
     }
    ]
   },
   "characters": [
    {
     "age": 27,
     "color": "#3e6da8",
     "culprit": true,
     "gender": "nam",
     "id": "NV1",
     "look": "Áo mưa vàng, lúc nào cũng cầm bản đồ",
     "missionsText": [
      "Thoát tội: cuối ván, số phiếu chọn bạn là hung thủ ít hơn một người khác (+3 điểm).",
      "Giữ kín chuyện giấy phép lữ hành đã hết hạn. Thẻ P-K đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
      "Có ít nhất một người khác chọn Phương Anh là hung thủ (+1 điểm)."
     ],
     "name": "Trần Minh Khang",
     "role": "Trưởng nhóm, chủ công ty trekking Đường Mòn Xanh",
     "room": "Phòng chính",
     "short": "Khang",
     "story": [
      "Tôi là Trần Minh Khang. Năm năm trước tôi là lớp trưởng; bây giờ tôi là người tổ chức chuyến đi này — ít nhất là trên danh nghĩa. Công ty trekking của tôi, Đường Mòn Xanh, nghe thì oách, thực ra đang chết dần: tour ít, nợ tiền thuê xe hai tháng, và tệ nhất — giấy phép lữ hành của tôi đã hết hạn từ tháng trước mà chưa gia hạn được vì thiếu giấy chứng nhận an toàn. Chuyến đi này, nói cho đúng, không có phép. Nếu có chuyện gì xảy ra trong rừng đêm nay, tôi là người đầu tiên phải chịu trách nhiệm.",
      "Tuần trước, Nguyên nhắn cho tôi đúng một dòng: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\" Tôi đã mất ngủ ba đêm vì dòng tin ấy. Nếu cô ấy phơi bày chuyện giấy phép trước cả nhóm — và tệ hơn, nếu cô ấy đã chụp lại giấy phép và gửi trình báo — tôi mất công ty, mất nghề, và có thể phải chịu trách nhiệm hình sự vì tổ chức tour không phép. Tôi không biết cô ấy đã xóa bản nháp trình báo từ chiều nay. Tôi không bao giờ hỏi.",
      "Chiều nay, lúc 16 giờ 40, cả nhóm nghỉ ở bờ suối. Tôi đi dọc bờ nhặt ít củ đắng ngâm rượu như mọi chuyến — và tôi nhận ra đám củ ấu tàu mọc lẫn bên tảng đá. Tôi đã đào hai củ, gói vào lá, cất trong túi bản đồ. Lúc đó tôi tự nhủ là để ngâm rượu thuốc. Nhưng thật ra, từ lúc đọc tin nhắn của Nguyên, ý nghĩ đó đã nằm sẵn trong đầu tôi rồi.",
      "Tối nay, 20 giờ 40, tôi vào bếp lấy nước giúp ông Lực. Bình trà gừng màu hồng của Nguyên để trên bàn bếp — cô ấy đang thay đồ khô, bình để quên như mọi lần vô tâm của cô ấy. Ông Lực vừa ra kho củi. Tôi chỉ có vài phút. Tôi lấy một củ ấu tàu trong túi bản đồ, giã nát trong cối của ông Lực, vắt lấy nước cốt pha vào bình trà, rồi rửa cối qua loa. Tay tôi run đến mức làm đổ một ít ra găng.",
      "21 giờ, cả nhà ăn tối. 21 giờ 15, Nguyên uống trà từ bình hồng như mọi khi. 21 giờ 20, cô nói: \"Đúng 0 giờ, mọi người sẽ nghe một đoạn ghi âm. Sau đêm nay, không ai trong chúng ta phải giấu gì nữa.\" Tôi nghe mà lạnh sống lưng. 21 giờ 32, cô đặt báo thức 22 giờ 40 bằng đoạn ghi âm giọng mình để trêu cả nhà — trò đùa mọi khi của cô. Tôi không ngờ chính cái báo thức đó lại che cho tôi: khi nó vang lên, ai cũng tin cô còn sống.",
      "21 giờ 45, Nguyên chóng mặt, nói mệt, lên gác xép nằm. Củ ấu tàu trong trà nóng phát nhanh — tôi biết cô ấy sẽ chết lặng lẽ trước 22 giờ. 22 giờ 15, tôi nói với cả nhà là lên xem cô ấy thế nào. Cô ấy đã chết, người bắt đầu lạnh. Tôi quay xuống, nói dối không chớp mắt: \"Nó ngủ rồi. Còn trở mình, ngáy khẽ nữa.\" 22 giờ 20, Vũ cầm chăn lên thang, gọi hai tiếng rồi để chăn lại trên bậc thang — cậu ta không lên tới nơi. 22 giờ 40, tiếng ghi âm của Nguyên vang lên, cả nhà cười. Tôi cũng cười.",
      "23 giờ 5, mưa ngớt. Tôi là người đề nghị lên gác \"nói chuyện trước nửa đêm\". Cô ấy nằm im. Tôi hét lên như thể tôi không biết gì. Tôi đã giết cô ấy — người bạn đã định giúp tôi làm lại giấy tờ — vì một bản trình báo không còn tồn tại."
     ]
    },
    {
     "age": 25,
     "color": "#7a4f9d",
     "gender": "nữ",
     "id": "NV2",
     "look": "Áo len xám, nói năng nhỏ nhẹ",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín tin nhắn năm năm trước: đừng tự chia sẻ thẻ P-A cho ai trước khi hết vòng điều tra 2, và đừng để nó bị công khai (+2 điểm).",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Lê Phương Anh",
     "role": "Bạn thân của Nguyên từ nhỏ, nhân viên tiệm thuốc đông y",
     "room": "Phòng chính",
     "short": "Phương Anh",
     "story": [
      "Tôi là Lê Phương Anh. Người ta nói tôi hiền. Tôi làm ở tiệm thuốc đông y của gia đình — thực ra tôi lớn lên ở vùng núi, bà ngoại tôi là thầy lang; tôi nhận mặt được từng lá thuốc và từng lá độc trong rừng này trước khi biết đọc chữ.",
      "Tôi và Nguyên là bạn thân từ năm mười tuổi. Năm năm trước, trong chuyến cắm trại sinh viên, Hương — cô bạn ồn ào nhất nhóm — mất trong đêm mưa ở chính cánh rừng này. Tôi mang một bí mật về đêm đó suốt năm năm, và tuần trước Nguyên tìm lại được chiếc điện thoại cũ của Hương. Cô ấy gửi tôi một ảnh chụp màn hình kèm dòng: \"Cậu còn nhớ cái này không? Đêm đó tớ sẽ nói hết. Cả phần của tớ nữa.\" Tôi đã sợ hãi cả tuần. Nhưng tôi không giết cô ấy. Đêm nay tôi chỉ là một người bạn thân đang giấu một tội lỗi cũ.",
      "Chiều nay, 16 giờ 40, lúc cả nhóm nghỉ bên suối, tôi thấy Khang đào mấy củ nâu sẫm bên tảng đá, gói vào lá cất đi. Tôi hỏi, anh ấy cười: \"Củ đắng, ngâm rượu thuốc cho bố anh.\" Tôi nhận ra đó không hẳn là củ đắng thường — nhưng tôi không nghĩ gì thêm. Dân đi rừng ai chẳng nhặt củ.",
      "Tối nay: 20 giờ 35 đến 20 giờ 55, tôi phụ ông Lực nấu ăn trong bếp — thái rau, đun nước. Bình trà gừng của Nguyên để trên bàn bếp suốt lúc đó; khoảng 20 giờ 40, Khang vào bếp lấy nước giúp ông Lực, đứng cạnh bàn bếp một lúc. 20 giờ 52, Vũ vào lấy chai nước rồi ra ngay. Ông Lực ra kho củi từ 20 giờ 45 — qua cửa sổ bếp tôi thấy ông chẻ củi ở đó ít nhất mười phút, Khang ở hiên cũng nhìn thấy.",
      "21 giờ, cả nhà ăn tối ở phòng chính. 21 giờ 15, Nguyên uống trà gừng từ bình hồng của cô như mọi khi. 21 giờ 20, cô nói: \"Đúng 0 giờ, mọi người sẽ nghe một đoạn ghi âm. Sau đêm nay, không ai trong chúng ta phải giấu gì nữa.\" 21 giờ 32, cô đặt báo thức 22 giờ 40 phát đoạn ghi âm giọng mình để trêu cả nhà — trò đùa cô hay làm. 21 giờ 45, cô chóng mặt, nói mệt, lên gác nằm.",
      "22 giờ 15, Khang lên gác xem cô ấy, xuống nói: \"Nó ngủ rồi, còn trở mình, ngáy khẽ.\" 22 giờ 20, Vũ cầm chăn lên thang, gọi \"Nguyên ơi\" không ai trả lời; cậu ta để chăn lại trên bậc thang rồi xuống. 22 giờ 40, giọng Nguyên từ điện thoại vang lên trên gác, cả nhà cười ồ. Tôi cũng thở phào — tôi tưởng cô ấy còn sống, còn trêu mọi người được.",
      "23 giờ 5, Khang lên gác rồi hét lên. Tôi chạy lên thứ ba. Cô ấy đã lạnh. Tôi chấm đầu ngón tay vào chén trà còn lại trong bình của cô — đầu lưỡi tôi tê rần. Tôi biết thứ vị đó. Nhưng tôi không dám nói ngay, vì nói ra nghĩa là thừa nhận tôi rành độc dược hơn bất kỳ ai trong căn nhà này.",
      "Tôi không giết Nguyên. Nhưng tôi biết rõ hơn ai hết: thứ trong bình trà của cô ấy là củ ấu tàu — và chiều nay tôi đã thấy tận mắt người đào nó."
     ]
    },
    {
     "age": 26,
     "color": "#3f7d4e",
     "gender": "nam",
     "id": "NV3",
     "look": "Áo thun đen, tay lúc nào cũng nghịch điện thoại",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín chuyện nhắn tin với người khác. Thẻ P-V đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Nguyễn Tuấn Vũ",
     "role": "Bạn trai của Nguyên, kỹ sư phần mềm",
     "room": "Phòng chính",
     "short": "Vũ",
     "story": [
      "Tôi là Nguyễn Tuấn Vũ, bạn trai của Nguyên được hai năm. Tối nay tôi là người trông giống hung thủ nhất, và tôi biết điều đó: lúc 19 giờ 45 ngoài hiên, tôi cãi nhau to tiếng với Nguyên vì cái \"bất ngờ lúc nửa đêm\" của cô ấy. Tôi gằn: \"Em định phá nát cả nhóm này à?\" — cả nhà đều nghe. Tôi cãi không phải vì tôi biết cô ấy định nói gì. Tôi cãi vì tôi sợ: ba tháng nay tôi nhắn tin qua lại với một người khác. Nguyên chưa biết — tôi tưởng thế. Nếu \"nói hết\" của cô ấy gồm cả chuyện này, tôi xong.",
      "Sự thật là cô ấy biết từ tuần trước. Cô ấy không nói gì. Điều đó làm tôi còn sợ hơn.",
      "Tối nay: 20 giờ 52, tôi vào bếp lấy chai nước. Khang đang đứng ở bàn bếp, rửa vội một cái cốc, giật mình khi thấy tôi — anh ấy nói đang pha nước uống. Phương Anh ở bếp lò. Tôi lấy nước rồi ra, không để ý gì thêm. 21 giờ, ăn tối. Nguyên uống trà, đặt báo thức trêu cả nhà lúc 21 giờ 32, nói câu \"đúng 0 giờ\" quái quỷ đó, rồi 21 giờ 45 lên gác nằm vì chóng mặt.",
      "22 giờ 15, Khang lên gác xem cô ấy, xuống nói cô ấy ngủ rồi, \"còn trở mình, ngáy khẽ\". 22 giờ 20, tôi cầm chăn lên thang gác, gọi \"Nguyên ơi, đắp chăn này\". Không tiếng trả lời. Tôi đã định leo lên hẳn, nhưng lại thôi — tôi sợ cô ấy còn giận chuyện cãi nhau. Tôi để chăn trên bậc thang rồi xuống. Sau này tôi mới hiểu cái chăn chưa từng được đắp ấy nói lên điều gì: tôi chưa hề tới gần cô ấy.",
      "Tôi biết mã PIN điện thoại của Nguyên — 2408 — vì cô ấy chẳng giấu tôi điều gì bao giờ. Tôi cũng biết cô ấy hẹn giờ một bài đăng lúc 0 giờ. 22 giờ 40, nghe giọng cô ấy từ gác vọng xuống, tôi đã thở phào: cô ấy còn sống, còn trêu cả nhà được. Tôi đã sai.",
      "23 giờ 5, Khang lên gác rồi hét lên. Tôi là người thứ hai chạy lên. Tôi không giết Nguyên. Tôi chỉ là một thằng bạn trai tồi đang sợ mất cô ấy — theo cách khác hẳn."
     ]
    },
    {
     "age": 58,
     "color": "#8a6d3b",
     "gender": "nam",
     "id": "NV4",
     "look": "Áo vải thô bạc màu, ít nói, mắt rất tinh",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết cô bé (+3 điểm).",
      "Tự tay đưa bức ảnh cuối cùng trong máy ảnh của Hương (thẻ P-L) ra cho cả bàn xem trước khi bỏ phiếu (+2 điểm).",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Sáu Lực",
     "role": "Thợ săn, chủ căn nhà gỗ giữa rừng",
     "room": "Phòng ông Lực",
     "short": "Ông Lực",
     "story": [
      "Tôi là Sáu Lực. Tôi ở căn nhà này từ khi vợ tôi mất, sống bằng nghề săn và hái thuốc rừng. Người ta trong vùng gọi tôi là \"ông Lực khó tính\". Tôi không khó tính. Tôi chỉ không còn gì để nói với người đời nữa.",
      "Năm năm trước, con trai tôi, A Sáu, dẫn một đoàn sinh viên đi rừng — chính là bốn đứa này, thêm một đứa con gái nữa tên Hương. Đêm mưa, con bé ngã xuống khe chết. Đoàn sinh viên khai con bé tự đi một mình. Công ty tour kỷ luật con tôi vì \"bỏ mặc khách\", dân làng nhìn nó như đứa làm chết người. Nó bỏ làng đi làm gỗ thuê, và hai năm sau chết trong một vụ tai nạn đốn gỗ ở rừng khác. Tôi chôn nó sau nhà, cạnh mẹ nó.",
      "Tôi chưa bao giờ tin câu chuyện \"con bé tự đi một mình\". Đêm đó, chính tôi là người xuống khe đưa xác con bé lên. Trong ba lô của nó có chiếc máy ảnh hỏng mà nó nhặt được ở gần đường mòn, chắc của đoàn sinh viên đánh rơi. Tôi giữ chiếc máy ảnh và chiếc vòng tay đứt của con bé trong hộp thiếc ở kho củi suốt năm năm, không biết để làm gì. Tối nay, khi bốn đứa nó gõ cửa xin trú mưa, tôi nhận ra chúng ngay từ cái nhìn đầu tiên. Tôi mở cửa. Tôi muốn nghe chúng nói chuyện với nhau một đêm. Tôi muốn biết sự thật trước khi tôi chết.",
      "Nhưng tôi không giết ai. Tối nay: tôi nấu ăn trong bếp đến 20 giờ 40, rồi ra kho củi chẻ thêm củi đến gần 21 giờ — cậu Khang ngồi ở hiên, nó thấy tôi; cô Phương Anh trong bếp cũng thấy. Tôi ăn tối cùng cả nhà. Sau 22 giờ tôi ngồi bên lò sưởi trong phòng chính cùng mọi người — tôi không lên gác. Khi cậu Khang hét lên lúc 23 giờ 5, tôi là người xem thi thể đầu tiên. Ba mươi năm lột da thú rừng dạy tôi một điều: cái lạnh của xác chết không nói dối. Cô bé đó đã chết ít nhất một tiếng rưỡi, hai tiếng — lâu hơn nhiều so với cái giờ 22 giờ 40 mà tiếng ghi âm muốn chúng tôi tin. Tôi nói điều đó cho cả nhà nghe, vì đó là sự thật duy nhất tôi chắc chắn đêm nay.",
      "Lọ lá ngón trên kệ bếp là của tôi — tôi đếm từng lá như đếm đạn. Tối nay sau khi mọi chuyện xảy ra, tôi đếm lại: vẫn đủ 8 lá. Đêm nay không ai chết vì lá của tôi. Nhưng tôi biết củ ấu tàu khi ngửi thấy mùi ngai ngái trong bếp — thứ đó chỉ người đi rừng lâu năm mới nhận mặt được giữa đám củ dại ven suối.",
      "Tôi không giết cô bé. Tôi chỉ là một người cha đã chờ năm năm để nghe một câu nói thật."
     ]
    }
   ],
   "hints": [
    "Tiếng nói lúc mười giờ bốn mươi có chắc là của một người còn sống không — và ai là người khẳng định đã nghe cô ấy ngáy lúc mười giờ mười lăm?",
    "Lọ lá ngón còn nguyên tám lá. Vậy cái chết đến từ thứ gì khác — thứ mà chỉ người đi rừng lâu năm mới nhận mặt được ven suối?",
    "Bản nháp trong điện thoại của Nguyên cho thấy cô ấy thật sự định làm gì với chuyện giấy phép. Ai đã không bao giờ hỏi cô ấy câu đó?"
   ],
   "scoring": {
    "culpritBallot": true,
    "innocent": {
     "culprit": 3,
     "motive": 1,
     "time": 1
    },
    "missions": {
     "NV1": [
      {
       "pts": 3,
       "text": "Thoát tội: phiếu chọn Khang ít hơn một người khác",
       "type": "escape",
       "who": "NV1"
      },
      {
       "card": "P-K",
       "pts": 2,
       "text": "Giữ kín được chuyện giấy phép lữ hành hết hạn",
       "type": "cardHidden"
      },
      {
       "min": 1,
       "pts": 1,
       "text": "Có người khác chọn Phương Anh là hung thủ",
       "type": "votedFor",
       "who": "NV2"
      }
     ],
     "NV2": [
      {
       "card": "P-A",
       "noGive": true,
       "pts": 2,
       "text": "Không tự chia sẻ P-A trước khi hết vòng 2",
       "type": "kept",
       "until": "search2"
      },
      {
       "pts": 1,
       "text": "Phương Anh không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV2"
      }
     ],
     "NV3": [
      {
       "card": "P-V",
       "pts": 2,
       "text": "Giữ kín được chuyện nhắn tin với người khác",
       "type": "cardHidden"
      },
      {
       "pts": 1,
       "text": "Vũ không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV3"
      }
     ],
     "NV4": [
      {
       "card": "P-L",
       "pts": 2,
       "text": "Tự tay đưa bức ảnh cuối cùng (P-L) ra trước cả bàn trước khi bỏ phiếu",
       "type": "shown"
      },
      {
       "pts": 1,
       "text": "Ông Lực không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV4"
      }
     ]
    }
   },
   "solution": {
    "chain": [
     [
      "Giờ chết 22 giờ 40 là giả",
      "Giọng nói lúc 22 giờ 40 chỉ là ghi âm báo thức — mà báo thức đó do chính Nguyên đặt lúc 21 giờ 32 trước cả bàn (V2-05). Thi thể lúc 23 giờ 05 đã lạnh và bắt đầu cứng (V1-01): ông Lực khẳng định đã chết ít nhất một tiếng rưỡi, hai tiếng. Nguyên chết khoảng 21 giờ 55."
     ],
     [
      "Lời nói dối lúc 22 giờ 15",
      "Khang khẳng định lúc 22 giờ 15 Nguyên 'còn trở mình, ngáy khẽ'. Nhưng cô đã chết từ 21 giờ 55. Người duy nhất tuyên bố thấy dấu hiệu sống sau giờ chết thật là Khang — và anh ta là người duy nhất lên gác trong khoảng đó. Vũ lên lúc 22 giờ 20 nhưng chỉ đứng ở thang: chiếc chăn còn nguyên trên bậc thang (V1-04)."
     ],
     [
      "Cái chết đến từ bình trà — nhưng không phải lá ngón",
      "Lọ lá ngón của ông Lực còn nguyên 8 lá (V1-05); rổ lọc khô ráo, không có việc rửa bình nào (V1-06). Trong bình trà còn cặn: Phương Anh chấm thử, đầu lưỡi tê rần — dấu hiệu của củ ấu tàu (V1-02), và trong gioăng nắp bình còn mắc xơ củ nâu sẫm (V2-01)."
     ],
     [
      "Hung khí ở ngay trong người Khang",
      "Trong túi bản đồ của Khang còn một mẩu củ ấu tàu gói lá rừng (V2-04). Phương Anh tận mắt thấy anh ta đào củ bên suối lúc 16 giờ 40 và nói dối là 'củ đắng ngâm rượu'. Cối giã trong bếp còn xơ củ nâu chưa rửa hết (V1-07), và găng tay anh ta dính vệt nâu ở đúng hai ngón kẹp củ (V1-11)."
     ],
     [
      "Chỉ người dẫn đường mới dám dùng thứ này",
      "Sổ thuốc rừng của ông Lực ghi: củ ấu tàu mọc lẫn trong đám củ dại ven suối, chỉ người đi rừng lâu năm mới nhận ra, phát độc sau 20–30 phút trong nước nóng (V2-06). Khang là hướng dẫn viên chuyên nghiệp. Nguyên uống trà 21 giờ 15, chóng mặt 21 giờ 45, chết 21 giờ 55 — khớp từng mốc."
     ],
     [
      "Động cơ — và sự thật cay đắng",
      "Nguyên chụp giấy phép hết hạn và soạn bản nháp trình báo (V2-05) — Khang có mọi lý do để tin mình sắp mất tất cả. Nhưng bản nháp đã bị xóa lúc 17 giờ 20 kèm ghi chú 'Thôi. Giúp anh Khang làm lại giấy tờ vậy.' Bài đăng 0 giờ (T-01) cũng cho thấy cô chỉ định nhận phần lỗi của chính mình. Khang giết bạn mình vì một mối đe dọa đã không còn tồn tại."
     ],
     [
      "Những người còn lại",
      "Phương Anh rành độc dược và mang bí mật năm năm — nhưng cô là người chỉ ra dấu hiệu ấu tàu trong trà, và chiều đó cô ở trong bếp dưới mắt ông Lực. Vũ cãi nhau to nhất và biết mã PIN — nhưng anh không lên tới gác và không có phút nào một mình với bình trà trước bữa tối. Ông Lực có cả tủ thuốc rừng — nhưng lọ lá ngón của ông còn nguyên, và chính ông là người vạch ra giờ chết giả."
     ]
    ],
    "debrief": [
     "Đâu là manh mối bạn đã bỏ qua?",
     "Nếu Khang không lên gác lúc 22 giờ 15 và nói dối, liệu có ai nghi ngờ anh ta không?",
     "Nguyên đã xóa bản nháp trình báo từ chiều — nếu Khang chỉ cần hỏi cô ấy một câu, chuyện gì đã khác?"
    ],
    "epilogue": [
     {
      "say": "Ông Lực đặt hộp thiếc lên bàn. \"Năm năm tôi chờ nghe một câu thật. Đêm nay tôi nghe toàn những câu dối — trừ cái lạnh của con bé. Nó không biết nói dối.\"",
      "who": "NV4"
     },
     {
      "say": "Phương Anh nhìn Khang rất lâu. \"Chiều đó ở bờ suối, em đã thấy anh đào củ. Nếu em hỏi thêm một câu nữa...\" Cô không nói hết câu.",
      "who": "NV2"
     },
     {
      "say": "Vũ cầm chiếc chăn chưa từng được đắp, gấp lại, đặt lên bậc thang gác. \"Ít ra tao đã không leo lên. Còn mày — mày leo lên, thấy nó chết, rồi xuống cười với cả nhà.\"",
      "who": "NV3"
     },
     {
      "say": "Khang ngồi im, hai tay đặt trên tấm bản đồ đã nhòe nước. \"Nó xóa bản nháp rồi... Nó định giúp tôi...\" Anh ta cười khan. \"Tôi giết nó vì một tờ giấy không còn tồn tại.\"",
      "who": "NV1"
     }
    ],
    "summary": "Hung thủ là Trần Minh Khang. Chiều hôm đó, ở bờ suối, anh ta đào củ ấu tàu — thứ củ độc chỉ người đi rừng lâu năm mới nhận mặt. Khoảng 20 giờ 45, lợi dụng lúc vào bếp lấy nước, anh ta giã củ, vắt nước cốt pha vào bình trà gừng của Nguyên. Cô uống trà lúc 21 giờ 15, chết lặng lẽ trên gác xép khoảng 21 giờ 55. Lúc 22 giờ 15, Khang lên gác, thấy cô đã chết, rồi quay xuống nói dối rằng cô 'còn trở mình, ngáy khẽ'. Động cơ: giấy phép lữ hành của công ty anh ta đã hết hạn, Nguyên biết chuyện và nói 'đêm đó em sẽ nói hết' — Khang tin rằng nửa đêm cô sẽ phơi bày tất cả. Anh ta không biết cô đã xóa bản nháp trình báo từ chiều và định giúp anh làm lại giấy tờ."
   }
  },
  "luc": {
   "ballot": {
    "culprit": {
     "answer": "NV4",
     "label": "Ai đã giết Nguyên?"
    },
    "motive": {
     "answer": "danhdu",
     "label": "Vì sao hung thủ ra tay?",
     "options": [
      {
       "id": "giayphep",
       "text": "Để bịt đầu mối chuyện giấy phép lữ hành hết hạn"
      },
      {
       "id": "huong",
       "text": "Để trả thù cho cái chết của con trai mình năm năm trước"
      },
      {
       "id": "danhdu",
       "text": "Để bảo vệ danh dự cho A Sáu, đứa con trai đã chết"
      },
      {
       "id": "tien",
       "text": "Để chiếm số tiền Nguyên mang theo"
      }
     ],
     "scoreText": "Đúng động cơ",
     "short": "Động cơ"
    },
    "time": {
     "answer": "s1",
     "label": "Nguyên chết vào khoảng thời gian nào?",
     "options": [
      {
       "id": "s1",
       "text": "Trước mười giờ tối (khoảng chín giờ năm mươi lăm)"
      },
      {
       "id": "s2",
       "text": "Khoảng mười giờ rưỡi tối"
      },
      {
       "id": "s3",
       "text": "Sau mười một giờ tối"
      }
     ],
     "scoreText": "Đúng giờ chết thật",
     "short": "Giờ chết"
    }
   },
   "cards": {
    "private": [
     {
      "gm": "Bí mật của Khang. Thật ra Nguyên định giúp anh gia hạn — anh hiểu lầm tin nhắn.",
      "id": "P-K",
      "kind": "Bí mật",
      "owner": "NV1",
      "text": "Giấy phép lữ hành của công ty Đường Mòn Xanh, hết hạn từ tháng trước. Kèm ảnh chụp tin nhắn của Nguyên gửi bạn tuần trước: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\"",
      "title": "Giấy phép đã hết hạn"
     },
     {
      "gm": "Bằng chứng động cơ của hung thủ, nằm ngay trong tay hung thủ.",
      "id": "P-A",
      "kind": "Bí mật",
      "owner": "NV2",
      "text": "Ảnh chụp màn hình Nguyên gửi bạn tuần trước: tin nhắn của chính bạn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết — \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — kèm dòng của Nguyên: \"Cậu còn nhớ cái này không?\"",
      "title": "Ảnh chụp màn hình từ Nguyên"
     },
     {
      "gm": "Bí mật của Vũ. Nguyên biết nhưng chọn im lặng; cô không định vạch trần anh.",
      "id": "P-V",
      "kind": "Bí mật",
      "owner": "NV3",
      "text": "Ảnh chụp đoạn nhắn tin qua lại của bạn với một người con gái khác trong ba tháng gần đây. Nguyên đã biết chuyện này từ tuần trước — và không nói gì cả.",
      "title": "Đoạn nhắn tin riêng"
     },
     {
      "gm": "Tấm ảnh có thể kết tội A Sáu lần thứ hai. Đây là thứ ông Lực đã chôn giấu năm năm — và là lý do ông ra tay đêm nay.",
      "id": "P-L",
      "kind": "Bí mật",
      "owner": "NV4",
      "text": "Bức ảnh rửa ra từ thẻ nhớ của chiếc máy ảnh hỏng của Hương: chụp ở đầu đường mòn lúc 20 giờ 58, đêm năm năm trước. Trong ảnh, A Sáu và Hương đang cãi nhau to tiếng; Hương quay lưng bỏ đi một mình vào bóng tối, còn A Sáu đứng nhìn theo. Chỉ một tấm ảnh — không có tấm nào cho thấy sau đó A Sáu đã quay lại tìm cô ấy.",
      "title": "Bức ảnh cuối cùng"
     }
    ],
    "r1": [
     {
      "gm": "Lọ lá ngón không hề bị đụng vào trong bản này. Ông Lực giết người bằng thứ khác trong tủ thuốc của ông.",
      "id": "V1-05",
      "kind": "Then chốt",
      "loc": "Bếp",
      "star": false,
      "text": "Lọ thủy tinh trên kệ bếp, nhãn viết tay của ông Lực: \"Lá ngón khô — bẫy thú — 8 lá\". Cả bàn cùng đếm lại: trong lọ còn đủ 8 lá, nguyên vẹn.",
      "title": "Lọ lá ngón"
     },
     {
      "gm": "Bát cháo riêng của Nguyên — phần ăn được để riêng vì 'không ăn hành'. Mọi thứ đều được rửa, trừ hung khí.",
      "id": "V1-06",
      "kind": "Then chốt",
      "loc": "Bếp",
      "star": false,
      "text": "Trong chậu rửa: mọi bát đĩa đều đã rửa sạch, úp ngay ngắn — trừ một chiếc bát nhỏ để riêng ở góc chậu, chưa rửa, đáy bát còn vệt cháo khô. Phương Anh ghé mũi ngửi: một mùi đắng hắc rất nhẹ, như mùi thuốc tây, lẫn trong mùi cháo gà.",
      "title": "Bát cháo để riêng"
     },
     {
      "gm": "Bằng chứng phủ định: chất độc trong bản này là thuốc pha sẵn, không cần giã.",
      "id": "V1-07",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Cối giã của ông Lực khô ráo, sạch sẽ. Đêm nay không ai giã gì trong bếp cả.",
      "title": "Cối giã"
     },
     {
      "gm": "Củng cố lời khai của ông Lực: lúc trà bị pha, ông ở kho củi, Khang nhìn thấy từ hiên.",
      "id": "V1-08",
      "kind": "Hỗ trợ",
      "loc": "Kho củi",
      "star": false,
      "text": "Một đống củi vừa chẻ, mặt gỗ còn sáng và ẩm hơi mưa, xếp ngay ngắn cạnh vách kho. Đây là công việc của ít nhất mười lăm phút, quanh khoảng 20 giờ 45.",
      "title": "Củi mới chẻ"
     },
     {
      "gm": "Mở ra quá khứ của ông Lực và chiếc máy ảnh chứa thẻ P-L.",
      "id": "V1-09",
      "kind": "Bí mật",
      "loc": "Kho củi",
      "star": true,
      "text": "Trong góc kho củi, một hộp thiếc bọc khăn vải: một chiếc máy ảnh hỏng và một chiếc vòng tay nữ đã đứt, được giữ gìn cẩn thận suốt năm năm. Ông Lực nói khẽ: \"Của con bé Hương. Tôi nhặt được đêm đó.\"",
      "title": "Hộp thiếc của ông Lực"
     },
     {
      "gm": "Nguyên định tự nhận phần lỗi của mình — gợi ý bài đăng 0 giờ không phải lời vạch trần.",
      "id": "V1-10",
      "kind": "Động cơ",
      "loc": "Gác xép",
      "star": false,
      "text": "Cuốn sổ tay dưới gối của Nguyên. Trang cuối chỉ viết một dòng: \"0 giờ. Nói hết. Cả phần của mình.\"",
      "title": "Sổ tay của Nguyên"
     },
     {
      "gm": "Ông Lực không hề ra khỏi nhà sau bữa tối. Tuyến bẫy của ông ở bên kia suối — mà suối đã dâng cắt đường từ 18 giờ 30.",
      "id": "V1-11",
      "kind": "Hỗ trợ",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Đôi ủng của ông Lực để ngay cửa, đế ủng sạch và khô, chỉ có lớp bụi nhà mỏng. Ngoài sân, bùn nhão đến mắt cá sau cả buổi mưa — và ông Lực nói lúc 21 giờ 40 ông đã ra sau nhà kiểm tra lại bẫy.",
      "title": "Đôi ủng của ông Lực"
     },
     {
      "gm": "Thẻ nhiễu, chỉ giải thích vì sao cả nhà dùng nến và đèn dầu.",
      "id": "V1-12",
      "kind": "Nhiễu",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Chiếc đèn pin của nhóm treo ở hiên đã hết pin từ lúc vào rừng. Cạnh đó là bó đuốc dầu của ông Lực, còn mới.",
      "title": "Đèn pin của nhóm"
     }
    ],
    "r2": [
     {
      "gm": "Hung khí nằm trong tủ khóa — và chỉ một người có chìa khóa. Một liều thuốc mê thú đã vào bát cháo của Nguyên.",
      "id": "V2-01",
      "kind": "Then chốt",
      "loc": "Phòng ông Lực",
      "star": true,
      "text": "Trong tủ thuốc khóa của ông Lực: một lọ nhỏ ghi 'Thuốc mê thú — tính theo giọt', vạch mức vẽ tay cho thấy thuốc vừa vơi đi đúng một liều từ lần ông ghi sổ gần nhất. Sổ bẫy thú để cạnh đó ghi rõ: cả tháng này ông không đặt bẫy nào cần đến thuốc mê.",
      "title": "Lọ thuốc mê thú"
     },
     {
      "gm": "Chiếc điện thoại mẹ Hương đưa cho Nguyên. Người gửi tin nhắn trêu đùa đó là Phương Anh — xem P-A.",
      "id": "V2-02",
      "kind": "Then chốt",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong túi khóa kéo của ba lô Nguyên: một chiếc điện thoại cũ bọc khăn, kèm tờ giấy in ảnh chụp màn hình một đoạn tin nhắn từ năm năm trước. Tin nhắn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết: \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — và câu trả lời của Hương: \"Đùa ác thế. Tao ra ngoài tìm đây.\"",
      "title": "Điện thoại cũ của Hương"
     },
     {
      "gm": "Động cơ của ông Lực: năm năm ông giữ chiếc máy ảnh không phải chờ sự thật — mà để chôn tấm ảnh có thể kết tội con trai ông lần thứ hai.",
      "id": "V2-03",
      "kind": "Động cơ",
      "loc": "Phòng ông Lực",
      "star": false,
      "text": "Trong ngăn kéo bàn của ông Lực: quyết định kỷ luật A Sáu từ năm năm trước, và một lá thư ông viết cho mẹ Hương chưa bao giờ gửi: \"Thằng Sáu nhà tôi không bỏ mặc ai bao giờ. Nhưng nếu tấm ảnh cuối cùng trong cái máy ảnh đó lọt ra, người ta sẽ chỉ thấy nó cãi nhau với con bé lúc 20 giờ 58, rồi con bé bỏ đi một mình. Tôi chôn cái máy ảnh này theo tôi cũng được.\"",
      "title": "Giấy tờ của ông Lực"
     },
     {
      "gm": "Chiếc thìa chỉ dùng cho nồi cháo — và chất lạ chỉ có trong phần cháo của một người.",
      "id": "V2-04",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": true,
      "text": "Chiếc thìa gỗ dài ông Lực dùng để múc cháo, treo ở bếp. Phương Anh chấm đầu ngón tay vào rãnh cán thìa còn sót vệt nâu: vị đắng hắc, tê nhẹ đầu lưỡi — cùng mùi với vệt cháo trong chiếc bát để riêng.",
      "title": "Chiếc thìa nếm cháo"
     },
     {
      "gm": "Tiếng nói 22:40 không phải do hung thủ dựng. Cái giả trong bản này là giờ chết 'nửa tiếng' và chuyến đắp chăn lúc 22:18.",
      "id": "V2-05",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": true,
      "text": "Kiểm tra kỹ điện thoại của Nguyên: báo thức 22 giờ 40 được tạo lúc 21 giờ 32 — chính Nguyên đặt trước cả bàn lúc ăn tối, như trò đùa mọi khi. Không có báo thức hay ghi âm nào được tạo sau khi cô lên gác.",
      "title": "Nhật ký điện thoại của Nguyên"
     },
     {
      "gm": "Nguyên ăn cháo lúc 21 giờ, chóng mặt 21 giờ 45, chết khoảng 21 giờ 55 — khớp từng dòng trong sổ của chính ông Lực.",
      "id": "V2-06",
      "kind": "Hỗ trợ",
      "loc": "Phòng chính",
      "star": false,
      "text": "Cuốn sổ tay ghi chép thuốc rừng của ông Lực. Trang về thuốc mê thú, chữ ông viết: \"Pha vào thức ăn nóng, 45–60 phút là gục, thở chậm dần rồi ngừng. Liều tính theo giọt. Thừa hai giọt là không dậy nữa. Chỉ dùng cho thú dữ — đừng bao giờ để gần đồ ăn của người.\"",
      "title": "Sổ thuốc rừng của ông Lực"
     },
     {
      "gm": "Bí mật của Vũ — động cơ giả. Xem P-V.",
      "id": "V2-07",
      "kind": "Bí mật",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong ba lô của Vũ có một chiếc điện thoại phụ. Màn hình còn sáng thông báo tin nhắn chưa đọc từ một cái tên con gái lạ, với dòng cuối: \"Anh bảo tuần này anh đi công tác mà?\"",
      "title": "Điện thoại phụ của Vũ"
     }
    ],
    "scene": [
     {
      "gm": "Giờ chết thật khoảng 21:55. Ông Lực sẽ nói 'mới chết chừng nửa tiếng' — lời nói dối bị thi thể phản bác ngay tại hiện trường.",
      "id": "V1-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Nguyên nằm im trên tấm nệm gác xép, mặt hướng vào vách, chăn đắp ngay ngắn. Khang nắm tay cô để lay dậy — bàn tay đã cứng, khớp ngón không gập lại được. Phương Anh sờ trán cô rồi nói nhỏ: \"Lạnh thế này... ít nhất hai tiếng rồi. Không phải nửa tiếng như bác Lực nói đâu.\"",
      "title": "Thi thể trên gác xép"
     },
     {
      "gm": "Bình trà vô tội trong bản này. Cái chết đến từ bát cháo riêng của cô ở bữa tối.",
      "id": "V1-02",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Bình giữ nhiệt của Nguyên nằm cạnh thi thể, trà gừng còn gần đầy, mùi gừng bình thường, không có gì lạ. Tối nay cô ăn cháo là chính, gần như không đụng đến bình trà.",
      "title": "Bình giữ nhiệt màu hồng"
     },
     {
      "gm": "Báo thức này do chính Nguyên đặt lúc 21:32 trước cả bàn. Bài đăng hẹn giờ là thẻ twist T-01.",
      "id": "V1-03",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Điện thoại của Nguyên đặt úp cạnh gối. Báo thức 22 giờ 40 phát đoạn ghi âm giọng cô — trò đùa cô hay dùng với cả nhóm. Có một bài đăng được hẹn giờ lúc 0 giờ, chưa đăng.",
      "title": "Điện thoại của Nguyên"
     },
     {
      "gm": "Người đắp chăn là người đã lên gác lúc 22:18 và tuyên bố 'nó ngủ rồi' — khi cô đã chết được hơn hai mươi phút.",
      "id": "V1-04",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Chiếc chăn trên người Nguyên được đắp rất ngay ngắn: vạt chăn giắt quanh vai, hai tay cô nằm thẳng dưới chăn như người ốm được người nhà chăm sóc. Cô lên gác một mình lúc mệt — không ai tự đắp chăn cho mình cẩn thận đến thế khi đang lả đi.",
      "title": "Chiếc chăn đắp ngay ngắn"
     }
    ],
    "twist": [
     {
      "gm": "Đòn bẻ hiểu lầm: nạn nhân không hề định vạch trần ai. Động cơ 'bịt miệng kẻ sắp tố cáo' sụp đổ — trừ với người mà sự thật nào cũng là án tử cho danh dự.",
      "id": "T-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Vũ mở khóa điện thoại của Nguyên. Bài đăng hẹn giờ không phải lời vạch trần. Đó là một video cô quay sẵn: cô xin lỗi mẹ Hương, nói đêm nay cô sẽ kể hết cho bạn bè nghe, và ngày mai cô sẽ tự ra cơ quan công an nhận phần lỗi của mình trong cái chết của Hương — phần lỗi mà đến giờ không ai trong nhóm biết cô mang theo. Cô không hề định tố cáo hay bêu rếu bất kỳ ai.",
      "title": "Bài đăng lúc 0 giờ"
     }
    ]
   },
   "characters": [
    {
     "age": 27,
     "color": "#3e6da8",
     "gender": "nam",
     "id": "NV1",
     "look": "Áo mưa vàng, lúc nào cũng cầm bản đồ",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín chuyện giấy phép lữ hành đã hết hạn. Thẻ P-K đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Trần Minh Khang",
     "role": "Trưởng nhóm, chủ công ty trekking Đường Mòn Xanh",
     "room": "Phòng chính",
     "short": "Khang",
     "story": [
      "Tôi là Trần Minh Khang. Năm năm trước tôi là lớp trưởng; bây giờ tôi là người tổ chức chuyến đi này — ít nhất là trên danh nghĩa. Công ty trekking của tôi, Đường Mòn Xanh, nghe thì oách, thực ra đang chết dần: tour ít, nợ tiền thuê xe hai tháng, và tệ nhất — giấy phép lữ hành của tôi đã hết hạn từ tháng trước mà chưa gia hạn được vì thiếu giấy chứng nhận an toàn. Chuyến đi này, nói cho đúng, không có phép.",
      "Tuần trước, Nguyên nhắn cho tôi đúng một dòng: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\" Tôi đã mất ngủ ba đêm vì dòng tin ấy. Tôi đã định tối nay, trước nửa đêm, sẽ gặp riêng cô ấy để xin cô ấy đừng nói.",
      "Chiều nay, 19 giờ 45, tôi nghe Vũ và Nguyên cãi nhau ngoài hiên về cái \"bất ngờ lúc nửa đêm\" của cô ấy. Vũ gằn giọng: \"Em định phá nát cả nhóm này à?\" Nguyên chỉ cười, không trả lời.",
      "Tối nay: 20 giờ 30 đến 21 giờ, tôi ở ngoài hiên căng lại tấm bạt và hút thuốc. 21 giờ, cả nhà ăn tối ở phòng chính. Ông Lực tự tay múc cháo cho từng người; phần của Nguyên ông múc riêng một bát nhỏ, nói cô ấy không ăn hành. 21 giờ 20, Nguyên nói câu \"đúng 0 giờ\" quái quỷ đó. 21 giờ 32, cô đặt báo thức ghi âm để trêu cả nhà. 21 giờ 45, cô chóng mặt, nói mệt, lên gác nằm.",
      "Sau đó cả nhà ngồi ở phòng chính. Khoảng 22 giờ 18, ông Lực đứng dậy lấy chăn, nói lên đắp cho Nguyên. Tôi nghe tiếng cầu thang kẽo kẹt, rồi chừng bốn phút sau ông xuống, nói: \"Nó ngủ rồi.\" 22 giờ 40, giọng Nguyên từ điện thoại vang lên trên gác, cả nhà cười ồ — ai cũng tưởng cô còn sống.",
      "23 giờ 5, mưa ngớt. Tôi lên gác để nói chuyện giấy phép với cô ấy. Cô ấy nằm im, chăn đắp ngay ngắn. Tôi nắm tay cô để lay — bàn tay đã cứng đờ, khớp ngón không gập được. Tôi hét lên. Ông Lực chạy lên, nói ngay \"mới chết chừng nửa tiếng thôi\" — nhưng cái tay cứng đó không nói dối: cô ấy chết lâu hơn thế nhiều. Tôi không giết Nguyên. Nhưng tôi là người đầu tiên chạm vào thi thể, và tôi biết cái cứng đó có nghĩa là gì."
     ]
    },
    {
     "age": 25,
     "color": "#7a4f9d",
     "gender": "nữ",
     "id": "NV2",
     "look": "Áo len xám, nói năng nhỏ nhẹ",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín tin nhắn năm năm trước: đừng tự chia sẻ thẻ P-A cho ai trước khi hết vòng điều tra 2, và đừng để nó bị công khai (+2 điểm).",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Lê Phương Anh",
     "role": "Bạn thân của Nguyên từ nhỏ, nhân viên tiệm thuốc đông y",
     "room": "Phòng chính",
     "short": "Phương Anh",
     "story": [
      "Tôi là Lê Phương Anh. Người ta nói tôi hiền. Tôi làm ở tiệm thuốc đông y của gia đình — thực ra tôi lớn lên ở vùng núi, bà ngoại tôi là thầy lang; tôi nhận mặt được từng lá thuốc và từng lá độc trong rừng này trước khi biết đọc chữ.",
      "Tôi và Nguyên là bạn thân từ năm mười tuổi. Năm năm trước, trong chuyến cắm trại sinh viên, Hương mất trong đêm mưa ở chính cánh rừng này. Tôi mang một bí mật về đêm đó suốt năm năm, và tuần trước Nguyên tìm lại được chiếc điện thoại cũ của Hương. Cô ấy gửi tôi một ảnh chụp màn hình kèm dòng: \"Cậu còn nhớ cái này không? Đêm đó tớ sẽ nói hết. Cả phần của tớ nữa.\" Tôi đã sợ hãi cả tuần. Nhưng tôi không giết cô ấy.",
      "Tối nay: 20 giờ 35, tôi vào bếp phụ ông Lực nấu ăn. Nồi cháo đã nấu xong; phần của Nguyên ông đã múc riêng ra một bát nhỏ, đậy nắp, để ở góc bếp — ông nói cô ấy không ăn hành. Tôi thái rau và đun nước đến 20 giờ 55. 20 giờ 52, Vũ vào lấy chai nước rồi ra ngay. Ông Lực ra kho củi chẻ củi từ 20 giờ 45, Khang ở hiên nhìn thấy.",
      "21 giờ, cả nhà ăn tối. Nguyên ăn cháo, nói câu \"đúng 0 giờ\", đặt báo thức trêu cả nhà lúc 21 giờ 32. 21 giờ 45, cô chóng mặt, lên gác nằm. Sau đó tôi ngồi bên lò sưởi suốt. 22 giờ 18, ông Lực mang chăn lên gác, xuống nói cô ấy ngủ rồi. 22 giờ 40, tiếng ghi âm của cô ấy vang lên, cả nhà cười.",
      "22 giờ 50, tôi vào bếp lấy nước uống. Trong chậu rửa, mọi bát đĩa đều đã được rửa sạch úp ngay ngắn — trừ một chiếc bát nhỏ để riêng ở góc chậu, chưa rửa. Tôi không nghĩ gì lúc đó. Mãi đến khi lên gác lúc 23 giờ 5, sờ trán Nguyên lạnh ngắt và nghe ông Lực nói \"mới chết chừng nửa tiếng\", tôi mới thấy sai: trán cô ấy lạnh hơn thế nhiều. Và tôi nhớ ra chiếc bát chưa rửa đó — bát của cô ấy, thứ duy nhất trong bếp không được rửa sạch đêm nay.",
      "Tôi không giết Nguyên. Nhưng tôi biết mùi thuốc — và trong căn nhà này, người giữ tủ thuốc khóa chỉ có một."
     ]
    },
    {
     "age": 26,
     "color": "#3f7d4e",
     "gender": "nam",
     "id": "NV3",
     "look": "Áo thun đen, tay lúc nào cũng nghịch điện thoại",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín chuyện nhắn tin với người khác. Thẻ P-V đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Nguyễn Tuấn Vũ",
     "role": "Bạn trai của Nguyên, kỹ sư phần mềm",
     "room": "Phòng chính",
     "short": "Vũ",
     "story": [
      "Tôi là Nguyễn Tuấn Vũ, bạn trai của Nguyên được hai năm. Tối nay tôi là người trông giống hung thủ nhất, và tôi biết điều đó: lúc 19 giờ 45 ngoài hiên, tôi cãi nhau to tiếng với Nguyên vì cái \"bất ngờ lúc nửa đêm\" của cô ấy. Tôi gằn: \"Em định phá nát cả nhóm này à?\" — cả nhà đều nghe. Tôi cãi không phải vì tôi biết cô ấy định nói gì. Tôi cãi vì tôi sợ: ba tháng nay tôi nhắn tin qua lại với một người khác. Nguyên chưa biết — tôi tưởng thế. Nếu \"nói hết\" của cô ấy gồm cả chuyện này, tôi xong.",
      "Sự thật là cô ấy biết từ tuần trước. Cô ấy không nói gì. Điều đó làm tôi còn sợ hơn.",
      "Tối nay: 20 giờ 52, tôi vào bếp lấy chai nước. Phương Anh đang ở bếp lò, ông Lực vừa ra kho củi. Bát cháo riêng của Nguyên đã để sẵn ở góc bếp, đậy nắp. Tôi lấy nước rồi ra ngay. 21 giờ, ăn tối. Ông Lực tự tay bưng bát cháo riêng cho Nguyên. Cô ăn, nói câu \"đúng 0 giờ\", đặt báo thức trêu cả nhà, rồi 21 giờ 45 lên gác nằm vì chóng mặt.",
      "Sau đó tôi ngồi chơi bài với Khang ở phòng chính suốt. Khoảng 22 giờ 18, ông Lực mang chăn lên gác; tôi nghe tiếng thang kẽo kẹt và tiếng ông xuống sau mấy phút, nói cô ấy ngủ rồi. Tôi không lên gác lần nào đêm nay — cái đó cả Khang và Phương Anh đều thấy. 22 giờ 40, nghe giọng Nguyên từ gác vọng xuống, tôi thở phào: cô ấy còn sống, còn trêu cả nhà được. Tôi đã sai.",
      "Tôi biết mã PIN điện thoại của Nguyên — 2408 — vì cô ấy chẳng giấu tôi điều gì bao giờ. 23 giờ 5, Khang lên gác rồi hét lên. Tôi là người thứ hai chạy lên. Tôi không giết Nguyên. Tôi chỉ là một thằng bạn trai tồi đang sợ mất cô ấy — theo cách khác hẳn."
     ]
    },
    {
     "age": 58,
     "color": "#8a6d3b",
     "culprit": true,
     "gender": "nam",
     "id": "NV4",
     "look": "Áo vải thô bạc màu, ít nói, mắt rất tinh",
     "missionsText": [
      "Thoát tội: cuối ván, số phiếu chọn bạn là hung thủ ít hơn một người khác (+3 điểm).",
      "Giữ kín bức ảnh cuối cùng: đừng để thẻ P-L trong hộp thiếc của bạn bị đưa ra cho cả bàn xem trước khi bỏ phiếu (+2 điểm).",
      "Có ít nhất một người khác chọn Phương Anh là hung thủ (+1 điểm)."
     ],
     "name": "Sáu Lực",
     "role": "Thợ săn, chủ căn nhà gỗ giữa rừng",
     "room": "Phòng ông Lực",
     "short": "Ông Lực",
     "story": [
      "Tôi là Sáu Lực. Tôi ở căn nhà này từ khi vợ tôi mất, sống bằng nghề săn và hái thuốc rừng. Năm năm trước, con trai tôi, A Sáu, dẫn đoàn sinh viên này đi rừng. Đêm mưa, con bé Hương ngã xuống khe chết. Người ta kết luận con tôi 'bỏ mặc khách' — vì tấm ảnh cuối cùng trong máy ảnh của con bé chụp được cảnh hai đứa cãi nhau ở đầu đường mòn lúc 20 giờ 58, rồi con bé bỏ đi một mình. Không ai biết sau đó thằng Sáu đã quay lại tìm con bé suốt hai tiếng trong mưa. Không có tấm ảnh nào chụp điều đó. Con tôi mang tiếng oan, bỏ làng đi làm gỗ thuê, và chết trong một tai nạn đốn gỗ hai năm sau. Tôi chôn nó sau nhà, cạnh mẹ nó.",
      "Chiếc máy ảnh hỏng của con bé Hương, tôi nhặt được đêm đó ở gần đường mòn. Tôi giữ nó trong hộp thiếc ở kho củi suốt năm năm — không phải để chờ sự thật như người ta tưởng. Tôi giữ nó để không ai nhìn thấy tấm ảnh đó lần nữa. Chỉ cần tôi còn sống, không ai được kết tội con trai tôi thêm lần thứ hai.",
      "Tối nay, bốn đứa nó gõ cửa xin trú mưa. Tôi nhận ra chúng ngay. Rồi lúc 20 giờ 15, con bé Nguyên ra kho củi lấy củi với tôi — nó nhìn thấy góc hộp thiếc ló ra sau đống củi khô, và nó cười: \"Bác còn giữ cái máy ảnh đó à? Cháu nhớ nó.\" Nó biết. Nó là đứa duy nhất trong nhóm từng nhìn thấy chiếc máy ảnh sau đêm đó. Và cả buổi tối nó cứ nói đến chuyện \"đúng 0 giờ sẽ nói hết, cả phần của mình\". Tôi hiểu: nửa đêm nay, nó sẽ kể chuyện chiếc máy ảnh. Cả nhóm sẽ đòi xem. Tấm ảnh sẽ lại giết thằng Sáu của tôi một lần nữa.",
      "20 giờ 30, tôi nấu cháo gà. Phần của Nguyên tôi múc riêng một bát — con bé không ăn hành, cả nhóm đều biết. Tôi mở tủ thuốc khóa, nhỏ thuốc mê thú vào bát của nó, đúng liều cho một con thú nhỏ — thừa một chút, vì tôi không muốn nó tỉnh lại giữa chừng. Tôi tự nhủ chỉ cần nó ngủ qua nửa đêm, sáng mai đoàn đi, mọi chuyện lại chôn như cũ. Nhưng tôi biết liều đó với một đứa con gái mệt lử sau cả ngày đi rừng nghĩa là gì. Tôi biết, và tôi vẫn nhỏ xuống.",
      "21 giờ, cả nhà ăn tối. Nguyên ăn gần hết bát cháo. 21 giờ 45, nó chóng mặt, nói mệt, lên gác nằm. Thuốc ngấm đúng như sổ tôi ghi: 45 phút là gục, thở chậm dần. Khoảng 21 giờ 55, nó ngừng thở — lặng lẽ, như ngủ. 22 giờ 18, tôi mang chăn lên gác. Nó đã chết. Tôi đắp chăn cho nó, giắt vạt chăn quanh vai như ngày xưa đắp cho thằng Sáu, rồi xuống nói với cả nhà: \"Nó ngủ rồi. Tôi đắp chăn cho nó rồi.\" 22 giờ 40, tiếng ghi âm của nó vang lên từ điện thoại — trò đùa nó đặt từ bữa tối — cả nhà cười. Tôi cũng ngồi yên bên lò sưởi.",
      "23 giờ 5, thằng Khang lên gác rồi hét lên. Tôi nói ngay: \"Mới chết chừng nửa tiếng thôi\" — tôi cần cái giờ chết nằm sau chuyến lên gác của tôi. Nhưng tay con bé đã cứng, và con bé Phương Anh sờ trán nó rồi nhìn tôi. Nó biết tôi nói dối. Năm năm tôi giữ một tấm ảnh để bảo vệ đứa con đã chết. Đêm nay tôi giết một đứa con gái còn sống để giữ tiếp. Tôi là hung thủ."
     ]
    }
   ],
   "hints": [
    "Ai là người duy nhất khẳng định giờ chết muộn hơn mọi dấu hiệu trên thi thể — và người đó đã lên gác lúc mấy giờ?",
    "Mọi bát đĩa đều được rửa sạch, trừ một chiếc. Bát cháo của Nguyên do ai chuẩn bị riêng, và lọ thuốc nào trong tủ khóa vừa vơi một liều?",
    "Tấm ảnh cuối cùng trong máy ảnh của Hương cho thấy điều gì về A Sáu — và người giữ nó năm năm sợ nó lọt ra đến mức nào?"
   ],
   "scoring": {
    "culpritBallot": true,
    "innocent": {
     "culprit": 3,
     "motive": 1,
     "time": 1
    },
    "missions": {
     "NV1": [
      {
       "card": "P-K",
       "pts": 2,
       "text": "Giữ kín được chuyện giấy phép lữ hành hết hạn",
       "type": "cardHidden"
      },
      {
       "pts": 1,
       "text": "Khang không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV1"
      }
     ],
     "NV2": [
      {
       "card": "P-A",
       "noGive": true,
       "pts": 2,
       "text": "Không tự chia sẻ P-A trước khi hết vòng 2",
       "type": "kept",
       "until": "search2"
      },
      {
       "pts": 1,
       "text": "Phương Anh không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV2"
      }
     ],
     "NV3": [
      {
       "card": "P-V",
       "pts": 2,
       "text": "Giữ kín được chuyện nhắn tin với người khác",
       "type": "cardHidden"
      },
      {
       "pts": 1,
       "text": "Vũ không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV3"
      }
     ],
     "NV4": [
      {
       "pts": 3,
       "text": "Thoát tội: phiếu chọn ông Lực ít hơn một người khác",
       "type": "escape",
       "who": "NV4"
      },
      {
       "card": "P-L",
       "pts": 2,
       "text": "Giữ kín được bức ảnh cuối cùng (P-L)",
       "type": "cardHidden"
      },
      {
       "min": 1,
       "pts": 1,
       "text": "Có người khác chọn Phương Anh là hung thủ",
       "type": "votedFor",
       "who": "NV2"
      }
     ]
    }
   },
   "solution": {
    "chain": [
     [
      "Giờ chết bị chính hung thủ khai gian",
      "Ông Lực nói 'mới chết chừng nửa tiếng' — nhưng bàn tay Nguyên đã cứng khớp và trán lạnh ngắt lúc 23 giờ 05 (V1-01). Cô chết khoảng 21 giờ 55, hơn một tiếng trước đó. Người duy nhất có lợi khi giờ chết bị đẩy muộn là người đã lên gác lúc 22 giờ 18 và cần cô còn sống ở thời điểm đó."
     ],
     [
      "Chiếc chăn và chuyến lên gác 22 giờ 18",
      "Chăn được đắp giắt quanh vai, hai tay cô nằm thẳng dưới chăn như người ốm được chăm sóc (V1-04) — cô không tự đắp như thế khi đang lả đi. Ông Lực đắp chăn cho một người đã chết hơn hai mươi phút, rồi xuống báo 'nó ngủ rồi'."
     ],
     [
      "Hung khí ở trong tủ khóa của ông",
      "Lọ 'thuốc mê thú' trong tủ thuốc khóa của ông Lực vơi đúng một liều, trong khi sổ bẫy ghi cả tháng ông không đặt bẫy nào cần thuốc mê (V2-01). Chỉ ông có chìa khóa. Sổ tay của chính ông ghi: pha vào thức ăn nóng, 45–60 phút là gục (V2-06) — Nguyên ăn cháo 21 giờ, gục 21 giờ 45, chết 21 giờ 55."
     ],
     [
      "Bát cháo riêng — thứ duy nhất không được rửa",
      "Mọi bát đĩa đều rửa sạch, trừ bát cháo riêng của Nguyên để ở góc chậu, còn vệt cháo có mùi đắng hắc như thuốc tây (V1-06). Chiếc thìa múc cháo cũng còn vệt đắng ở cán (V2-04). Phần ăn của cô được ông múc riêng, bưng riêng — vì cô 'không ăn hành'."
     ],
     [
      "Lời nói dối về tuyến bẫy",
      "Ông nói 21 giờ 40 ra sau nhà kiểm tra bẫy. Nhưng tuyến bẫy ở bên kia suối — suối đã dâng cắt đường từ 18 giờ 30 — và đôi ủng của ông sạch, khô, chỉ có bụi nhà (V1-11). Ông không hề ra khỏi nhà sau bữa tối."
     ],
     [
      "Động cơ — tấm ảnh năm năm",
      "Nguyên nhận ra chiếc máy ảnh ở kho củi lúc 20 giờ 15. Tấm ảnh cuối cùng (P-L) cho thấy A Sáu cãi nhau với Hương lúc 20 giờ 58 — tấm ảnh từng khiến con trai ông mang tiếng 'bỏ mặc khách' đến chết. Lá thư chưa gửi trong ngăn kéo ông (V2-03) nói rõ: ông giữ máy ảnh để chôn tấm ảnh đó. Bài đăng 0 giờ (T-01) cho thấy Nguyên chỉ định nhận phần lỗi của chính cô — cô chưa từng nhắc đến chiếc máy ảnh trước cả nhóm."
     ],
     [
      "Những người còn lại",
      "Khang sợ chuyện giấy phép — nhưng anh ở hiên rồi phòng chính cả tối, không chạm vào bát cháo, và là người vạch ra cái tay cứng của thi thể. Phương Anh rành thuốc — nhưng cô ở bếp dưới mắt mọi người từ 20 giờ 35, và chính cô nhận ra chiếc bát chưa rửa. Vũ cãi nhau to nhất — nhưng anh không lên gác lần nào đêm nay, cả Khang và Phương Anh đều xác nhận."
     ]
    ],
    "debrief": [
     "Đâu là manh mối bạn đã bỏ qua?",
     "Vì sao ông Lực rửa mọi bát đĩa nhưng lại để sót đúng bát của Nguyên?",
     "Nếu Nguyên không nhận ra chiếc máy ảnh ở kho củi chiều hôm đó, đêm nay có ai chết không?"
    ],
    "epilogue": [
     {
      "say": "Khang nhìn xuống đôi tay mình. \"Cái tay cứng đó... Tôi lay cô ấy mà khớp ngón không gập. Vậy mà tôi suýt tin câu 'nửa tiếng' — vì người nói là chủ nhà.\"",
      "who": "NV1"
     },
     {
      "say": "Phương Anh mở hộp thiếc, lấy chiếc máy ảnh ra đặt giữa bàn. \"Năm năm cháu giữ một bí mật, cháu tưởng cháu là người tệ nhất đêm nay. Cháu đã lầm.\"",
      "who": "NV2"
     },
     {
      "say": "Vũ nói khẽ: \"Cô ấy còn cười lúc ăn cháo. Khen cháo ngon. Bác nhìn cô ấy ăn hết bát đó, đúng không?\"",
      "who": "NV3"
     },
     {
      "say": "Ông Lực ngồi rất lâu không nói. Cuối cùng ông mở hộp thiếc, lấy bức ảnh cuối cùng ra, nhìn một lúc rồi đẩy về phía mọi người. \"Xem đi. Xem cho hết. Thằng Sáu nhà tôi... nó đã quay lại tìm con bé. Chỉ là không ai chụp được tấm đó.\" Ông khóc không thành tiếng.",
      "who": "NV4"
     }
    ],
    "summary": "Hung thủ là Sáu Lực. Lúc 20 giờ 30, khi nấu cháo, ông nhỏ một liều thuốc mê thú — lấy từ tủ thuốc khóa của chính ông — vào bát cháo riêng của Nguyên. Cô ăn lúc 21 giờ, chóng mặt 21 giờ 45, và ngừng thở lặng lẽ trên gác khoảng 21 giờ 55. Lúc 22 giờ 18, ông mang chăn lên, đắp lên thi thể, rồi xuống nói cô 'đang ngủ'. Khi thi thể được phát hiện, ông nói dối cô 'mới chết chừng nửa tiếng' để giờ chết nằm sau chuyến lên gác của mình. Động cơ: chiều hôm đó Nguyên nhận ra chiếc máy ảnh của Hương mà ông giấu năm năm trong kho củi. Ông tin rằng lúc nửa đêm cô sẽ kể chuyện chiếc máy ảnh, và tấm ảnh cuối cùng trong đó — cảnh A Sáu cãi nhau với Hương lúc 20 giờ 58 — sẽ lại kết tội đứa con trai đã chết của ông lần thứ hai."
   }
  },
  "vu": {
   "ballot": {
    "culprit": {
     "answer": "NV3",
     "label": "Ai đã giết Nguyên?"
    },
    "motive": {
     "answer": "tinhcam",
     "label": "Vì sao hung thủ ra tay?",
     "options": [
      {
       "id": "giayphep",
       "text": "Để bịt đầu mối chuyện giấy phép lữ hành hết hạn"
      },
      {
       "id": "huong",
       "text": "Để chôn vùi sự thật về cái chết của Hương năm năm trước"
      },
      {
       "id": "tinhcam",
       "text": "Sợ Nguyên phơi bày chuyện nhắn tin với người khác lúc nửa đêm"
      },
      {
       "id": "tien",
       "text": "Để chiếm số tiền Nguyên mang theo"
      }
     ],
     "scoreText": "Đúng động cơ",
     "short": "Động cơ"
    },
    "time": {
     "answer": "s2",
     "label": "Nguyên chết vào khoảng thời gian nào?",
     "options": [
      {
       "id": "s1",
       "text": "Trước mười giờ tối"
      },
      {
       "id": "s2",
       "text": "Khoảng mười giờ hai mươi lăm tối"
      },
      {
       "id": "s3",
       "text": "Khoảng mười giờ bốn mươi tối"
      }
     ],
     "scoreText": "Đúng giờ chết thật",
     "short": "Giờ chết"
    }
   },
   "cards": {
    "private": [
     {
      "gm": "Bí mật của Khang. Thật ra Nguyên định giúp anh gia hạn — anh hiểu lầm tin nhắn.",
      "id": "P-K",
      "kind": "Bí mật",
      "owner": "NV1",
      "text": "Giấy phép lữ hành của công ty Đường Mòn Xanh, hết hạn từ tháng trước. Kèm ảnh chụp tin nhắn của Nguyên gửi bạn tuần trước: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\"",
      "title": "Giấy phép đã hết hạn"
     },
     {
      "gm": "Bằng chứng động cơ của hung thủ, nằm ngay trong tay hung thủ.",
      "id": "P-A",
      "kind": "Bí mật",
      "owner": "NV2",
      "text": "Ảnh chụp màn hình Nguyên gửi bạn tuần trước: tin nhắn của chính bạn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết — \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — kèm dòng của Nguyên: \"Cậu còn nhớ cái này không?\"",
      "title": "Ảnh chụp màn hình từ Nguyên"
     },
     {
      "gm": "Bí mật của Vũ. Nguyên biết nhưng chọn im lặng; cô không định vạch trần anh.",
      "id": "P-V",
      "kind": "Bí mật",
      "owner": "NV3",
      "text": "Ảnh chụp đoạn nhắn tin qua lại của bạn với một người con gái khác trong ba tháng gần đây. Nguyên đã biết chuyện này từ tuần trước — và không nói gì cả.",
      "title": "Đoạn nhắn tin riêng"
     },
     {
      "gm": "Bằng chứng ông Lực giữ năm năm: đêm đó điện thoại của Hương nằm trong tay Phương Anh. Bí mật của ông Lực — không liên quan trực tiếp tới hung thủ trong bản này.",
      "id": "P-L",
      "kind": "Bí mật",
      "owner": "NV4",
      "text": "Bức ảnh rửa ra từ thẻ nhớ của chiếc máy ảnh hỏng của Hương: chụp cả nhóm lúc 20 giờ 58, đêm năm năm trước. Trong ảnh, Phương Anh đang cầm điện thoại của Hương và cười, còn Hương đang quay đi tìm gì đó trong ba lô của mình.",
      "title": "Bức ảnh cuối cùng"
     }
    ],
    "r1": [
     {
      "gm": "Lọ lá ngón không hề bị đụng vào trong bản này.",
      "id": "V1-05",
      "kind": "Then chốt",
      "loc": "Bếp",
      "star": false,
      "text": "Lọ thủy tinh trên kệ bếp, nhãn viết tay của ông Lực: \"Lá ngón khô — bẫy thú — 8 lá\". Cả bàn cùng đếm lại: trong lọ còn đủ 8 lá, nguyên vẹn.",
      "title": "Lọ lá ngón"
     },
     {
      "gm": "Bằng chứng phủ định: không có việc rửa bình hay đổ bã lá nào diễn ra đêm nay.",
      "id": "V1-06",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Chậu rửa bát sạch sẽ. Chiếc rổ lọc nhỏ treo trên móc, khô ráo — đêm nay chưa ai dùng tới nó.",
      "title": "Rổ lọc ở chậu rửa"
     },
     {
      "gm": "Bằng chứng phủ định: hung khí không qua cối giã. Thứ được nghiền nát đêm nay nhỏ hơn nhiều — viên thuốc.",
      "id": "V1-07",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Cối giã của ông Lực khô ráo, sạch sẽ, không có vệt lá hay xơ củ nào. Đêm nay không ai giã gì trong bếp cả.",
      "title": "Cối giã"
     },
     {
      "gm": "Củng cố lời khai của ông Lực: lúc trà bị pha, ông ở kho củi, Khang nhìn thấy từ hiên.",
      "id": "V1-08",
      "kind": "Hỗ trợ",
      "loc": "Kho củi",
      "star": false,
      "text": "Một đống củi vừa chẻ, mặt gỗ còn sáng và ẩm hơi mưa, xếp ngay ngắn cạnh vách kho. Đây là công việc của ít nhất mười lăm phút, quanh khoảng 20 giờ 45.",
      "title": "Củi mới chẻ"
     },
     {
      "gm": "Mở ra quá khứ của ông Lực và chiếc máy ảnh chứa thẻ P-L.",
      "id": "V1-09",
      "kind": "Bí mật",
      "loc": "Kho củi",
      "star": true,
      "text": "Trong góc kho củi, một hộp thiếc bọc khăn vải: một chiếc máy ảnh hỏng và một chiếc vòng tay nữ đã đứt, được giữ gìn cẩn thận suốt năm năm. Ông Lực nói khẽ: \"Của con bé Hương. Tôi nhặt được đêm đó.\"",
      "title": "Hộp thiếc của ông Lực"
     },
     {
      "gm": "Nguyên đã quyết định tha thứ cho Vũ và nói riêng sau — cô không hề định phơi bày chuyện của anh ta lúc nửa đêm.",
      "id": "V1-10",
      "kind": "Động cơ",
      "loc": "Gác xép",
      "star": false,
      "text": "Cuốn sổ tay dưới gối của Nguyên. Trang cuối viết: \"0 giờ. Nói hết. Cả phần của mình.\" Trang trước đó, một dòng bị gạch đi nhưng còn đọc được: \"Chuyện của Vũ: tha thứ. Nói riêng sau chuyến đi.\"",
      "title": "Sổ tay của Nguyên"
     },
     {
      "gm": "Phá lời khai 'ra hiên hút thuốc' của Vũ: quần áo anh ta khô ráo cả buổi tối.",
      "id": "V1-11",
      "kind": "Hỗ trợ",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Sàn gỗ hiên nhà ướt đẫm, nước mưa tạt vào tận sát vách — từ khoảng chín giờ tối gió đổi hướng, mưa hắt thẳng vào hiên. Bất kỳ ai đứng ở hiên mười lăm, hai mươi phút trong đêm nay đều ướt từ đầu gối trở xuống.",
      "title": "Sàn hiên ướt đẫm"
     },
     {
      "gm": "Thẻ nhiễu, chỉ giải thích vì sao cả nhà dùng nến và đèn dầu.",
      "id": "V1-12",
      "kind": "Nhiễu",
      "loc": "Hiên nhà",
      "star": false,
      "text": "Chiếc đèn pin của nhóm treo ở hiên đã hết pin từ lúc vào rừng. Cạnh đó là bó đuốc dầu của ông Lực, còn mới.",
      "title": "Đèn pin của nhóm"
     }
    ],
    "r2": [
     {
      "gm": "Sáu viên bị nghiền vào cốc cacao của cô — liều đủ giết một người đã uống sẵn một viên và mệt sau cả ngày đi rừng.",
      "id": "V2-01",
      "kind": "Then chốt",
      "loc": "Ba lô",
      "star": true,
      "text": "Trong túi đồ cá nhân của Nguyên: một lọ thuốc an thần kê đơn, nhãn ghi 20 viên, dặn 'mỗi tối 1 viên' — thuốc cô uống từ sau cái chết của Hương. Cả bàn đếm: lọ chỉ còn 12 viên. Chuyến đi mới sang ngày thứ hai, tối nay cô đã uống viên của mình trước bữa tối — phải còn 18 viên mới đúng. Thiếu 6 viên.",
      "title": "Lọ thuốc an thần của Nguyên"
     },
     {
      "gm": "Chiếc điện thoại mẹ Hương đưa cho Nguyên. Người gửi tin nhắn trêu đùa đó là Phương Anh — xem P-A.",
      "id": "V2-02",
      "kind": "Then chốt",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong túi khóa kéo của ba lô Nguyên: một chiếc điện thoại cũ bọc khăn, kèm tờ giấy in ảnh chụp màn hình một đoạn tin nhắn từ năm năm trước. Tin nhắn gửi cho Hương lúc 21 giờ 3 phút, đêm cô ấy chết: \"Tao giấu điện thoại của mày rồi, đoán xem ở đâu :)\" — và câu trả lời của Hương: \"Đùa ác thế. Tao ra ngoài tìm đây.\"",
      "title": "Điện thoại cũ của Hương"
     },
     {
      "gm": "Ông Lực chờ sự thật, không trả thù. Loại ông khỏi diện hung thủ về động cơ.",
      "id": "V2-03",
      "kind": "Động cơ",
      "loc": "Phòng ông Lực",
      "star": false,
      "text": "Trong ngăn kéo bàn của ông Lực: quyết định kỷ luật A Sáu từ năm năm trước, và một lá thư ông viết cho mẹ Hương chưa bao giờ gửi: \"Tôi không tin con trai tôi bỏ mặc cháu. Nhưng tôi không có bằng chứng.\"",
      "title": "Giấy tờ của ông Lực"
     },
     {
      "gm": "Hai bằng chứng trong một túi áo: vỉ thuốc của hung khí, và bao thuốc khô phá vỡ bằng chứng ngoại phạm ở hiên nhà.",
      "id": "V2-04",
      "kind": "Then chốt",
      "loc": "Phòng chính",
      "star": true,
      "text": "Chiếc hoodie của Vũ vắt sau ghế cạnh lò sưởi. Trong túi áo: một vỉ thuốc an thần đã bóc trống đúng 6 ô, và một bao thuốc lá khô ráo, nguyên vẹn — dù anh ta nói vừa đứng hút thuốc ở hiên mưa hai mươi phút.",
      "title": "Túi áo hoodie của Vũ"
     },
     {
      "gm": "Tiếng nói 22:40 không phải do hung thủ dựng. Cái giả trong bản này là lời 'cô ấy còn ngáy khẽ' lúc 22:35.",
      "id": "V2-05",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": true,
      "text": "Kiểm tra kỹ điện thoại của Nguyên: báo thức 22 giờ 40 được tạo lúc 21 giờ 32 — chính Nguyên đặt trước cả bàn lúc ăn tối, như trò đùa mọi khi. Không có báo thức hay ghi âm nào được tạo sau khi cô lên gác.",
      "title": "Nhật ký điện thoại của Nguyên"
     },
     {
      "gm": "Chiếc thìa dùng để nghiền sáu viên thuốc và khuấy vào cacao. Cacao thật không để lại bột trắng không tan như thế.",
      "id": "V2-06",
      "kind": "Hỗ trợ",
      "loc": "Bếp",
      "star": false,
      "text": "Trong chậu rửa có một chiếc thìa inox — thìa Vũ dùng pha cacao. Anh ta đã rửa qua, nhưng trong rãnh cán thìa còn bám bột trắng mịn chưa trôi, và mặt thìa hơi lõm vết như vừa bị ấn mạnh xuống mặt bếp để nghiền thứ gì cứng.",
      "title": "Chiếc thìa ở chậu rửa"
     },
     {
      "gm": "Bí mật của Vũ — động cơ giả. Xem P-V.",
      "id": "V2-07",
      "kind": "Bí mật",
      "loc": "Ba lô",
      "star": false,
      "text": "Trong ba lô của Vũ có một chiếc điện thoại phụ. Màn hình còn sáng thông báo tin nhắn chưa đọc từ một cái tên con gái lạ, với dòng cuối: \"Anh bảo tuần này anh đi công tác mà?\"",
      "title": "Điện thoại phụ của Vũ"
     }
    ],
    "scene": [
     {
      "gm": "Giờ chết thật khoảng 22:25 — sau khi cô lên gác nằm. Dấu hiệu tím tái gợi ý thuốc an thần quá liều. Ông Lực nói thêm: người mê thuốc an thần thì thở nông dần rồi ngừng — không hề 'ngáy khẽ' như ai đó kể.",
      "id": "V1-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Nguyên nằm im trên tấm nệm gác xép, mặt hướng vào vách. Người đã lạnh nhưng tay chân chưa cứng hẳn. Ông Lực xem qua rồi nói: \"Chết khoảng một tiếng, hơn một tiếng trước khi thằng Khang lên. Nhìn ngón tay cô ấy — tím tái. Giống người uống thuốc ngủ quá liều. Tôi từng thấy một thợ gỗ chết đúng như thế này.\"",
      "title": "Thi thể trên gác xép"
     },
     {
      "gm": "Chiếc chăn bị hung thủ đắp lên thi thể để dựng cảnh 'cô ấy đang ngủ say'.",
      "id": "V1-02",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Chiếc chăn Vũ mang lên lúc 22 giờ 35 được đắp lên người Nguyên — nhưng đắp rất lạ: hai tay cô nằm thẳng đuột trên mặt chăn, chăn kéo phẳng phiu như trải giường khách sạn. Người đang ngủ say không tự đắp chăn cho mình như thế. Ai đó đã đắp cho một người không còn cử động.",
      "title": "Chiếc chăn đắp lệch"
     },
     {
      "gm": "Báo thức này do chính Nguyên đặt lúc 21:32 trước cả bàn. Bài đăng hẹn giờ là thẻ twist T-01.",
      "id": "V1-03",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Điện thoại của Nguyên đặt úp cạnh gối. Báo thức 22 giờ 40 phát đoạn ghi âm giọng cô — trò đùa cô hay dùng với cả nhóm. Có một bài đăng được hẹn giờ lúc 0 giờ, chưa đăng.",
      "title": "Điện thoại của Nguyên"
     },
     {
      "gm": "Cặn trắng là bã thuốc an thần nghiền nát không tan hết — xem thêm thẻ lọ thuốc ở vòng 2.",
      "id": "V1-04",
      "kind": "Hỗ trợ",
      "loc": "Gác xép",
      "star": false,
      "text": "Cạnh nệm của Nguyên có một chiếc cốc sứ đã cạn — cốc cacao Vũ pha cho cô lúc chơi bài, cô mang theo lên gác. Đáy cốc còn một vệt cặn trắng mịn không tan, dù cacao đã nguội từ lâu.",
      "title": "Cốc cacao mang lên gác"
     }
    ],
    "twist": [
     {
      "gm": "Đòn bẻ hiểu lầm: nạn nhân không hề định vạch trần ai. Động cơ 'bịt miệng kẻ sắp tố cáo' sụp đổ — trừ với người mà sự thật nào cũng là án tử cho danh dự.",
      "id": "T-01",
      "kind": "Then chốt",
      "loc": "Gác xép",
      "star": false,
      "text": "Vũ mở khóa điện thoại của Nguyên. Bài đăng hẹn giờ không phải lời vạch trần. Đó là một video cô quay sẵn: cô xin lỗi mẹ Hương, nói đêm nay cô sẽ kể hết cho bạn bè nghe, và ngày mai cô sẽ tự ra cơ quan công an nhận phần lỗi của mình trong cái chết của Hương — phần lỗi mà đến giờ không ai trong nhóm biết cô mang theo. Cô không hề định tố cáo hay bêu rếu bất kỳ ai.",
      "title": "Bài đăng lúc 0 giờ"
     }
    ]
   },
   "characters": [
    {
     "age": 27,
     "color": "#3e6da8",
     "gender": "nam",
     "id": "NV1",
     "look": "Áo mưa vàng, lúc nào cũng cầm bản đồ",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín chuyện giấy phép lữ hành đã hết hạn. Thẻ P-K đang ở trong ba lô của bạn; nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, bạn được +2 điểm.",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Trần Minh Khang",
     "role": "Trưởng nhóm, chủ công ty trekking Đường Mòn Xanh",
     "room": "Phòng chính",
     "short": "Khang",
     "story": [
      "Tôi là Trần Minh Khang. Năm năm trước tôi là lớp trưởng; bây giờ tôi là người tổ chức chuyến đi này — ít nhất là trên danh nghĩa. Công ty trekking của tôi, Đường Mòn Xanh, nghe thì oách, thực ra đang chết dần: tour ít, nợ tiền thuê xe hai tháng, và tệ nhất — giấy phép lữ hành của tôi đã hết hạn từ tháng trước mà chưa gia hạn được vì thiếu giấy chứng nhận an toàn. Chuyến đi này, nói cho đúng, không có phép.",
      "Tuần trước, Nguyên nhắn cho tôi đúng một dòng: \"Em biết chuyện giấy phép rồi. Đêm đó em sẽ nói hết.\" Tôi đã mất ngủ ba đêm vì dòng tin ấy. Tôi hiểu nó theo cách tệ nhất: cô ấy sẽ phơi bày mọi thứ trước cả nhóm. Tôi đã định tối nay, trước nửa đêm, sẽ gặp riêng cô ấy để xin cô ấy đừng nói.",
      "Chiều nay, 19 giờ 45, tôi nghe Vũ và Nguyên cãi nhau ngoài hiên về cái \"bất ngờ lúc nửa đêm\" của cô ấy. Vũ gằn giọng: \"Em định phá nát cả nhóm này à?\" Nguyên chỉ cười, không trả lời.",
      "Tối nay: 20 giờ 30 đến 21 giờ 10, tôi ở ngoài hiên căng lại tấm bạt và hút thuốc — sàn hiên lúc đó còn khô. Sau 21 giờ, gió đổi hướng, mưa hắt thẳng vào hiên, ai đứng ngoài đó là ướt hết. 21 giờ, cả nhà ăn tối. Nguyên uống trà, đặt báo thức trêu cả nhà lúc 21 giờ 32, nói câu \"đúng 0 giờ\" rồi ngồi chơi bài. 21 giờ 28, Vũ vào bếp pha cacao cho cô ấy — 'làm lành', cậu ta nói. 21 giờ 50, Nguyên ngáp liên tục, nói buồn ngủ, 21 giờ 55 mang cốc lên gác nằm.",
      "Sau đó cả nhà chơi bài ở phòng chính. Vũ nói ra hiên hút thuốc khoảng 21 giờ 55 đến 22 giờ 15 — nhưng tôi ngồi quay mặt ra cửa hiên suốt, tôi không thấy ai ra hiên cả, và quần áo Vũ khô ráo khi cậu ta 'vào'. 22 giờ 35, Vũ cầm chăn lên gác, xuống nói cô ấy ngủ say, 'còn ngáy khẽ'. 22 giờ 40, giọng Nguyên từ điện thoại vang lên, cả nhà cười.",
      "23 giờ 5, mưa ngớt. Tôi lên gác trước nửa đêm để nói chuyện giấy phép với cô ấy. Cô ấy nằm im, chăn đắp phẳng phiu kỳ lạ. Người đã lạnh. Tôi hét lên. Tôi không giết Nguyên — nhưng tôi đã định xin cô ấy im lặng, và điều đó trông tệ thế nào thì tôi biết."
     ]
    },
    {
     "age": 25,
     "color": "#7a4f9d",
     "gender": "nữ",
     "id": "NV2",
     "look": "Áo len xám, nói năng nhỏ nhẹ",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Nguyên (+3 điểm).",
      "Giữ kín tin nhắn năm năm trước: đừng tự chia sẻ thẻ P-A cho ai trước khi hết vòng điều tra 2, và đừng để nó bị công khai (+2 điểm).",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Lê Phương Anh",
     "role": "Bạn thân của Nguyên từ nhỏ, nhân viên tiệm thuốc đông y",
     "room": "Phòng chính",
     "short": "Phương Anh",
     "story": [
      "Tôi là Lê Phương Anh. Người ta nói tôi hiền. Tôi làm ở tiệm thuốc đông y của gia đình — thực ra tôi lớn lên ở vùng núi, bà ngoại tôi là thầy lang; tôi nhận mặt được từng lá thuốc và từng lá độc trong rừng này trước khi biết đọc chữ.",
      "Tôi và Nguyên là bạn thân từ năm mười tuổi. Năm năm trước, trong chuyến cắm trại sinh viên, Hương mất trong đêm mưa ở chính cánh rừng này. Tôi mang một bí mật về đêm đó suốt năm năm, và tuần trước Nguyên tìm lại được chiếc điện thoại cũ của Hương. Cô ấy gửi tôi một ảnh chụp màn hình kèm dòng: \"Cậu còn nhớ cái này không? Đêm đó tớ sẽ nói hết. Cả phần của tớ nữa.\" Tôi đã sợ hãi cả tuần. Nhưng tôi không giết cô ấy.",
      "Tối nay: 20 giờ 35 đến 20 giờ 55, tôi phụ ông Lực nấu ăn trong bếp. 21 giờ, cả nhà ăn tối ở phòng chính. 21 giờ 15, Nguyên uống trà gừng từ bình hồng như mọi khi. 21 giờ 20, cô nói câu \"đúng 0 giờ\". 21 giờ 32, cô đặt báo thức 22 giờ 40 phát đoạn ghi âm giọng mình để trêu cả nhà. Khoảng 21 giờ 26, tôi vào bếp lấy bộ bài thì thấy Vũ đứng quay lưng ở mặt bếp, cạnh cốc cacao của Nguyên — anh ta giật mình, nói đang pha cacao làm lành với cô ấy. Tôi lấy bài rồi ra, không nghĩ gì.",
      "21 giờ 50, Nguyên ngáp, nói buồn ngủ lạ thường. Tôi còn trêu: 'Thuốc an thần của mày dạo này mạnh thế.' Cô ấy cười, mang cốc lên gác lúc 21 giờ 55. Sau đó tôi ngồi bên lò sưởi suốt. 22 giờ 35, Vũ cầm chăn lên gác, xuống nói cô ấy ngủ say, 'còn ngáy khẽ'. Tôi thấy lạ ngay lúc đó mà không hiểu vì sao — người uống thuốc an thần đủ liều thì ngủ không ngáy to như anh ta tả. 22 giờ 40, tiếng ghi âm của Nguyên vang lên, cả nhà cười.",
      "23 giờ 5, Khang lên gác rồi hét lên. Tôi chạy lên. Nhìn ngón tay tím tái của cô ấy, tôi hiểu ra trước mọi người: đó không phải giấc ngủ. Đó là thuốc — quá nhiều thuốc.",
      "Tôi không giết Nguyên. Nhưng tôi là người duy nhất trong nhà này đủ rành về thuốc để nhận ra cô ấy chết vì thứ gì — và tôi đã đứng cách cốc cacao của cô ấy hai bước chân lúc 21 giờ 26 mà không nhìn kỹ."
     ]
    },
    {
     "age": 26,
     "color": "#3f7d4e",
     "culprit": true,
     "gender": "nam",
     "id": "NV3",
     "look": "Áo thun đen, tay lúc nào cũng nghịch điện thoại",
     "missionsText": [
      "Thoát tội: cuối ván, số phiếu chọn bạn là hung thủ ít hơn một người khác (+3 điểm).",
      "Giữ kín chuyện nhắn tin với người khác: đừng tự chia sẻ thẻ P-V cho ai trước khi hết vòng điều tra 2, và đừng để nó bị công khai (+2 điểm).",
      "Có ít nhất một người khác chọn Khang là hung thủ (+1 điểm)."
     ],
     "name": "Nguyễn Tuấn Vũ",
     "role": "Bạn trai của Nguyên, kỹ sư phần mềm",
     "room": "Phòng chính",
     "short": "Vũ",
     "story": [
      "Tôi là Nguyễn Tuấn Vũ, bạn trai của Nguyên được hai năm. Ba tháng nay, tôi nhắn tin qua lại với một người con gái khác. Nguyên biết chuyện từ tuần trước — cô ấy đọc được tin nhắn khi tôi để quên điện thoại trên bàn bếp nhà cô ấy. Cô ấy không khóc, không làm ầm. Cô ấy chỉ nói một câu: \"Đêm đó, em sẽ nói hết.\" Và tối nay, lúc 19 giờ 45 ngoài hiên, chúng tôi cãi nhau to tiếng. Tôi gằn: \"Em định phá nát cả nhóm này à?\" Cả nhà đều nghe. Tôi tưởng \"nói hết\" nghĩa là cô ấy sẽ phơi bày chuyện của tôi trước cả nhóm, đúng nửa đêm, như một màn trả thù được hẹn giờ.",
      "Tôi không biết trong sổ tay của cô ấy có dòng \"Chuyện của Vũ: tha thứ. Nói riêng sau chuyến đi.\" Tôi không bao giờ hỏi. Tôi chỉ biết sợ.",
      "Tối nay, 21 giờ 28, trong lúc cả nhà dọn bàn chơi bài ở phòng chính, tôi vào bếp 'pha cacao cho Nguyên' — một cử chỉ làm lành sau trận cãi nhau. Tôi biết cô ấy uống thuốc an thần mỗi tối; lọ thuốc để trong túi đồ cá nhân của cô ấy ở ba lô, tôi đã thấy nhiều lần. Tôi lấy vỉ thuốc trong lọ, bóc sáu viên, nghiền nát bằng thìa trên mặt bếp, khuấy vào cốc cacao nóng của cô ấy. Tay tôi run đến mức làm rơi một ít bột ra kệ. Phương Anh bước vào lấy bộ bài lúc đó — tôi vội quay lưng, che cái cốc. Cô ấy không để ý.",
      "21 giờ 35, tôi đưa cốc cacao cho Nguyên giữa ván bài. Cô uống gần hết, còn khen 'hôm nay anh pha ngọt thế'. 21 giờ 50, cô ngáp, nói buồn ngủ quá, chắc tại viên thuốc tối nay mạnh. 21 giờ 55, cô mang theo chiếc cốc lên gác nằm. Tôi ngồi chơi bài mà đếm từng phút. Tôi biết sáu viên cộng với viên cô đã uống lúc tối sẽ làm cô ngừng thở trong mê man — trông như ngủ say.",
      "22 giờ 35, tôi cầm chăn lên gác. Cô ấy đã chết — người còn ấm nhưng không còn thở. Tôi đắp chăn lên người cô ấy, kéo phẳng phiu như người ta đắp cho người ngủ, rồi xuống nói với cả nhà: \"Nó ngủ say lắm, còn ngáy khẽ nữa.\" Tôi nói dối cả chi tiết tiếng ngáy cho nó thật. 22 giờ 40, báo thức ghi âm của cô ấy vang lên — trò đùa cô đặt từ lúc ăn tối — cả nhà cười, tôi cũng cười. Không ai lên nữa.",
      "23 giờ 5, Khang lên gác rồi hét lên. Tôi chạy lên thứ hai, gào khóc như một thằng bạn trai vừa mất người yêu. Thật ra tôi đã mất cô ấy từ lúc 22 giờ 35 — không, từ lúc tôi nghiền viên thuốc đầu tiên. Tôi đã giết cô ấy để chôn một bí mật mà cô ấy vốn đã tha thứ cho tôi."
     ]
    },
    {
     "age": 58,
     "color": "#8a6d3b",
     "gender": "nam",
     "id": "NV4",
     "look": "Áo vải thô bạc màu, ít nói, mắt rất tinh",
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết cô bé (+3 điểm).",
      "Tự tay đưa bức ảnh cuối cùng trong máy ảnh của Hương (thẻ P-L) ra cho cả bàn xem trước khi bỏ phiếu (+2 điểm).",
      "Cuối ván, bạn không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ],
     "name": "Sáu Lực",
     "role": "Thợ săn, chủ căn nhà gỗ giữa rừng",
     "room": "Phòng ông Lực",
     "short": "Ông Lực",
     "story": [
      "Tôi là Sáu Lực. Tôi ở căn nhà này từ khi vợ tôi mất, sống bằng nghề săn và hái thuốc rừng. Người ta trong vùng gọi tôi là \"ông Lực khó tính\". Tôi không khó tính. Tôi chỉ không còn gì để nói với người đời nữa.",
      "Năm năm trước, con trai tôi, A Sáu, dẫn một đoàn sinh viên đi rừng — chính là bốn đứa này, thêm một đứa con gái nữa tên Hương. Đêm mưa, con bé ngã xuống khe chết. Đoàn sinh viên khai con bé tự đi một mình. Công ty tour kỷ luật con tôi vì \"bỏ mặc khách\", dân làng nhìn nó như đứa làm chết người. Nó bỏ làng đi làm gỗ thuê, và hai năm sau chết trong một vụ tai nạn đốn gỗ ở rừng khác. Tôi chôn nó sau nhà, cạnh mẹ nó.",
      "Tôi chưa bao giờ tin câu chuyện \"con bé tự đi một mình\". Đêm đó, chính tôi là người xuống khe đưa xác con bé lên. Trong ba lô của nó có chiếc máy ảnh hỏng mà nó nhặt được ở gần đường mòn, chắc của đoàn sinh viên đánh rơi. Tôi giữ chiếc máy ảnh và chiếc vòng tay đứt của con bé trong hộp thiếc ở kho củi suốt năm năm, không biết để làm gì. Tối nay, khi bốn đứa nó gõ cửa xin trú mưa, tôi nhận ra chúng ngay từ cái nhìn đầu tiên. Tôi mở cửa. Tôi muốn nghe chúng nói chuyện với nhau một đêm. Tôi muốn biết sự thật trước khi tôi chết.",
      "Nhưng tôi không giết ai. Tối nay: tôi nấu ăn trong bếp đến 20 giờ 40, rồi ra kho củi chẻ thêm củi đến gần 21 giờ. Tôi ăn tối cùng cả nhà. Sau 22 giờ tôi ngồi bên lò sưởi trong phòng chính — tôi không lên gác, không vào bếp. Khi cậu Khang hét lên lúc 23 giờ 5, tôi xem thi thể và biết ngay: cô bé chết khoảng một tiếng, hơn một tiếng rồi, và ngón tay tím tái thế kia là dấu của thuốc ngủ quá liều — tôi từng khiêng một thợ gỗ chết y hệt. Lọ lá ngón của tôi còn nguyên tám lá, tôi đếm trước mặt cả nhà.",
      "Tôi không giết cô bé. Tôi chỉ là một người cha đã chờ năm năm để nghe một câu nói thật."
     ]
    }
   ],
   "hints": [
    "Ai là người cuối cùng khẳng định cô ấy còn sống — và lời khẳng định đó có chi tiết nào không thể có ở một người chết vì thuốc an thần?",
    "Cốc cacao do ai pha, và lọ thuốc của chính nạn nhân vơi đi mấy viên so với lẽ ra phải còn?",
    "Sổ tay của Nguyên cho thấy cô ấy định xử lý chuyện của Vũ thế nào. Ai đã không bao giờ đọc được dòng đó?"
   ],
   "scoring": {
    "culpritBallot": true,
    "innocent": {
     "culprit": 3,
     "motive": 1,
     "time": 1
    },
    "missions": {
     "NV1": [
      {
       "card": "P-K",
       "pts": 2,
       "text": "Giữ kín được chuyện giấy phép lữ hành hết hạn",
       "type": "cardHidden"
      },
      {
       "pts": 1,
       "text": "Khang không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV1"
      }
     ],
     "NV2": [
      {
       "card": "P-A",
       "noGive": true,
       "pts": 2,
       "text": "Không tự chia sẻ P-A trước khi hết vòng 2",
       "type": "kept",
       "until": "search2"
      },
      {
       "pts": 1,
       "text": "Phương Anh không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV2"
      }
     ],
     "NV3": [
      {
       "pts": 3,
       "text": "Thoát tội: phiếu chọn Vũ ít hơn một người khác",
       "type": "escape",
       "who": "NV3"
      },
      {
       "card": "P-V",
       "noGive": true,
       "pts": 2,
       "text": "Không tự chia sẻ P-V trước khi hết vòng 2",
       "type": "kept",
       "until": "search2"
      },
      {
       "min": 1,
       "pts": 1,
       "text": "Có người khác chọn Khang là hung thủ",
       "type": "votedFor",
       "who": "NV1"
      }
     ],
     "NV4": [
      {
       "card": "P-L",
       "pts": 2,
       "text": "Tự tay đưa bức ảnh cuối cùng (P-L) ra trước cả bàn trước khi bỏ phiếu",
       "type": "shown"
      },
      {
       "pts": 1,
       "text": "Ông Lực không bị nhiều phiếu nhất",
       "type": "notTopVoted",
       "who": "NV4"
      }
     ]
    }
   },
   "solution": {
    "chain": [
     [
      "Giờ chết thật bị lời 'ngáy khẽ' che giấu",
      "Ông Lực khẳng định lúc 23 giờ 05 cô đã chết khoảng một tiếng, hơn một tiếng — tức khoảng 22 giờ 25 — với ngón tay tím tái, dấu hiệu thuốc an thần quá liều (V1-01). Tiếng nói 22 giờ 40 chỉ là báo thức ghi âm do chính Nguyên đặt lúc 21 giờ 32 (V2-05)."
     ],
     [
      "Chiếc chăn tố cáo người đắp",
      "Chăn được đắp phẳng phiu, hai tay cô nằm thẳng trên mặt chăn (V1-02). Người ngủ say không tự đắp chăn như thế — và người chết vì thuốc an thần thì thở nông dần rồi ngừng, không 'ngáy khẽ' như Vũ kể (V1-01). Vũ lên gác lúc 22 giờ 35, mười phút sau khi cô chết, và dựng cảnh cô đang ngủ."
     ],
     [
      "Hung khí là thuốc của chính nạn nhân",
      "Lọ thuốc an thần của Nguyên ghi 20 viên, tối nay phải còn 18 — đếm chỉ còn 12, thiếu đúng 6 viên (V2-01). Đáy cốc cacao cô mang lên gác còn cặn trắng không tan (V1-04) — bã thuốc nghiền; chiếc thìa pha cacao còn bám bột trắng trong rãnh cán (V2-06). Và trong túi hoodie của Vũ: một vỉ thuốc đã bóc trống đúng 6 ô (V2-04)."
     ],
     [
      "Chỉ Vũ ở một mình với cốc cacao",
      "21 giờ 28, Phương Anh vào bếp lấy bộ bài và thấy Vũ quay lưng ở mặt bếp, che cốc cacao của Nguyên. Không ai khác chạm vào cốc đó trước khi Vũ tự tay đưa cho Nguyên lúc 21 giờ 35 giữa ván bài."
     ],
     [
      "Bằng chứng ngoại phạm ở hiên là giả",
      "Vũ nói 21 giờ 55–22 giờ 15 anh ta ra hiên hút thuốc. Nhưng từ 21 giờ, mưa hắt thẳng vào hiên, sàn ướt đẫm tận vách (V1-11) — ai đứng đó cũng ướt từ đầu gối xuống, còn quần áo Vũ khô ráo và bao thuốc trong túi anh ta khô nguyên (V2-04). Khang ngồi quay mặt ra cửa hiên suốt và không thấy ai ra."
     ],
     [
      "Động cơ — và sự thật cay đắng",
      "Vũ sợ 'nói hết' lúc 0 giờ là màn phơi bày chuyện nhắn tin của anh ta (P-V, V2-07). Nhưng sổ tay của Nguyên viết rõ: 'Chuyện của Vũ: tha thứ. Nói riêng sau chuyến đi' (V1-10), và bài đăng 0 giờ (T-01) chỉ là lời xin lỗi cùng ý định tự thú phần lỗi của chính cô. Vũ giết người con gái đã tha thứ cho mình."
     ],
     [
      "Những người còn lại",
      "Khang có động cơ giấy phép — nhưng anh là người lên gác phát hiện và gọi cả nhà, và không chạm vào cốc cacao. Phương Anh rành thuốc — nhưng chính cô là người nhận ra dấu hiệu quá liều và kể lại việc thấy Vũ ở bếp. Ông Lực có cả tủ thuốc rừng — nhưng lọ lá ngón của ông còn nguyên 8 lá (V1-05), và ông không rời lò sưởi sau 22 giờ."
     ]
    ],
    "debrief": [
     "Đâu là manh mối bạn đã bỏ qua?",
     "Chi tiết 'ngáy khẽ' giúp Vũ hay hại Vũ? Vì sao hung thủ hay bịa thêm một chi tiết thừa?",
     "Nếu Vũ đọc được dòng 'tha thứ' trong sổ tay Nguyên trước đêm nay, chuyện gì đã khác?"
    ],
    "epilogue": [
     {
      "say": "Ông Lực đặt hộp thiếc lên bàn. \"Năm năm tôi chờ nghe một câu thật. Thằng bé này thì giết người vì một câu nói dối tự nó bịa ra trong đầu.\"",
      "who": "NV4"
     },
     {
      "say": "Khang lắc đầu chậm rãi. \"Nó pha cacao, nó đắp chăn, nó kể cả tiếng ngáy. Từng đó công sức — để giấu một chuyện con bé đã tha thứ từ tuần trước.\"",
      "who": "NV1"
     },
     {
      "say": "Phương Anh cầm cuốn sổ tay của Nguyên, dừng ở dòng chữ bị gạch đi. \"Cô ấy viết 'tha thứ' rồi. Chỉ cần mày hỏi cô ấy một câu thôi, Vũ. Một câu thôi.\"",
      "who": "NV2"
     },
     {
      "say": "Vũ ngồi sụp xuống cạnh lò sưởi, mặt vùi trong hai bàn tay. \"Cô ấy khen cốc cacao hôm nay ngọt... Tôi đứng nhìn cô ấy uống. Đứng nhìn.\"",
      "who": "NV3"
     }
    ],
    "summary": "Hung thủ là Nguyễn Tuấn Vũ. Lúc 21 giờ 28, anh ta vào bếp 'pha cacao làm lành' cho Nguyên và nghiền sáu viên thuốc an thần của chính cô — lấy từ lọ thuốc trong ba lô của cô — khuấy vào cốc cacao nóng. Nguyên uống lúc 21 giờ 35, lên gác nằm lúc 21 giờ 55, và ngừng thở trong mê man khoảng 22 giờ 25. Lúc 22 giờ 35, Vũ mang chăn lên, đắp lên thi thể cho ra cảnh 'đang ngủ say', rồi xuống nói dối rằng cô 'còn ngáy khẽ'. Động cơ: ba tháng nay Vũ nhắn tin với người khác; Nguyên đã biết, và câu 'đêm đó em sẽ nói hết' khiến anh ta tin rằng nửa đêm mình sẽ bị phơi bày trước cả nhóm. Anh ta không biết Nguyên đã viết trong sổ tay: 'Chuyện của Vũ: tha thứ. Nói riêng sau chuyến đi.'"
   }
  }
 },
 "welcome": "Chào mừng đến căn nhà gỗ giữa rừng. Đêm nay mưa to lắm. Ngồi xuống bên lò sưởi đi."
};
