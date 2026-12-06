# Phần 2 "Người thứ sáu" (tác giả: chủ dự án, file Word Hoa-Su-Phan-2-Nguoi-thu-sau.docx) cho phòng VIP 1.
# python3 tools/bien-the/p2-nguoi-thu-sau.py <bản chữ của file Word (pandoc -t plain --wrap=none)>
# Sinh tools/vu-an/bien-the/hoa-su-P2.json rồi chạy tools/make_case.py tools/vu-an/hoa-su.json.
import sys, json, os, re, copy
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
B = json.load(open(os.path.join(ROOT, "tools/vu-an/hoa-su.json"), encoding="utf-8"))
P = [p.strip() for p in re.split(r"\n\s*\n", open(sys.argv[1], encoding="utf-8").read()) if p.strip()]

def after(head, start=0):
    i = P.index(head, start); return i
def block(head, stop_heads, start=0):
    i = P.index(head, start) + 1; out = []
    while i < len(P) and P[i] not in stop_heads and not re.match(r"^\d\d / ", P[i]): out.append(P[i]); i += 1
    return out

# ---------- nhân vật ----------
NV = {"Q": "NV1", "L": "NV2", "H": "NV3", "D": "NV4", "T": "NV5"}
names = {"Q": "Lương Minh Quân", "L": "Hà Thu Lan", "H": "Đỗ Văn Hiền", "D": "Tô Ngọc Diệp", "T": "Mai Văn Tư"}
roles = {"NV1": "Con trai ông Thịnh, người được kỳ vọng kế nghiệp", "NV2": "Vợ kế ông Thịnh, từng hát phòng trà",
         "NV3": "Bác sĩ lâu năm của gia đình", "NV4": "Thư ký của ông Thịnh", "NV5": "Quản gia, làm việc hơn ba mươi năm"}
chars = []
for k, nid in NV.items():
    base = copy.deepcopy(next(c for c in B["characters"] if c["id"] == nid))
    base.pop("culprit", None); base.pop("accomplice", None)
    h = P.index("03 / HỒ SƠ RIÊNG • Q") if k == "Q" else P.index({"L": "04", "H": "05", "D": "06", "T": "07"}[k] + " / HỒ SƠ RIÊNG • " + k)
    i = P.index(names[k], h) + 1; story = []
    while not P[i].startswith(("Điều có thể công khai", "Lời khai bề mặt")): story.append(P[i]); i += 1
    pub_head = P[i]; i += 1; pub = []
    while not P[i].startswith("Nhiệm vụ riêng"): pub.append(P[i]); i += 1
    miss = P[i + 1]
    lead = "Điều tôi có thể nói ngay từ đầu: " if pub_head.startswith("Điều có thể") else "Lời khai tôi sẽ đưa ra trước mọi người: "
    story.append(lead + " ".join(pub))
    base["story"] = story
    # "+2: ...; +1: .... Câu thêm." -> các dòng nhiệm vụ
    parts = re.split(r";\s*(?=\+\d)", miss)
    last = parts[-1]; extra = ""
    m = re.match(r"(\+\d: .*?\.)\s+(.*)$", last)
    if m: parts[-1], extra = m.group(1), m.group(2)
    base["missionsText"] = [p.strip().rstrip(".") + "." for p in parts] + ([extra] if extra else [])
    base["role"] = roles[nid]
    if nid == "NV2":
        base["culprit"] = True
        base["missionsText"].insert(0, "+3: thoát tội. Bạn được 3 điểm nếu ở câu 1 của phiếu, số người chọn bạn thấp hơn số người chọn một nhân vật khác (chỉ tính phiếu của 4 người kia).")
    chars.append(base)

# ---------- thẻ ----------
def card_at(cid):
    for i, p in enumerate(P):
        if p.startswith(cid + " · "):
            parts = [x.strip() for x in p.split(" · ")]
            loc, title = (parts[1], parts[2]) if len(parts) == 3 else ("", parts[1].split(" (")[0])
            return {"id": cid, "loc": loc, "title": title, "text": P[i + 1]}
    raise KeyError(cid)
