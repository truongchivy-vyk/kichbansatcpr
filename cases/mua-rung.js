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
 "welcome": "Chào mừng đến căn nhà gỗ giữa rừng. Đêm nay mưa to lắm. Ngồi xuống bên lò sưởi đi."
};
