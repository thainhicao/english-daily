// 100 idiom thông dụng. Nghĩa, giải thích, ví dụ tự soạn. Dòng "#": id|tên bài|ghi chú. Dòng idiom: idiom|nghĩa|giải thích (dấu * = có số liệu tần suất trong kho ngữ liệu tiếng Anh Mỹ COCA). Dòng "-": ví dụ|nghĩa.
const IDIOM_RAW = `
#id1|Cảm xúc|Idiom có nghĩa của cả cụm, đừng dịch từng từ.
on my mind|cứ nghĩ tới hoài|*Chuyện đó cứ nằm trong đầu mình. Đổi được: on your mind, on her mind
- I can't sleep. Work is on my mind.|Tôi không ngủ được. Tôi cứ nghĩ tới công việc.
- You look worried. What's on your mind?|Trông bạn lo lắng. Bạn đang nghĩ gì vậy?
out of your mind|điên rồi, mất trí|*Như thể người đó ra khỏi đầu óc của mình. Chỉ nói với người thân, dễ làm người ta giận
- Are you out of your mind? It's too expensive!|Bạn điên hả? Đắt quá trời!
- He was out of his mind with worry.|Anh ấy lo muốn phát điên.
get on my nerves|làm tôi bực mình|Cứ chạm vào dây thần kinh của mình hoài nên khó chịu
- That noise is getting on my nerves.|Tiếng ồn đó làm tôi bực mình.
- My coworker gets on my nerves sometimes.|Đồng nghiệp đôi khi làm tôi bực mình.
drive me crazy|làm tôi phát điên|Thân mật. Ở đây drive là khiến cho, không phải lái xe
- This traffic drives me crazy.|Kẹt xe này làm tôi phát điên.
- My kids are driving me crazy today.|Hôm nay mấy đứa nhỏ làm tôi phát điên.
freak out|hoảng lên|Thân mật. Mất bình tĩnh vì sợ, lo hoặc quá bất ngờ
- Don't freak out. It's just a small bug.|Đừng hoảng. Chỉ là con bọ nhỏ thôi.
- I freaked out when I lost my passport.|Tôi hoảng lên khi mất hộ chiếu.
lose it|mất bình tĩnh, nổi nóng|Thân mật. Thứ bị mất ở đây là sự bình tĩnh
- My boss lost it in the meeting.|Sếp tôi nổi nóng trong cuộc họp.
- I was so tired that I almost lost it.|Tôi mệt đến mức suýt nổi nóng.
have mixed feelings|vừa vui vừa lo, lẫn lộn cảm xúc|Cảm xúc tốt và xấu trộn vào nhau
- I have mixed feelings about the new job.|Tôi vừa vui vừa lo về công việc mới.
- She has mixed feelings about moving.|Cô ấy nửa muốn nửa không về chuyện chuyển nhà.
get cold feet|chùn bước vào phút chót|Đã định làm rồi mà tới lúc lại sợ. Không phải bị lạnh chân
- He got cold feet before the wedding.|Anh ấy chùn bước trước đám cưới.
- Don't get cold feet now!|Đừng có chùn bước lúc này chứ!
keep your cool|giữ bình tĩnh|Giữ cho cái đầu mát, không nóng giận
- Keep your cool and talk to him slowly.|Cứ bình tĩnh và nói chuyện từ từ với anh ấy.
- She always keeps her cool with difficult clients.|Cô ấy luôn giữ bình tĩnh với khách khó.
fed up with|chán ngấy, hết chịu nổi|Mạnh hơn tired of. Vừa chán vừa bực
- I'm fed up with this old phone.|Tôi chán ngấy cái điện thoại cũ này rồi.
- We are fed up with waiting.|Chúng tôi hết chịu nổi chuyện chờ đợi rồi.
on edge|bồn chồn, căng thẳng|Như đang đứng ở mép, không yên tâm được
- I'm on edge before every test.|Trước bài kiểm tra nào tôi cũng bồn chồn.
- Everyone is on edge at work this week.|Tuần này ở chỗ làm ai cũng căng thẳng.
a pain in the neck|người hoặc việc phiền phức|Thân mật. Giống như bị đau cổ, khó chịu cả ngày
- This paperwork is a pain in the neck.|Đống giấy tờ này phiền phức quá.
- Parking here is a pain in the neck.|Đậu xe ở đây phiền ghê.
#id2|Công việc 1: đang làm|Nhiều cụm trong bài này nghe hằng ngày ở văn phòng Mỹ.
around the clock|suốt ngày đêm|*Đi hết một vòng đồng hồ, không nghỉ
- They work around the clock.|Họ làm việc suốt ngày đêm.
- The store is open around the clock.|Cửa hàng mở suốt ngày đêm.
call the shots|là người quyết định|*Thân mật. Người có quyền ra lệnh cho người khác
- My wife calls the shots at home.|Ở nhà vợ tôi là người quyết định.
- Who calls the shots in this company?|Ở công ty này ai là người quyết định?
behind the scenes|ở hậu trường, phía sau|*Phần việc người ngoài không nhìn thấy
- She does a lot of work behind the scenes.|Cô ấy làm rất nhiều việc phía sau.
- Many people help behind the scenes.|Có nhiều người giúp ở phía sau.
on a roll|đang thuận lợi liên tục|*Thân mật. Như quả bóng đang lăn đều, hết việc tốt này đến việc tốt khác
- Three new clients today? You're on a roll!|Hôm nay ba khách mới hả? Bạn đang vào đà đó!
- Our team is on a roll this month.|Tháng này nhóm mình đang rất thuận lợi.
up to speed|nắm được thông tin mới nhất|Theo kịp tốc độ của mọi người, không bị bỏ lại
- Can you bring me up to speed?|Bạn cập nhật tình hình cho tôi được không?
- I'm not up to speed on this project.|Tôi chưa nắm hết dự án này.
get the ball rolling|bắt đầu công việc|Quả bóng phải có người đẩy thì mới lăn
- Let's get the ball rolling.|Mình bắt đầu thôi.
- I sent an email to get the ball rolling.|Tôi gửi email để khởi động công việc.
touch base|liên lạc, trao đổi nhanh|Hay dùng ở công sở. Chỉ nói vài câu để cập nhật tình hình
- Let's touch base tomorrow morning.|Sáng mai mình trao đổi nhanh nhé.
- I want to touch base with you about the contract.|Tôi muốn trao đổi nhanh với bạn về hợp đồng.
learn the ropes|học việc, làm quen việc|Người mới vào phải học cách làm từ đầu
- I'm new here. I'm still learning the ropes.|Tôi mới vào. Tôi vẫn đang học việc.
- She helped me learn the ropes.|Cô ấy giúp tôi làm quen việc.
cut corners|làm ẩu, làm tắt cho nhanh|Đi tắt ở góc đường thay vì đi hết đường. Mang nghĩa chê
- We never cut corners on quality.|Chúng tôi không bao giờ làm ẩu về chất lượng.
- They cut corners to save money.|Họ làm tắt để tiết kiệm tiền.
go the extra mile|cố gắng hơn mức cần thiết|Đi thêm một dặm nữa dù không ai bắt. Lời khen
- She always goes the extra mile for her clients.|Cô ấy luôn tận tâm hơn mức cần thiết với khách.
- Thank you for going the extra mile.|Cảm ơn bạn đã cố gắng thêm.
pull your weight|làm tròn phần việc của mình|Ai cũng phải kéo phần nặng của mình thì cả nhóm mới đi được
- Everyone needs to pull their weight.|Ai cũng cần làm tròn phần của mình.
- He doesn't pull his weight at work.|Ở chỗ làm anh ấy không làm tròn phần việc.
#id3|Công việc 2: bận và mệt|Dùng để kể vì sao mình bận.
a lot on my plate|đang có quá nhiều việc|Cái đĩa đã đầy, không gắp thêm được nữa
- Sorry, I have a lot on my plate this week.|Xin lỗi, tuần này tôi nhiều việc quá.
- She has a lot on her plate right now.|Bây giờ cô ấy đang có rất nhiều việc.
burned out|kiệt sức vì công việc|Như ngọn nến đã cháy hết. Nặng hơn mệt bình thường
- I'm burned out. I need a vacation.|Tôi kiệt sức rồi. Tôi cần một kỳ nghỉ.
- He got burned out after two years.|Sau hai năm anh ấy kiệt sức.
from scratch|từ con số không, từ đầu|Không dùng đồ có sẵn. Hay dùng cho nấu ăn và công việc
- She made this cake from scratch.|Cô ấy tự làm cái bánh này từ đầu.
- We have to start from scratch.|Chúng ta phải bắt đầu lại từ đầu.
pull an all-nighter|thức trắng đêm làm việc, học bài|Thân mật. All night là cả đêm
- I pulled an all-nighter to finish the report.|Tôi thức trắng đêm để làm xong báo cáo.
- Students often pull an all-nighter before a test.|Sinh viên hay thức trắng đêm trước bài kiểm tra.
drop the ball|sơ suất, làm hỏng việc|Thân mật. Bóng tới tay mà để rơi, vì mình không cẩn thận
- Sorry, I dropped the ball on this one.|Xin lỗi, việc này tôi sơ suất.
- Don't drop the ball. This client is important.|Đừng để sơ suất. Khách này quan trọng lắm.
bite the bullet|cắn răng mà làm|Việc khó chịu nhưng phải làm, thôi thì làm cho xong
- I have to bite the bullet and call him.|Tôi phải cắn răng gọi cho anh ấy.
- We bit the bullet and bought a new machine.|Chúng tôi cắn răng mua máy mới.
get it over with|làm cho xong, cho rồi|Muốn việc không thích kết thúc sớm
- Let's just get it over with.|Thôi mình làm cho xong đi.
- I hate the dentist, but I want to get it over with.|Tôi ghét đi nha sĩ, nhưng muốn đi cho xong.
the ball is in your court|giờ tới lượt bạn quyết định|Như chơi quần vợt, bóng đang ở sân của bạn
- We sent our offer. The ball is in your court.|Chúng tôi đã gửi đề nghị. Giờ tới lượt bạn quyết định.
- I said sorry. Now the ball is in her court.|Tôi xin lỗi rồi. Giờ là tùy cô ấy.
nail it|làm quá chuẩn, quá tốt|Thân mật. Như đóng đinh một phát trúng ngay
- Great job! You nailed it!|Giỏi quá! Bạn làm quá chuẩn!
- I practiced a lot, and I nailed it.|Tôi luyện nhiều lắm, và tôi đã làm rất tốt.
#id4|Tiền bạc|Dùng khi mua sắm hoặc than chuyện tiền.
for free|miễn phí|*Không phải trả đồng nào
- I got this bag for free.|Tôi được cái túi này miễn phí.
- We fix the machine for free the first year.|Năm đầu chúng tôi sửa máy miễn phí.
cost an arm and a leg|đắt cắt cổ|Thân mật. Đắt như phải trả bằng một tay một chân. Tiếng Việt cũng nói "đắt cắt cổ"
- This bag cost an arm and a leg.|Cái túi này đắt cắt cổ.
- Eating there costs an arm and a leg.|Ăn ở đó đắt cắt cổ.
a rip-off|đồ chặt chém, bị hớ|Thân mật. Giá cao hơn giá trị thật nhiều
- Ten dollars for water? What a rip-off!|Mười đô một chai nước? Chặt chém quá!
- Don't buy it there. It's a rip-off.|Đừng mua ở đó. Bị hớ đó.
break the bank|tốn quá nhiều tiền|Thường dùng ở câu phủ định để nói giá hợp lý
- This hotel is nice and won't break the bank.|Khách sạn này đẹp mà không quá tốn tiền.
- A small gift doesn't break the bank.|Món quà nhỏ thì đâu tốn bao nhiêu.
make ends meet|đủ sống, xoay xở đủ chi tiêu|Tiền làm ra vừa đủ để trả các khoản
- They have two jobs to make ends meet.|Họ làm hai việc mới đủ sống.
- It's hard to make ends meet in a big city.|Ở thành phố lớn khó mà đủ sống.
money is tight|tiền bạc eo hẹp|Tight là chật, bó
- Money is tight this month.|Tháng này tiền bạc eo hẹp.
- We don't eat out when money is tight.|Khi tiền eo hẹp thì chúng tôi không ăn ngoài.
on a budget|chi tiêu có giới hạn|Mình chỉ có chừng đó tiền để xài
- We are traveling on a budget.|Chúng tôi đi du lịch tiết kiệm.
- I'm on a budget. Do you have a cheaper one?|Tiền tôi có hạn. Có cái nào rẻ hơn không?
I'm broke|Tôi hết tiền rồi|Thân mật. Broke ở đây là cháy túi, không phải bị vỡ
- I can't go shopping. I'm broke.|Tôi không đi mua sắm được. Tôi hết tiền rồi.
- I'm broke until Friday.|Tới thứ Sáu tôi mới có tiền.
worth every penny|đáng từng đồng|Đắt nhưng rất xứng đáng. Penny là đồng một xu
- The trip was worth every penny.|Chuyến đi đáng từng đồng.
- This machine is worth every penny.|Cái máy này đáng từng đồng.
chip in|góp tiền, góp sức|Thân mật. Mỗi người góp một ít
- Let's chip in for her birthday cake.|Mình góp tiền mua bánh sinh nhật cho cô ấy đi.
- Everyone chipped in five dollars.|Mỗi người góp năm đô.
#id5|Thời gian|Để ý cụm for good: là mãi mãi, không phải "cho tốt".
in no time|rất nhanh, loáng cái|Nhanh đến mức như không mất thời gian
- We'll be there in no time.|Loáng cái là mình tới.
- He finished it in no time.|Anh ấy làm xong rất nhanh.
it's about time|cuối cùng cũng chịu, giờ mới chịu|Đáng lẽ phải xảy ra sớm hơn. Nghe hơi trách
- You're here! It's about time!|Bạn tới rồi! Giờ mới chịu tới!
- It's about time they fixed this road.|Cuối cùng họ cũng chịu sửa con đường này.
once in a blue moon|rất hiếm khi|Trăng xanh rất hiếm, nên việc này cũng hiếm
- I eat fast food once in a blue moon.|Lâu lắm tôi mới ăn đồ ăn nhanh.
- He calls me once in a blue moon.|Lâu lắm anh ấy mới gọi tôi.
better late than never|trễ còn hơn không|Giống y câu tiếng Việt
- You finished it! Better late than never.|Bạn làm xong rồi! Trễ còn hơn không.
- He said sorry after a year. Better late than never.|Một năm sau anh ấy mới xin lỗi. Trễ còn hơn không.
kill time|giết thời gian|Giống y tiếng Việt. Làm gì đó trong lúc chờ
- I read a book to kill time at the airport.|Tôi đọc sách để giết thời gian ở sân bay.
- We killed time at a coffee shop.|Chúng tôi giết thời gian ở quán cà phê.
in the long run|về lâu dài|Nhìn cả một đoạn đường dài, không chỉ hôm nay
- Good quality is cheaper in the long run.|Về lâu dài, đồ tốt lại rẻ hơn.
- It will help you in the long run.|Về lâu dài nó sẽ giúp bạn.
take a rain check|hẹn dịp khác|Thân mật. Từ chối bây giờ nhưng vẫn muốn đi lần sau. Không liên quan tới trời mưa
- I'm busy tonight. Can I take a rain check?|Tối nay tôi bận. Hẹn dịp khác được không?
- She took a rain check on lunch.|Cô ấy hẹn ăn trưa dịp khác.
for good|mãi mãi, luôn|Không phải "cho tốt"
- He left the company for good.|Anh ấy nghỉ công ty luôn rồi.
- Are you moving there for good?|Bạn chuyển tới đó ở luôn hả?
take your time|cứ từ từ|Bảo người khác đừng vội. Nghe rất tử tế
- Take your time. I can wait.|Cứ từ từ. Tôi chờ được.
- Take your time and read it carefully.|Cứ từ từ đọc cho kỹ.
sleep on it|để mai suy nghĩ thêm|Ngủ một đêm rồi mới quyết định
- Don't decide now. Sleep on it.|Đừng quyết bây giờ. Để mai nghĩ thêm.
- Can I sleep on it and call you tomorrow?|Cho tôi nghĩ qua đêm rồi mai gọi bạn nhé?
#id6|Mọi người với nhau|Bạn bè, đồng nghiệp, gia đình.
hit it off|hợp nhau ngay từ đầu|Thân mật. Mới gặp đã thấy hợp
- We hit it off right away.|Chúng tôi hợp nhau ngay.
- Did you hit it off with the new manager?|Bạn có hợp với quản lý mới không?
have your back|luôn ủng hộ, che chở bạn|Thân mật. Có người đứng sau lưng bảo vệ mình
- Don't worry, I have your back.|Đừng lo, có tôi ủng hộ bạn.
- My sister always has my back.|Chị tôi luôn bênh vực tôi.
keep in touch|giữ liên lạc|Hay nói lúc chia tay
- It was great to see you. Let's keep in touch.|Gặp bạn vui quá. Mình giữ liên lạc nhé.
- I still keep in touch with my old boss.|Tôi vẫn giữ liên lạc với sếp cũ.
see eye to eye|đồng ý với nhau|Hai người nhìn vào mắt nhau, cùng một ý. Hay dùng với don't
- We don't always see eye to eye.|Chúng tôi không phải lúc nào cũng đồng ý với nhau.
- My husband and I see eye to eye on money.|Vợ chồng tôi đồng ý với nhau chuyện tiền bạc.
give someone the cold shoulder|lạnh nhạt, làm lơ ai đó|Quay cái vai lạnh lùng về phía người ta
- She gave me the cold shoulder all day.|Cô ấy lạnh nhạt với tôi cả ngày.
- Why is he giving us the cold shoulder?|Sao anh ấy làm lơ chúng ta vậy?
stab someone in the back|đâm sau lưng, phản bội|Giống y tiếng Việt
- I trusted him, but he stabbed me in the back.|Tôi tin anh ta, mà anh ta đâm sau lưng tôi.
- A good friend never stabs you in the back.|Bạn tốt không bao giờ đâm sau lưng bạn.
break the ice|phá bầu không khí ngại ngùng|Lúc mới gặp ai cũng lạnh như băng, phải có người nói trước
- He told a joke to break the ice.|Anh ấy kể chuyện cười để đỡ ngại.
- Food is a good way to break the ice.|Đồ ăn là cách hay để bớt ngại ngùng.
get off on the wrong foot|khởi đầu không suôn sẻ với ai|Vừa bước đã nhầm chân, nên quan hệ không tốt từ đầu
- We got off on the wrong foot. Let's start again.|Mình khởi đầu không tốt. Mình làm lại nhé.
- I got off on the wrong foot with my neighbor.|Tôi và hàng xóm khởi đầu không suôn sẻ.
cut someone some slack|bớt khắt khe, thông cảm cho ai|Thân mật. Nới lỏng sợi dây ra một chút
- He's new. Cut him some slack.|Anh ấy mới vào mà. Thông cảm cho anh ấy đi.
- Cut me some slack. I'm really tired today.|Thông cảm cho tôi đi. Hôm nay tôi mệt lắm.
let someone down|làm ai thất vọng|Người ta tin mình mà mình không làm được
- I don't want to let you down.|Tôi không muốn làm bạn thất vọng.
- You didn't let me down. Thank you.|Bạn không làm tôi thất vọng. Cảm ơn bạn.
#id7|Nói chuyện|Các cụm giúp câu chuyện tự nhiên hơn.
on the same page|cùng hiểu như nhau|*Mọi người đang đọc cùng một trang sách
- Let's make sure we're on the same page.|Mình kiểm tra lại xem có cùng hiểu như nhau không nhé.
- My boss and I are on the same page.|Tôi và sếp hiểu ý nhau.
in a nutshell|nói ngắn gọn|*Gói cả câu chuyện vào một cái vỏ hạt
- In a nutshell, we need more time.|Nói ngắn gọn, chúng tôi cần thêm thời gian.
- That's the plan in a nutshell.|Kế hoạch tóm gọn là vậy.
come to mind|chợt nghĩ ra|*Tự nhiên hiện ra trong đầu
- What comes to mind when you think of Vietnam?|Nghĩ tới Việt Nam bạn nhớ tới gì?
- One name comes to mind.|Tôi nghĩ ngay ra một cái tên.
get to the point|vào thẳng vấn đề|Nói lệnh "Get to the point!" thì hơi thô, cẩn thận
- I'm busy, so I'll get to the point.|Tôi bận nên tôi vào thẳng vấn đề.
- His emails get to the point quickly.|Email của anh ấy vào thẳng vấn đề.
beat around the bush|nói vòng vo|Đi quanh bụi cây mà không vào giữa
- Stop beating around the bush.|Đừng nói vòng vo nữa.
- She doesn't beat around the bush.|Cô ấy không nói vòng vo.
keep me posted|có gì mới báo tôi nhé|Hay dùng trong tin nhắn và email công việc
- Keep me posted on the delivery.|Việc giao hàng có gì mới báo tôi nhé.
- I'll keep you posted.|Có gì mới tôi sẽ báo bạn.
spill the beans|lỡ nói ra bí mật|Thân mật. Như làm đổ hũ đậu, ai cũng thấy
- Who spilled the beans about the party?|Ai lỡ nói ra chuyện bữa tiệc vậy?
- Come on, spill the beans!|Thôi nào, khai ra đi!
let the cat out of the bag|để lộ bí mật|Con mèo đã chạy ra thì không giấu được nữa. Thường là vô tình
- He let the cat out of the bag about her gift.|Anh ấy lỡ để lộ chuyện món quà của cô ấy.
- Don't let the cat out of the bag!|Đừng để lộ bí mật nha!
pull someone's leg|nói đùa, trêu ai|Thân mật. Không phải kéo chân thật
- Relax, I'm just pulling your leg.|Bình tĩnh, tôi đùa thôi mà.
- Are you pulling my leg?|Bạn đang trêu tôi hả?
speak of the devil|vừa nhắc đã tới|Thân mật, đùa vui. Tiếng Việt: nhắc Tào Tháo, Tào Tháo tới
- Speak of the devil! We were just talking about you.|Vừa nhắc đã tới! Tụi tôi mới nói về bạn.
- Speak of the devil, here comes Tom.|Vừa nhắc xong, Tom tới kìa.
small talk|chuyện xã giao|Nói chuyện nhẹ nhàng như thời tiết, cuối tuần. Đi với make
- I'm not good at small talk.|Tôi không giỏi nói chuyện xã giao.
- We made small talk before the meeting.|Chúng tôi nói chuyện xã giao trước cuộc họp.
long story short|tóm lại là|Bỏ hết chi tiết, chỉ kể kết quả
- Long story short, I got the job.|Tóm lại là tôi được nhận việc.
- Long story short, we missed the plane.|Tóm lại là chúng tôi trễ máy bay.
it slipped my mind|tôi quên mất|Chuyện đó trượt ra khỏi đầu. Lời xin lỗi nhẹ nhàng
- Sorry, it slipped my mind.|Xin lỗi, tôi quên mất.
- I wanted to call you, but it slipped my mind.|Tôi định gọi bạn mà quên mất.
#id8|Khó khăn và thành công|Dùng khi kể chuyện dễ, khó, hên, xui.
a piece of cake|dễ ợt|Thân mật. Dễ như ăn một miếng bánh. Tiếng Việt: dễ như ăn bánh
- The test was a piece of cake.|Bài kiểm tra dễ ợt.
- Fixing this is a piece of cake for him.|Sửa cái này với anh ấy dễ ợt.
turn the corner|qua được giai đoạn khó|*Rẽ qua góc đường là thấy đường mới, tình hình bắt đầu tốt lên
- Our company is turning the corner.|Công ty tôi đang qua giai đoạn khó khăn.
- She was very sick, but she turned the corner.|Cô ấy bệnh nặng, nhưng đã đỡ rồi.
off the hook|thoát khỏi rắc rối, khỏi phải làm|Thân mật. Như con cá được gỡ khỏi lưỡi câu
- The meeting is canceled, so you're off the hook.|Cuộc họp hủy rồi, bạn khỏi phải lo.
- He said sorry, and she let him off the hook.|Anh ấy xin lỗi, và cô ấy bỏ qua cho.
think twice|suy nghĩ kỹ|*Nghĩ hai lần rồi mới làm
- Think twice before you sign it.|Suy nghĩ kỹ rồi hãy ký.
- I didn't think twice. I said yes.|Tôi không nghĩ ngợi gì. Tôi đồng ý luôn.
back to square one|quay lại từ đầu|Như chơi cờ mà phải về ô số một
- The client said no. We're back to square one.|Khách từ chối. Mình quay lại từ đầu.
- The plan failed, so it's back to square one.|Kế hoạch thất bại, nên phải làm lại từ đầu.
the last straw|giọt nước tràn ly|Tiếng Việt nói giọt nước, tiếng Anh nói cọng rơm cuối cùng
- He was late again. That was the last straw.|Anh ấy lại trễ. Đó là giọt nước tràn ly.
- The noise last night was the last straw.|Tiếng ồn tối qua là giọt nước tràn ly.
play it by ear|tới đâu hay tới đó|Không có kế hoạch trước. Như chơi nhạc bằng tai, không cần nhìn bản nhạc
- We don't have a plan. Let's play it by ear.|Mình chưa có kế hoạch. Tới đâu hay tới đó.
- I'm not sure about Sunday. We can play it by ear.|Chủ nhật tôi chưa chắc. Mình cứ tới đâu hay tới đó.
in hot water|gặp rắc rối|Thân mật. Thường vì mình làm sai điều gì
- He's in hot water with his boss.|Anh ấy đang gặp rắc rối với sếp.
- I forgot her birthday. I'm in hot water.|Tôi quên sinh nhật cô ấy. Tôi tiêu rồi.
a blessing in disguise|trong cái rủi có cái may|Điều may mắn mà lúc đầu trông như xui
- Losing that job was a blessing in disguise.|Mất việc đó hóa ra lại may.
- The rain was a blessing in disguise.|Trời mưa hóa ra lại hay.
better safe than sorry|cẩn tắc vô áy náy|Cẩn thận trước còn hơn hối hận sau
- Take an umbrella. Better safe than sorry.|Mang theo dù đi. Cẩn thận vẫn hơn.
- I checked it twice. Better safe than sorry.|Tôi kiểm tra hai lần. Cẩn thận vẫn hơn.
#id9|Sức khỏe và đời thường|Các cụm dùng được gần như mỗi ngày.
under the weather|không khỏe trong người|Chỉ hơi mệt, bệnh nhẹ. Không liên quan tới thời tiết
- I'm feeling a little under the weather.|Tôi thấy hơi không khỏe.
- She's under the weather, so she's staying home.|Cô ấy không khỏe nên ở nhà.
back on my feet|khỏe lại, ổn định lại|Đứng được trên đôi chân của mình sau bệnh hoặc sau khó khăn
- I was sick, but I'm back on my feet now.|Tôi bị bệnh, nhưng giờ khỏe lại rồi.
- It took him a year to get back on his feet.|Anh ấy mất một năm mới ổn định lại.
hit the sack|đi ngủ|Thân mật. Cũng nói hit the hay
- I'm so tired. I'm going to hit the sack.|Tôi mệt quá. Tôi đi ngủ đây.
- It's late. Let's hit the sack.|Trễ rồi. Đi ngủ thôi.
sleep like a log|ngủ say như chết|Log là khúc gỗ, nằm im không nhúc nhích
- I slept like a log last night.|Tối qua tôi ngủ say như chết.
- The kids sleep like a log after swimming.|Bơi xong mấy đứa nhỏ ngủ say lắm.
pass out|ngất; ngủ thiếp đi|Có thể là ngất thật, hoặc mệt quá nên ngủ quên
- He passed out because of the heat.|Anh ấy ngất vì nóng.
- I passed out on the sofa after work.|Đi làm về tôi ngủ thiếp trên sofa.
up in the air|chưa quyết định, chưa chắc|Còn lơ lửng trên không, chưa đáp xuống
- Our travel plans are still up in the air.|Kế hoạch du lịch của chúng tôi vẫn chưa chắc.
- The price is still up in the air.|Giá vẫn chưa chốt.
over the top|lố, quá mức|*Thân mật. Vượt quá mức bình thường
- Her dress was a little over the top.|Cái đầm của cô ấy hơi lố.
- The party was great, but the music was over the top.|Bữa tiệc vui, nhưng nhạc thì hơi quá.
behind closed doors|kín, không công khai|*Đóng cửa lại rồi mới nói
- They talked behind closed doors.|Họ nói chuyện kín với nhau.
- The decision was made behind closed doors.|Quyết định được đưa ra kín.
out of the blue|bất ngờ, tự nhiên|Như từ trên trời xanh rơi xuống
- He called me out of the blue.|Tự nhiên anh ấy gọi tôi.
- Out of the blue, she quit her job.|Đùng một cái, cô ấy nghỉ việc.
hit the spot|đúng món đang thèm, đã quá|Thân mật. Thường nói về đồ ăn, đồ uống
- This iced tea really hits the spot.|Ly trà đá này đã quá.
- That soup hit the spot.|Món súp đó đúng ý tôi quá.
a rule of thumb|nguyên tắc chung theo kinh nghiệm|Không chính xác tuyệt đối, nhưng dùng được trong đa số trường hợp
- A good rule of thumb is to arrive ten minutes early.|Nguyên tắc chung là nên tới sớm mười phút.
- As a rule of thumb, I save ten percent.|Thường thì tôi để dành mười phần trăm.
out of the question|không thể được|Từ chối mạnh. Đừng nhầm là "ngoài câu hỏi"
- A new car is out of the question this year.|Năm nay mua xe mới là không thể.
- Working on Sunday is out of the question.|Làm việc Chủ nhật thì không được.
not my cup of tea|không phải gu của tôi|Cách nói không thích rất lịch sự
- Horror movies are not my cup of tea.|Phim kinh dị không phải gu của tôi.
- Golf is not my cup of tea.|Chơi gôn không phải gu của tôi.
it's up to you|tùy bạn quyết định|Nói nhẹ nhàng thì là nhường người ta chọn
- Pizza or noodles? It's up to you.|Pizza hay mì? Tùy bạn.
- It's up to you. I like both.|Tùy bạn. Tôi thích cả hai.
go with the flow|cứ thuận theo tự nhiên|Thân mật. Như trôi theo dòng nước, không chống lại
- I don't plan much. I just go with the flow.|Tôi ít lên kế hoạch. Tôi cứ thuận theo thôi.
- Relax and go with the flow.|Thư giãn và cứ để tự nhiên đi.
`;
IDIOM_RAW.trim().split(/\r?\n/).forEach(l => {
  const p = l.replace(/^[#-] ?/, '').split('|').map(x => x.trim()), les = PH.lessons[PH.lessons.length - 1];
  if (l[0] === '#') PH.lessons.push({ id: p[0], g: 'Thành ngữ (idiom)', t: p[1], note: p[2], items: [] });
  else if (l[0] === '-') { const c = les.items.filter(x => x.k).pop(); if (!c.ex) c.ex = p[0]; les.items.push({ en: p[0], vi: p[1], h: c.en }); }
  else les.items.push({ en: p[0], vi: p[1], h: p[0], k: 'v', n: p[2].replace('*', '') + (p[2][0] === '*' ? '. Có số liệu COCA' : '') });
});
PH.src += ' Thành ngữ có ghi "Có số liệu COCA" là đã được nghiên cứu đo tần suất trong tiếng Anh Mỹ; các thành ngữ còn lại do app chọn.';