LOC = {"Phòng luật sư": "Phòng luật sư", "Trong cặp": "Chiếc cặp da"}
GM = {
    "R1-01": ("Then chốt", "Góc rách của tờ đối chiếu viền đỏ (khớp R2-05). Tờ giấy Lan mang lên lúc 23:10."),
    "R1-10": ("Hỗ trợ", "Người hẹn cuối, sau 23:10, là người có tờ đối chiếu quỹ: Lan."),
    "R1-08": ("Hỗ trợ", "Lan nhận tờ đối chiếu viền đỏ lúc 20:45."),
    "R1-07": ("Nhiễu", "Diệp có động cơ lấy cặp, không phải giết người."),
    "R1-03": ("Nhiễu", "Quân gặp luật sư 22:40 đến 22:47, khi ông còn sống."),
    "R1-04": ("Hỗ trợ", "Hiền ở nhà kính 23:10 đến 23:25 cùng Thịnh và Tư (xác nhận ở R2-04)."),
    "R2-01": ("Then chốt", "Cuộc đối đầu xảy ra sau mốc radio 23:15; người đối diện đòi bản gốc và không muốn gánh hết: Lan."),
    "R2-02": ("Hỗ trợ", "Diệp lấy cặp lúc khoảng 22:50, khi luật sư còn sống. Người lấy cặp không phải hung thủ."),
    "R2-03": ("Then chốt", "Trần Ngọc Mai (Lan) ký nhận thay năm 1984; Khải cùng phê duyệt. Động cơ của Lan, minh oan cho cha Diệp."),
    "R2-04": ("Then chốt", "Loại Hiền và Tư khỏi khoảng 23:10 đến 23:25. Ông Thịnh còn sống ở nhà kính."),
    "R2-05": ("Then chốt", "Khớp góc rách R1-01: tờ giấy nằm trong phòng Lan."),
    "R2-06": ("Hỗ trợ", "Cha ruột của Quân là Hiền, mẹ là bà Ngân."),
    "R2-07": ("Then chốt", "Lan chính là Trần Ngọc Mai, người dùng thân phận của chị."),
    "R2-08": ("Hỗ trợ", "Lời khai của Quân: ngoại phạm với Diệp 23:12 đến 23:24, thấy Lan mang phong thư lên 23:09."),
    "R2-09": ("Hỗ trợ", "Lời khai của Diệp: thấy Lan từ cầu thang đi về phòng nhạc lúc 23:24."),
}
def mk(cid, star=False, loc=None):
    c = card_at(cid); c["loc"] = loc or LOC.get(c["loc"], c["loc"]); k, g = GM.get(cid, ("Hỗ trợ", ""))
    c.update({"kind": k, "gm": g, "star": star}); return c
scene = [mk(x) for x in ["C01", "C02", "C03"]]
r1 = [mk("R1-%02d" % i) for i in range(1, 11)]
twist = [mk("B01"), mk("B02")]
core = {"R2-01", "R2-02", "R2-03", "R2-04", "R2-05", "R2-06", "R2-07"}
r2 = [mk(x, x in core) for x in ["R2-01", "R2-02", "R2-03", "R2-04", "R2-05", "R2-06", "R2-07", "R2-10"]]
# R2-06 nằm trong cặp
for c in r2:
    if c["id"] == "R2-06": c["loc"] = "Chiếc cặp da"
# thẻ riêng: P-x phát lúc đọc kịch bản; lời khai R2-08/R2-09 là của Quân/Diệp, phát đầu vòng 2, tự bấm công khai = đồng ý khai
pp = P[P.index("P-Q / P-L / P-H / P-D / P-T · Thẻ riêng") + 1]
ptext = dict(re.findall(r"(P-[QLHDT]): (.*?)(?= P-[QLHDT]:| Mỗi thẻ|$)", pp))
ptitle = {"P-Q": "Lá thư của mẹ", "P-L": "Tờ đối chiếu viền đỏ (bản rách)", "P-H": "Thư bà Ngân gửi Hiền", "P-D": "Lời nhờ của luật sư", "P-T": "Bản sao giấy xác nhận năm 1961"}
ploc = {"P-Q": "Phòng Quân", "P-L": "Phòng Lan", "P-H": "Phòng Hiền", "P-D": "Phòng Diệp", "P-T": "Phòng Tư"}
ptext["P-L"] = ptext["P-L"].replace("nội dung như R2-05", "yêu cầu người ký nhận năm 1984 chịu trách nhiệm riêng, dòng đề tên Trần Ngọc Mai. Đây là cùng một tờ giấy với R2-05")
private = []
for k in "QLHDT":
    pid = "P-" + k
    private.append({"id": pid, "owner": NV[k], "dealAt": "read", "loc": ploc[pid], "title": ptitle[pid], "text": ptext[pid].strip().rstrip("."), "kind": "Bí mật", "gm": "", "star": False})
r08 = mk("R2-08"); r09 = mk("R2-09")
r08.update({"owner": "NV1", "dealAt": "search2", "title": "Lời khai của Quân", "loc": "Lời khai",
            "text": "23:12 đến 23:24 tôi ở phòng lưu trữ cùng Diệp, chúng tôi cùng đọc giấy và không ai rời phòng. Trước đó, 23:09, ở chân cầu thang chính, tôi thấy bà Lan cầm một phong thư viền đỏ đi lên tầng hai. Bà bảo lên lấy khăn."})
r09.update({"owner": "NV4", "dealAt": "search2", "title": "Lời khai của Diệp", "loc": "Lời khai",
            "text": "23:12 đến 23:24 tôi ở phòng lưu trữ cùng Quân. 23:24 tôi thấy bà Lan ở chân cầu thang chính, tay cầm phong thư viền đỏ, đi về phòng nhạc."})
private += [r08, r09]
e01 = card_at("E01"); e01.update({"loc": "Phòng khách", "kind": "Hỗ trợ", "gm": "", "star": False})
cards = {"scene": scene, "r1": r1, "twist": twist, "r2": r2, "final": [e01], "private": private}

locations = {"r1": ["Phòng luật sư", "Phòng nhạc", "Phòng Quân", "Phòng Hiền", "Phòng lưu trữ", "Phòng Tư", "Phòng Diệp", "Phòng Lan", "Hành lang cánh đông"],
             "r2": ["Phòng luật sư", "Phòng lưu trữ", "Chiếc cặp da", "Nhà kính", "Phòng Lan", "Phòng Tư"]}
mp = {"floors": [
    {"name": "Tầng 1", "rooms": [{"name": "Phòng ăn", "loc": None}, {"name": "Phòng khách", "loc": None}, {"name": "Phòng nhạc", "loc": "Phòng nhạc"}, {"name": "Bếp", "loc": None},
                                 {"name": "Phòng Tư", "loc": "Phòng Tư"}, {"name": "Phòng Diệp", "loc": "Phòng Diệp"}, {"name": "Thư phòng", "loc": None},
                                 {"name": "Phòng lưu trữ", "loc": "Phòng lưu trữ"}, {"name": "Hành lang cánh đông", "loc": "Hành lang cánh đông"}]},
    {"name": "Nhà kính cũ (nối thư phòng)", "rooms": [{"name": "Nhà kính", "loc": "Nhà kính"}]},
    {"name": "Tầng 2", "rooms": [{"name": "Phòng Quân", "loc": "Phòng Quân"}, {"name": "Phòng Lan", "loc": "Phòng Lan"}, {"name": "Phòng Hiền", "loc": "Phòng Hiền"}, {"name": "Phòng luật sư", "loc": "Phòng luật sư"}]}]}

# ---------- bối cảnh ----------
intro = block("Giới thiệu vụ án", []) 
intro = [p for p in intro if p != "Quy ước tác phẩm"]
intro = intro[:intro.index(next(p for p in intro if p.startswith("Đây là vụ án độc lập")))] if any(p.startswith("Đây là vụ án độc lập") for p in intro) else intro
intro = [P[P.index("Đà Lạt · Đêm giao thừa 31/12/1996 · Kịch bản sát cho 5 người chơi") + 1]] + intro
intro.append("Không gian. " + P[P.index("Không gian") + 1])
intro.append("Quy luật đêm giao thừa. " + P[P.index("Quy luật đêm giao thừa") + 1])

# ---------- giai đoạn ----------
phases = [
    {"key": "intro", "name": "Mở màn", "minutes": 5, "ambience": "dark", "scene": "Biệt thự Hoa Sứ, 23:40", "narrate": "intro", "help": "Nghe quản trò kể lại đêm giao thừa. Đọc kỹ luật chơi bên dưới."},
    {"key": "read", "name": "Đọc kịch bản", "minutes": 10, "ambience": "clock", "scene": "Mỗi người một góc", "narrate": "read", "showScript": True, "help": "Đọc kỹ kịch bản riêng và thẻ riêng trong mục Manh mối. Không nói chuyện."},
    {"key": "intros", "name": "Tự giới thiệu và chất vấn", "minutes": 10, "ambience": "fire", "scene": "Phòng khách", "narrate": "intros", "spotlight": {"seconds": 90, "startAtRemaining": None, "label": "Lời khai"}, "help": "Lần lượt tự giới thiệu và nói mình đã ở đâu sau bữa tối. Bấm 'Tôi nói xong' để chuyển người, rồi chất vấn tự do."},
    {"key": "search1", "name": "Điều tra vòng 1", "minutes": 15, "ambience": "dark", "scene": "Khắp biệt thự", "narrate": "search1", "reveal": "scene", "search": {"round": "r1", "perPlayer": 2, "ownRoom": True, "autoPublic": True}, "help": "Mỗi người 2 lượt. Thẻ tìm được mở cho cả bàn ngay."},
    {"key": "talk1", "name": "Bước ngoặt", "minutes": 8, "ambience": "fire", "scene": "Phòng khách", "narrate": "talk1", "reveal": "twist", "help": "Hai thẻ bước ngoặt đã mở. Thảo luận. Có thể nhắn riêng, gửi riêng thẻ của mình cho người khác."},
    {"key": "search2", "name": "Điều tra vòng 2", "minutes": 20, "ambience": "dark", "scene": "Gần nửa đêm", "narrate": "search2", "search": {"round": "r2", "perPlayer": 2, "ownRoom": False, "autoPublic": True}, "revealStarsAtEnd": True, "help": "Mỗi người 2 lượt, không lục phòng của mình. Được trao đổi thẻ riêng và đối chất. Thẻ cốt lõi chưa ai tìm sẽ tự mở cuối vòng."},
    {"key": "talk2", "name": "Thảo luận cuối", "minutes": 10, "ambience": "clock", "scene": "Sắp giao thừa", "narrate": "talk2", "hints": True, "spotlight": {"seconds": 60, "startAtRemaining": 300, "label": "Kết luận"}, "help": "Thảo luận. Khi còn 5 phút, mỗi người có 1 phút nói kết luận. Có thể bấm 'Xin gợi ý' (cần quá nửa bàn đồng ý)."},
    {"key": "vote", "name": "Bỏ phiếu", "minutes": 6, "ambience": "heart", "scene": "Phiếu kín", "narrate": "vote", "vote": True, "help": "Trả lời đủ 5 câu. Kết quả mở khi mọi người đã nộp hoặc hết giờ."},
    {"key": "reveal", "name": "Giao thừa", "minutes": 0, "ambience": "fire", "scene": "Nửa đêm", "narrate": "reveal", "reveal": "final", "final": True, "help": "Đáp án, điểm và lá thư của ông Thịnh."},
]

# ---------- lời dẫn (chỉ diễn lại phần giới thiệu công khai) ----------
N = {
 "intro": [
  {"sfx": "wind", "pause": 1.0},
  {"say": "Đà Lạt. Đêm giao thừa, ba mươi mốt tháng mười hai, năm một nghìn chín trăm chín mươi sáu.", "mood": "slow"},
  {"say": "Biệt thự Hoa Sứ chìm trong sương lạnh cuối năm. Ông Lương Bá Thịnh triệu tập năm người thân cận đến dự bữa tối."},
  {"say": "Vị khách đặc biệt là luật sư Phạm Văn Khải, người đã giữ giấy tờ của gia đình gần hai mươi năm. Trên bàn có sáu phong thư."},
  {"sfx": "glass", "say": "Giữa bữa, luật sư đặt chiếc cặp da nâu lên bàn."},
  {"say": "Trong nhà này, có người đang sống bằng một thân phận không thuộc về mình. Có người đã hưởng những thứ vốn dĩ không phải của họ. Đúng nửa đêm, tôi sẽ nói hết.", "mood": "slow"},
  {"say": "Ông Thịnh không phản bác. Ông chỉ yêu cầu mọi người có mặt đông đủ lúc giao thừa.", "mood": "slow"},
  {"pause": 1.2},
  {"sfx": "doorCreak", "say": "Mười một giờ bốn mươi, Quân và bác sĩ Hiền lên mời luật sư xuống. Cửa phòng khách tầng hai khép hờ.", "mood": "tense"},
  {"sfx": "sting", "vfx": "flash", "say": "Luật sư nằm bất động cạnh bàn làm việc. Đã tử vong.", "mood": "shock"},
  {"say": "Chiếc cặp da nâu biến mất. Chiếc máy cassette trên bàn vẫn còn cuộn băng.", "mood": "slow"},
  {"say": "Và ông Thịnh... không có mặt ở bất cứ phòng nào mọi người đã tìm.", "mood": "whisper"},
  {"say": "Đường xuống đèo bị chặn vì sạt đất. Điện thoại mất tín hiệu. Công an chưa thể tới trước sáng.", "mood": "slow"},
  {"say": "Các người phải tìm ra hung thủ, chiếc cặp da, và ông Thịnh. Nhưng không phải ai cũng muốn tất cả sự thật được công bố.", "mood": "whisper"}],
 "read": [
  {"sfx": "clockStrike", "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.", "audio": "read-0", "mood": "slow"},
  {"say": "Trong mục Manh mối, mỗi người có một thẻ riêng chỉ mình thấy. Giữ kín, gửi riêng, hay công khai, là quyền của bạn."}],
 "intros": [{"sfx": "fireCrackle", "say": "Mọi người tụ lại phòng khách. Lần lượt từng người, hãy nói mình là ai, và sau bữa tối, mình đã ở đâu."}],
 "search1": [
  {"say": "Ba điều đầu tiên, ai bước vào phòng luật sư cũng thấy. Thi thể. Phong thư của luật sư. Và chiếc máy cassette.", "sfx": "paper"},
  {"say": "Mỗi người được lục soát hai lần. Thứ gì tìm thấy sẽ được mở cho cả bàn."}],
 "talk1": [
  {"sfx": "sting", "say": "Hai thẻ mới đã được mở. Thân thế của Quân, và khoản bồi thường năm một nghìn chín trăm tám mươi tư.", "mood": "tense"},
  {"say": "Người lấy chiếc cặp... chưa chắc là người gây án.", "mood": "whisper"}],
 "search2": [
  {"sfx": "doorCreak", "say": "Gần nửa đêm. Các phòng riêng, nhà kính và chiếc cặp da giờ có thể kiểm tra. Mỗi người hai lượt, không ai được lục phòng của chính mình.", "mood": "slow"},
  {"say": "Quân và Diệp vừa nhận được lời khai của mình trong mục Manh mối. Muốn khai hay không, tùy các người.", "mood": "whisper"}],
 "talk2": [{"sfx": "clockStrike", "say": "Sắp giao thừa. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói kết luận của mình."}],
 "vote": [{"sfx": "heartbeat", "say": "Đến lúc bỏ phiếu. Năm câu hỏi. Ai đã giết luật sư Khải?", "mood": "slow"}],
 "reveal": [{"sfx": "chime1", "say": "Tiếng chuông giao thừa vọng từ chiếc radio trong phòng khách. Cánh cửa hành lang mở ra.", "mood": "calm"}],
}

# ---------- phiếu, điểm ----------
ballot = {
  "order": ["culprit", "bag", "time", "motive", "identity"],
  "culprit": {"label": "Ai giết luật sư Khải?", "answer": "NV2", "scoreText": "Đúng người giết luật sư"},
  "bag": None,
  "time": {"label": "Ông Thịnh ở đâu?", "short": "Ông Thịnh ở", "options": [{"id": "kinh", "text": "Nhà kính"}, {"id": "xe", "text": "Nhà xe"}, {"id": "thu", "text": "Thư phòng"}, {"id": "ngu", "text": "Phòng ngủ"}, {"id": "roi", "text": "Đã rời khu nhà"}], "answer": "kinh", "scoreText": "Đúng nơi ông Thịnh ở"},
  "motive": {"label": "Cha mẹ ruột của Quân là ai?", "short": "Cha mẹ Quân", "options": [{"id": "hn", "text": "Hiền và bà Ngân"}, {"id": "tn", "text": "Thịnh và bà Ngân"}, {"id": "tl", "text": "Thịnh và Lan"}, {"id": "hl", "text": "Hiền và Lan"}, {"id": "kxd", "text": "Không xác định"}], "answer": "hn", "scoreText": "Đúng cha mẹ ruột của Quân"},
  "extra": [
    {"id": "bag", "label": "Ai lấy chiếc cặp da?", "short": "Lấy cặp", "options": "characters", "answer": "NV4", "pts": 1, "scoreText": "Đúng người lấy cặp"},
    {"id": "identity", "label": "Ai đang dùng thân phận của người khác?", "short": "Thân phận giả", "options": "characters", "answer": "NV2", "pts": 1, "scoreText": "Đúng người dùng thân phận khác"}],
}
del ballot["bag"]
scoring = {"innocent": {"culprit": 3, "time": 1, "motive": 1}, "culpritBallot": True, "missions": {
  "NV1": [{"type": "given", "items": [{"card": "P-H", "from": "NV3", "to": "NV1"}, {"card": "P-T", "from": "NV5", "to": "NV1"}], "pts": 2, "text": "Nhận riêng P-H từ Hiền và P-T từ Tư trước khi bỏ phiếu"},
          {"type": "kept", "card": "P-Q", "until": "search1", "pts": 1, "text": "Không tự công khai P-Q trước khi hết vòng 1"}],
  "NV2": [{"type": "escape", "who": "NV2", "pts": 3, "text": "Thoát tội: phiếu chọn Lan ít hơn một người khác"},
          {"type": "kept", "card": "P-L", "until": "search1", "noGive": True, "pts": 2, "text": "Không tự chia sẻ P-L trước khi hết vòng 1"},
          {"type": "votedFor", "who": "NV4", "min": 1, "pts": 1, "text": "Có người khác chọn Diệp là hung thủ"}],
  "NV3": [{"type": "given", "items": [{"card": "P-H", "from": "NV3", "to": "NV1"}], "pts": 2, "text": "Gửi riêng P-H cho Quân trước khi bỏ phiếu"},
          {"type": "kept", "card": "P-H", "until": "search1", "pts": 1, "text": "Không tự công khai P-H trước khi hết vòng 1"}],
  "NV4": [{"type": "shown", "card": "R2-03", "pts": 2, "text": "Tự tay đưa R2-03 ra trước cả bàn trước khi bỏ phiếu"},
          {"type": "kept", "card": "P-D", "until": "search1", "pts": 1, "text": "Không tự công khai P-D trước khi hết vòng 1"}],
  "NV5": [{"type": "given", "items": [{"card": "P-T", "from": "NV5", "to": "NV1"}], "pts": 2, "text": "Gửi riêng P-T cho Quân trước khi bỏ phiếu"},
          {"type": "kept", "card": "P-T", "until": "search1", "pts": 1, "text": "Không tự công khai P-T trước khi hết vòng 1"}]}}
# nhiệm vụ Diệp: ghi rõ cách làm trên web
for c in chars:
    if c["id"] == "NV4": c["missionsText"] = [m.replace("bằng thao tác riêng của mình", "bằng thao tác riêng của mình (tự công khai nếu bạn đang giữ, hoặc bấm 'Dẫn chứng trước cả bàn' nếu thẻ đã mở)") for m in c["missionsText"]]

# ---------- lời giải ----------
sol = P[P.index("Lời giải và dòng thời gian chuẩn") + 1]
tl_i = P.index("Dòng thời gian đối chiếu") + 1; tl = []
while P[tl_i] != "Chuỗi suy luận công bằng": tl.append(P[tl_i]); tl_i += 1
reason = P[P.index("Chuỗi suy luận công bằng") + 1]
chain = [["Dòng thời gian", " · ".join(tl)]] + [[s.split(";")[0][:60] if False else "Suy luận " + str(i + 1), s.strip()] for i, s in enumerate(re.split(r"(?<=\.)\s+", reason)) if s.strip()]
ep_i = P.index("Lời kết — Người thứ sáu") + 1; ep = []
while not P[ep_i].startswith("E01"): ep.append(P[ep_i]); ep_i += 1
after_letter = P[P.index(next(p for p in P if p.startswith("E01 · "))) + 2]
epilogue = [{"who": "NV5", "say": ep[0] + " " + ep[1]}, {"who": "NV4", "say": ep[2]}, {"who": "NV2", "say": ep[3]},
            {"who": "NV3", "say": ep[4]}, {"who": "NV1", "say": after_letter}]
solution = {"summary": sol, "chain": chain, "epilogue": epilogue,
            "debrief": ["Hai sự kiện đêm nay, chiếc cặp biến mất và cái chết của luật sư, có cùng một thủ phạm không?", "Thẻ riêng nào nếu được chia sẻ sớm sẽ giúp cả bàn phá án nhanh hơn?"]}
hints = ["Hai sự kiện có bắt buộc cùng một thủ phạm không?"]

V = {"room": "P2", "rooms": ["HSVIP1"],
     "title": "Đêm cuối ở biệt thự Hoa Sứ · Phần 2: Người thứ sáu",
     "tagline": "Đà Lạt, đêm giao thừa 1996. Luật sư Khải chết trong phòng khách tầng hai, chiếc cặp da biến mất, ông Thịnh không thấy đâu.",
     "hero": "Ai đã giết\nluật sư Khải?", "minutes": 85, "difficulty": "Khó",
     "rules": ["Mỗi người chỉ thấy kịch bản và thẻ riêng của mình. Được nói dối trong phạm vi vai, nhưng không được bịa chứng cứ mới hay bịa nội dung một thẻ đã mở.",
               "Thẻ tìm được khi điều tra mở cho cả bàn ngay. Thẻ riêng (P-Q, P-L, P-H, P-D, P-T và hai lời khai) chỉ chủ nhân thấy: tự quyết giữ kín, gửi riêng cho một người, hay công khai.",
               "Phiếu có 5 câu. Hung thủ không được điểm câu 1 mà được 3 điểm nếu thoát tội. Mỗi vai tối đa 10 điểm.",
               "Quản trò là máy: tự đọc lời dẫn, đếm giờ, mở vòng, mở thẻ cốt lõi chưa ai tìm khi hết vòng 2, và tính điểm."],
     "intro": intro, "characters": chars, "locations": locations, "roomOwner": {"Phòng Quân": "NV1", "Phòng Lan": "NV2", "Phòng Hiền": "NV3", "Phòng Diệp": "NV4", "Phòng Tư": "NV5"},
     "cards": cards, "phases": phases, "narration": N, "hints": hints, "ballot": ballot, "scoring": scoring, "solution": solution,
     "map": mp, "mapTitle": "Sơ đồ biệt thự đêm giao thừa", "mapDetailCard": "", "cardIds": True, "citeCards": True,
     "imgOwn": ["dinner", "study"] + [c["id"] for g in cards.values() for c in g]}
out = os.path.join(ROOT, "tools/vu-an/bien-the/hoa-su-P2.json")
json.dump(V, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", out, sum(len(g) for g in cards.values()), "thẻ")
