// Cụm thông dụng A1-A2. Ví dụ tự soạn. Dòng "#": id|nhóm|tên bài|ghi chú. Dòng cụm: cụm|nghĩa|ghi chú (dấu * = có trong danh sách A2 Key của Cambridge). Dòng "-": ví dụ|nghĩa.
const PH_RAW = `
#ph1|Giao tiếp hằng ngày|Chào hỏi, làm quen|Học nguyên cụm, đừng dịch từng từ.
How's it going?|Dạo này sao rồi?|Thân mật
- Hey, Anna! How's it going?|Chào Anna! Dạo này sao rồi?
- How's it going at your new job?|Công việc mới của bạn sao rồi?
- Hi, everyone. How's it going today?|Chào mọi người. Hôm nay thế nào rồi?
Nice to meet you|Rất vui được gặp bạn|Dùng khi gặp lần đầu
- Hi, I'm Lan. Nice to meet you.|Chào, tôi là Lan. Rất vui được gặp bạn.
- Nice to meet you, too.|Tôi cũng rất vui được gặp bạn.
- It was nice to meet you today.|Hôm nay rất vui được gặp bạn.
Long time no see|Lâu quá không gặp|Thân mật
- Long time no see! How are you?|Lâu quá không gặp! Bạn khỏe không?
- Wow, Tom! Long time no see.|Ồ, Tom! Lâu quá không gặp.
- Long time no see! You look great.|Lâu quá không gặp! Trông bạn tuyệt lắm.
What do you do?|Bạn làm nghề gì?|Hỏi nghề nghiệp, không phải "đang làm gì"
- So, what do you do?|Vậy bạn làm nghề gì?
- What do you do? I work in an office.|Bạn làm nghề gì? Tôi làm văn phòng.
- What does your husband do?|Chồng bạn làm nghề gì?
How was your weekend?|Cuối tuần của bạn thế nào?|
- Good morning! How was your weekend?|Chào buổi sáng! Cuối tuần của bạn thế nào?
- How was your weekend? It was great, thanks.|Cuối tuần của bạn thế nào? Rất vui, cảm ơn bạn.
- How was your weekend with your family?|Cuối tuần với gia đình bạn thế nào?
by the way|à mà này, nhân tiện|*
- By the way, I like your shirt.|À mà này, tôi thích áo của bạn.
- By the way, are you free tomorrow?|Nhân tiện, mai bạn có rảnh không?
- By the way, the client called this morning.|À mà này, sáng nay khách có gọi.
See you later|Hẹn gặp lại|
- I have to go now. See you later!|Tôi phải đi rồi. Hẹn gặp lại!
- See you later at the meeting.|Lát gặp bạn ở cuộc họp nhé.
- Bye, guys! See you later.|Tạm biệt mọi người! Hẹn gặp lại.
take care|giữ gìn sức khỏe nhé|Lời chào tạm biệt ấm áp
- Goodbye, Mrs. Hoa. Take care!|Tạm biệt cô Hoa. Giữ gìn sức khỏe nhé!
- Take care, and see you next week.|Giữ sức khỏe nhé, tuần sau gặp lại.
- You look tired. Take care of yourself.|Trông bạn mệt quá. Nhớ giữ sức khỏe nhé.
#ph2|Giao tiếp hằng ngày|Hỏi lại khi không hiểu|Bài này dùng được ngay khi nói chuyện với người nước ngoài.
Could you say that again?|Bạn nói lại được không?|Lịch sự
- Sorry, could you say that again?|Xin lỗi, bạn nói lại được không?
- Could you say that again more slowly?|Bạn nói lại chậm hơn được không?
- Could you say that again? It's noisy here.|Bạn nói lại được không? Ở đây ồn quá.
What does it mean?|Nó nghĩa là gì?|
- I don't know this word. What does it mean?|Tôi không biết từ này. Nó nghĩa là gì?
- What does "deadline" mean?|"Deadline" nghĩa là gì?
- What does this sign mean?|Biển báo này nghĩa là gì?
How do you say|Nói thế nào|
- How do you say this in English?|Cái này nói tiếng Anh thế nào?
- How do you say your name?|Tên bạn đọc thế nào?
- How do you say "cảm ơn" in Korean?|"Cảm ơn" trong tiếng Hàn nói thế nào?
I don't get it|Tôi không hiểu|Thân mật
- Sorry, I don't get it.|Xin lỗi, tôi không hiểu.
- Everyone is laughing, but I don't get it.|Mọi người đều cười mà tôi không hiểu.
- I read it twice, but I don't get it.|Tôi đọc hai lần rồi mà không hiểu.
Do you mean|Ý bạn là|
- Do you mean this Friday?|Ý bạn là thứ Sáu này hả?
- Do you mean the red one?|Ý bạn là cái màu đỏ hả?
- Do you mean I have to pay today?|Ý bạn là tôi phải trả tiền hôm nay hả?
got it|hiểu rồi|Thân mật
- Got it. Thanks!|Hiểu rồi. Cảm ơn nhé!
- OK, got it. I'll call him now.|OK, hiểu rồi. Tôi gọi anh ấy ngay.
- Turn left at the bank? Got it.|Rẽ trái ở ngân hàng hả? Hiểu rồi.
I'm not sure|Tôi không chắc|
- I'm not sure. Let me ask my boss.|Tôi không chắc. Để tôi hỏi sếp.
- I'm not sure about the price.|Tôi không chắc về giá.
- I'm not sure he is at the office.|Tôi không chắc anh ấy có ở văn phòng.
let me check|để tôi kiểm tra|
- One moment, let me check.|Chờ chút, để tôi kiểm tra.
- Let me check my schedule.|Để tôi xem lịch của tôi.
- Let me check with my manager.|Để tôi hỏi lại quản lý.
look for|tìm|*
- I'm looking for my keys.|Tôi đang tìm chìa khóa.
- What are you looking for?|Bạn đang tìm gì vậy?
- She is looking for a new job.|Cô ấy đang tìm việc mới.
find out|tìm hiểu ra, biết được|*
- I'll find out and call you.|Tôi sẽ hỏi rồi gọi bạn.
- Can you find out the price?|Bạn hỏi giá giúp được không?
- How did you find out?|Sao bạn biết được vậy?
#ph3|Giao tiếp hằng ngày|Rủ nhau, hẹn hò|Rủ thân mật: Do you want to. Lịch sự hơn: Would you like to.
Are you free|Bạn có rảnh không|
- Are you free tonight?|Tối nay bạn có rảnh không?
- Are you free for lunch on Monday?|Thứ Hai bạn có rảnh ăn trưa không?
- Are you free at three o'clock?|Ba giờ bạn có rảnh không?
How about|Hay là, còn thì sao|
- How about pizza tonight?|Hay là tối nay ăn pizza?
- How about next Tuesday?|Thứ Ba tuần sau thì sao?
- I'm fine. How about you?|Tôi khỏe. Còn bạn thì sao?
go out|đi chơi, ra ngoài|*
- Do you want to go out tonight?|Tối nay bạn muốn đi chơi không?
- We usually go out on Saturdays.|Chúng tôi thường đi chơi vào thứ Bảy.
- It's raining, so I don't want to go out.|Trời mưa nên tôi không muốn ra ngoài.
hang out|đi chơi, tụ tập|Thân mật
- Let's hang out this weekend.|Cuối tuần này đi chơi đi.
- I like to hang out with my friends.|Tôi thích tụ tập với bạn bè.
- We hang out at a coffee shop near my house.|Chúng tôi hay ngồi chơi ở quán cà phê gần nhà tôi.
sounds good|nghe được đó|Đồng ý thân mật
- Lunch at noon? Sounds good.|Ăn trưa lúc 12 giờ hả? Được đó.
- That sounds good to me.|Tôi thấy được đó.
- Sounds good. See you there!|Được đó. Gặp nhau ở đó nhé!
I'd love to|Tôi rất muốn|
- Do you want to come? I'd love to!|Bạn muốn đến không? Rất muốn!
- I'd love to visit Japan.|Tôi rất muốn đi Nhật.
- I'd love to, but I have to work.|Tôi rất muốn, nhưng tôi phải làm việc.
I can't make it|Tôi không đến được|
- Sorry, I can't make it tonight.|Xin lỗi, tối nay tôi không đến được.
- I can't make it to the meeting.|Tôi không đến họp được.
- She can't make it because she's sick.|Cô ấy không đến được vì bị ốm.
maybe next time|để lần sau nhé|Từ chối nhẹ nhàng
- I'm busy today. Maybe next time.|Hôm nay tôi bận. Để lần sau nhé.
- Thanks for asking. Maybe next time.|Cảm ơn bạn đã rủ. Để lần sau nhé.
- Maybe next time we can go together.|Lần sau chắc mình đi chung được.
it depends|còn tùy|
- Do you cook every day? It depends.|Bạn có nấu ăn mỗi ngày không? Còn tùy.
- It depends on the weather.|Còn tùy thời tiết.
- It depends on the price.|Còn tùy giá.
pick up|đón; lấy, mua|*
- I pick up my son at five.|Tôi đón con trai lúc năm giờ.
- Can you pick me up at the airport?|Bạn đón tôi ở sân bay được không?
- I need to pick up some milk.|Tôi cần ghé mua ít sữa.
#ph4|Giao tiếp hằng ngày|Thời gian và mỗi ngày|on time là đúng giờ. in time là kịp lúc.
wake up|thức dậy|*
- I wake up at six every day.|Tôi thức dậy lúc sáu giờ mỗi ngày.
- What time do you wake up?|Bạn thức dậy lúc mấy giờ?
- The baby wakes up at night.|Em bé hay thức giấc ban đêm.
get up|ra khỏi giường|*
- It's late. Get up!|Trễ rồi. Dậy đi!
- He gets up late on Sundays.|Chủ nhật anh ấy dậy trễ.
- I don't like getting up early.|Tôi không thích dậy sớm.
in a minute|một chút nữa|
- I'll be there in a minute.|Một chút nữa tôi tới.
- Dinner is ready in a minute.|Một chút nữa là có cơm tối.
- Can I call you back in a minute?|Một chút nữa tôi gọi lại được không?
right now|ngay bây giờ|
- I'm busy right now.|Ngay bây giờ tôi đang bận.
- Where are you right now?|Bây giờ bạn đang ở đâu?
- We need the report right now.|Chúng tôi cần báo cáo ngay bây giờ.
so far|cho tới giờ|
- How is your day so far?|Tới giờ ngày của bạn thế nào?
- So far, so good.|Tới giờ thì vẫn ổn.
- We have ten clients so far.|Tới giờ chúng tôi có mười khách.
at the last minute|vào phút chót|
- He canceled at the last minute.|Anh ấy hủy vào phút chót.
- I always pack at the last minute.|Tôi luôn soạn đồ vào phút chót.
- They changed the time at the last minute.|Họ đổi giờ vào phút chót.
it's time to|đến lúc phải|
- It's time to go home.|Đến giờ về nhà rồi.
- It's time to eat, kids!|Đến giờ ăn rồi mấy đứa!
- It's time to start the meeting.|Đến giờ bắt đầu họp rồi.
I have to go|Tôi phải đi rồi|
- Sorry, I have to go now.|Xin lỗi, giờ tôi phải đi rồi.
- I have to go to the bank.|Tôi phải đi ngân hàng.
- It's late. I have to go.|Trễ rồi. Tôi phải đi đây.
#ph5|Ra ngoài|Mua sắm|Mặc cả, hỏi giá, thử đồ.
How much is it?|Cái này bao nhiêu tiền?|
- I like this bag. How much is it?|Tôi thích cái túi này. Bao nhiêu tiền vậy?
- How much is it with the discount?|Giảm giá rồi thì bao nhiêu tiền?
- How much is it for two people?|Hai người thì bao nhiêu tiền?
I'm just looking|Tôi chỉ xem thôi|Khi nhân viên hỏi có cần giúp không
- No, thanks. I'm just looking.|Không, cảm ơn. Tôi chỉ xem thôi.
- I'm just looking right now.|Bây giờ tôi chỉ xem thôi.
- We're just looking, thank you.|Chúng tôi chỉ xem thôi, cảm ơn.
try on|mặc thử, mang thử|*
- Can I try this on?|Tôi mặc thử cái này được không?
- I want to try on these shoes.|Tôi muốn mang thử đôi giày này.
- She tries on five dresses every time.|Lần nào cô ấy cũng thử năm cái đầm.
Do you have this in|Cái này có (màu, cỡ) không|
- Do you have this in black?|Cái này có màu đen không?
- Do you have this in a bigger size?|Cái này có cỡ lớn hơn không?
- Do you have this in medium?|Cái này có cỡ vừa không?
I'll take it|Tôi lấy cái này|
- It fits well. I'll take it.|Vừa lắm. Tôi lấy cái này.
- Ten dollars? OK, I'll take it.|Mười đô hả? OK, tôi lấy.
- I love this color. I'll take it!|Tôi thích màu này quá. Tôi lấy!
on sale|đang giảm giá|for sale là đang được rao bán
- These shoes are on sale.|Đôi giày này đang giảm giá.
- Is this shirt on sale?|Áo này có giảm giá không?
- I bought it on sale.|Tôi mua lúc giảm giá.
keep the change|giữ tiền thối đi|
- Here's twenty. Keep the change.|Hai mươi đây. Khỏi thối nhé.
- Thank you, keep the change.|Cảm ơn, khỏi thối nhé.
- He told the driver to keep the change.|Anh ấy bảo tài xế giữ tiền thối.
#ph6|Ra ngoài|Ăn uống|Can I get là cách gọi món rất tự nhiên ở Mỹ.
Can I get|Cho tôi (gọi món)|Tự nhiên khi gọi món
- Can I get an iced coffee, please?|Cho tôi một cà phê đá nhé?
- Can I get the chicken soup?|Cho tôi súp gà nhé?
- Can I get some water, please?|Cho tôi xin ít nước nhé?
Would you like|Bạn dùng, bạn muốn|Lịch sự
- Would you like some tea?|Bạn dùng chút trà nhé?
- Would you like a bag?|Bạn có cần túi không?
- Would you like to sit here?|Bạn muốn ngồi đây không?
Have you eaten yet?|Bạn ăn chưa?|Là câu hỏi thật hoặc lời rủ ăn, không phải câu chào
- Have you eaten yet? Let's get lunch.|Bạn ăn chưa? Đi ăn trưa đi.
- It's two o'clock. Have you eaten yet?|Hai giờ rồi. Bạn ăn chưa?
- Have you eaten yet? There's some rice.|Bạn ăn chưa? Có cơm đó.
for here or to go|ăn ở đây hay mang đi|Nhân viên quán hay hỏi
- Is that for here or to go?|Món này ăn ở đây hay mang đi ạ?
- For here or to go? To go, please.|Ăn ở đây hay mang đi? Cho tôi mang đi.
- Two coffees. For here or to go?|Hai cà phê. Uống ở đây hay mang đi ạ?
Can we get the check?|Cho chúng tôi tính tiền|check là hóa đơn ở nhà hàng Mỹ
- Excuse me, can we get the check?|Cho hỏi, tính tiền giúp chúng tôi nhé?
- Can we get the check, please?|Cho chúng tôi tính tiền nhé?
- We're done. Can we get the check?|Chúng tôi ăn xong rồi. Tính tiền nhé?
split the bill|chia tiền ăn|
- Let's split the bill.|Mình chia tiền đi.
- Do you want to split the bill?|Bạn muốn chia tiền không?
- We always split the bill.|Chúng tôi luôn chia tiền.
eat out|ăn ngoài|
- We eat out on Fridays.|Thứ Sáu chúng tôi ăn ngoài.
- I don't want to cook. Let's eat out.|Tôi không muốn nấu. Đi ăn ngoài đi.
- Eating out is expensive.|Ăn ngoài tốn tiền lắm.
I'm full|Tôi no rồi|
- No, thanks. I'm full.|Không, cảm ơn. Tôi no rồi.
- I'm full, but it was delicious.|Tôi no rồi, nhưng ngon lắm.
- I'm so full. I can't eat any more.|Tôi no quá. Không ăn nổi nữa.
#ph7|Ra ngoài|Đi lại, hỏi đường|Xe buýt, tàu, máy bay: get on, get off. Xe hơi, taxi: get in, get out of.
How do I get to|Đi đến (nơi nào) bằng đường nào|
- How do I get to the airport?|Đi đến sân bay thế nào?
- How do I get to your office?|Đến văn phòng bạn đi đường nào?
- Excuse me, how do I get to the hotel?|Cho hỏi, đi đến khách sạn thế nào?
How long does it take?|Mất bao lâu?|
- How long does it take by car?|Đi xe hơi mất bao lâu?
- How long does it take to get there?|Đến đó mất bao lâu?
- How long does it take to fix it?|Sửa mất bao lâu?
get on|lên (xe buýt, tàu, máy bay)|*
- We get on the bus here.|Mình lên xe buýt ở đây.
- She got on the wrong train.|Cô ấy lên nhầm tàu.
- Please get on the plane now.|Xin mời lên máy bay ngay.
get off|xuống (xe buýt, tàu, máy bay)|*
- Where do I get off?|Tôi xuống ở đâu?
- Get off at the next stop.|Xuống ở trạm kế tiếp nhé.
- We got off the train at noon.|Chúng tôi xuống tàu lúc trưa.
get in|lên (xe hơi, taxi)|
- Get in the car, please.|Lên xe đi nào.
- He got in a taxi.|Anh ấy lên taxi.
- It's raining. Get in!|Mưa rồi. Lên xe đi!
go straight|đi thẳng|
- Go straight, then turn right.|Đi thẳng, rồi rẽ phải.
- Go straight for five minutes.|Đi thẳng năm phút.
- Go straight and you'll see the park.|Đi thẳng là bạn thấy công viên.
get lost|bị lạc đường|Nói riêng "Get lost!" là câu đuổi người, bất lịch sự
- I always get lost in this city.|Ở thành phố này tôi luôn bị lạc.
- We got lost last night.|Tối qua chúng tôi bị lạc.
- Use the map so you don't get lost.|Dùng bản đồ để khỏi bị lạc.
check in|làm thủ tục nhận phòng, lên máy bay|
- We can check in at two.|Hai giờ mình nhận phòng được.
- Where do I check in?|Tôi làm thủ tục ở đâu?
- I'd like to check in, please.|Tôi muốn làm thủ tục nhận phòng.
take off|cất cánh; cởi ra|*
- The plane takes off at nine.|Máy bay cất cánh lúc chín giờ.
- Please take off your shoes.|Vui lòng cởi giày.
- He took off his jacket.|Anh ấy cởi áo khoác.
break down|bị hư (xe, máy)|*
- My motorbike broke down today.|Hôm nay xe máy tôi bị hư.
- The machine breaks down every month.|Tháng nào máy cũng hư.
- What do we do if the car breaks down?|Xe hư thì mình làm sao?
#ph8|Công việc|Ở văn phòng|Cụm dùng mỗi ngày với đồng nghiệp và sếp.
work on|làm (một việc đang dở)|
- I'm working on the report.|Tôi đang làm báo cáo.
- What are you working on?|Bạn đang làm việc gì vậy?
- We need to work on this today.|Hôm nay mình cần làm việc này.
take care of|lo, giải quyết|
- Don't worry, I'll take care of it.|Đừng lo, tôi sẽ lo việc đó.
- She takes care of the paperwork.|Cô ấy lo giấy tờ.
- Can you take care of this client?|Bạn lo khách này được không?
fill out|điền (mẫu đơn)|Người Mỹ hay nói fill out, người Anh nói fill in
- Please fill out this form.|Vui lòng điền mẫu này.
- I filled out the application.|Tôi đã điền hồ sơ rồi.
- Do I need to fill out anything?|Tôi có cần điền gì không?
write down|ghi lại|*
- Let me write that down.|Để tôi ghi lại.
- Please write down your phone number.|Vui lòng ghi lại số điện thoại của bạn.
- I write down new words every day.|Tôi ghi lại từ mới mỗi ngày.
go over|xem lại, rà lại|
- Let's go over the contract.|Mình xem lại hợp đồng nhé.
- Can we go over it one more time?|Mình rà lại một lần nữa được không?
- We went over the prices this morning.|Sáng nay chúng tôi đã rà lại giá.
set up a meeting|sắp xếp cuộc họp|
- Can we set up a meeting next week?|Tuần sau mình sắp xếp họp được không?
- I'll set up a meeting with the client.|Tôi sẽ sắp xếp họp với khách.
- She set up a meeting for Monday.|Cô ấy đã sắp xếp họp vào thứ Hai.
let me know|cho tôi biết nhé|
- Let me know if you need help.|Cần giúp thì cho tôi biết nhé.
- Please let me know by Friday.|Vui lòng cho tôi biết trước thứ Sáu.
- Let me know what you think.|Cho tôi biết bạn nghĩ sao nhé.
just a reminder|nhắc nhẹ|Hay dùng trong tin nhắn, email
- Just a reminder: the meeting is at two.|Nhắc nhẹ: hai giờ họp nhé.
- Just a reminder, tomorrow is a holiday.|Nhắc nhẹ, mai là ngày lễ.
- Just a reminder to send the invoice.|Nhắc nhẹ là nhớ gửi hóa đơn nhé.
be able to|có thể, làm được|*
- We are able to help you.|Chúng tôi có thể giúp bạn.
- I'm not able to come today.|Hôm nay tôi không đến được.
- Will you be able to finish it?|Bạn sẽ làm xong được không?
make a mistake|phạm lỗi, làm sai|Dùng make, không dùng do
- Sorry, I made a mistake.|Xin lỗi, tôi làm sai rồi.
- Everyone makes mistakes.|Ai cũng có lúc sai.
- I don't want to make a mistake.|Tôi không muốn làm sai.
#ph9|Công việc|Nói với khách hàng|Lịch sự mà đơn giản: Could you, Can I, Thanks for.
How can I help you?|Tôi giúp gì được cho bạn?|
- Good morning. How can I help you?|Chào buổi sáng. Tôi giúp gì được ạ?
- How can I help you today?|Hôm nay tôi giúp gì được cho bạn?
- Hello, this is Lan. How can I help you?|Xin chào, tôi là Lan. Tôi giúp gì được ạ?
get back to you|phản hồi lại cho bạn|
- I'll get back to you tomorrow.|Mai tôi sẽ phản hồi bạn.
- Let me check and get back to you.|Để tôi kiểm tra rồi báo lại bạn.
- He will get back to you by email.|Anh ấy sẽ phản hồi bạn qua email.
as soon as possible|càng sớm càng tốt|Nghe hơi gấp, thêm please cho nhẹ
- Please reply as soon as possible.|Vui lòng trả lời càng sớm càng tốt.
- We'll fix it as soon as possible.|Chúng tôi sẽ sửa sớm nhất có thể.
- I need it as soon as possible.|Tôi cần nó càng sớm càng tốt.
thanks for|cảm ơn vì|Sau for là danh từ hoặc V-ing
- Thanks for your help.|Cảm ơn bạn đã giúp.
- Thanks for waiting.|Cảm ơn bạn đã chờ.
- Thanks for your quick reply.|Cảm ơn bạn đã trả lời nhanh.
Could you please|Bạn vui lòng|Lịch sự
- Could you please sign here?|Bạn vui lòng ký vào đây nhé?
- Could you please send me your passport?|Bạn vui lòng gửi tôi hộ chiếu nhé?
- Could you please wait a minute?|Bạn vui lòng chờ một chút nhé?
wait for|chờ (ai, cái gì)|Nhớ có for
- I'm waiting for the client.|Tôi đang chờ khách.
- Please wait for my email.|Vui lòng chờ email của tôi.
- Who are you waiting for?|Bạn đang chờ ai?
no problem|không có gì, không sao|Thân mật
- Thank you! No problem.|Cảm ơn bạn! Không có gì.
- No problem. I can do it today.|Không sao. Hôm nay tôi làm được.
- You need more time? No problem.|Bạn cần thêm thời gian hả? Không sao.
#ph10|Công việc|Điện thoại, tin nhắn|Mở đầu cuộc gọi: This is + tên, không nói I am.
Can I speak to|Cho tôi nói chuyện với|
- Hi, can I speak to Mr. Brown?|Chào, cho tôi gặp ông Brown được không?
- Can I speak to the manager, please?|Cho tôi nói chuyện với quản lý nhé?
- This is Mai. Can I speak to Tom?|Mai đây. Cho tôi gặp Tom được không?
hold on|chờ chút|Thân mật
- Hold on a second, please.|Chờ một chút nhé.
- Hold on, I can't find my pen.|Chờ chút, tôi chưa tìm thấy bút.
- Can you hold on? My boss is calling.|Bạn chờ chút được không? Sếp tôi đang gọi.
call back|gọi lại|
- Can I call you back later?|Lát tôi gọi lại được không?
- She will call back this afternoon.|Chiều nay cô ấy sẽ gọi lại.
- Please call me back.|Gọi lại cho tôi nhé.
leave a message|để lại lời nhắn|
- Can I leave a message?|Tôi để lại lời nhắn được không?
- He isn't here. Do you want to leave a message?|Anh ấy không có ở đây. Bạn muốn để lại lời nhắn không?
- I left a message for you.|Tôi có để lại lời nhắn cho bạn.
hang up|cúp máy|
- Please don't hang up.|Xin đừng cúp máy.
- He hung up on me.|Anh ấy cúp máy ngang với tôi.
- I have to hang up now.|Giờ tôi phải cúp máy rồi.
text me|nhắn tin cho tôi|
- Text me when you get home.|Về tới nhà thì nhắn tôi nhé.
- Text me the address.|Nhắn tôi địa chỉ nhé.
- I'm in a meeting. Text me.|Tôi đang họp. Nhắn tin cho tôi nhé.
turn on|bật|*
- Turn on the light, please.|Bật đèn giúp tôi nhé.
- How do I turn on this machine?|Máy này bật thế nào?
- He turned on the TV.|Anh ấy bật ti vi.
turn off|tắt|*
- Please turn off your phone.|Vui lòng tắt điện thoại.
- Don't turn off the computer.|Đừng tắt máy tính.
- I forgot to turn off the fan.|Tôi quên tắt quạt.
turn down|vặn nhỏ; từ chối|
- Can you turn down the music?|Bạn vặn nhỏ nhạc được không?
- Turn it down, please. It's too loud.|Vặn nhỏ lại nhé. Ồn quá.
- She turned down the job.|Cô ấy từ chối công việc đó.
#ph11|Cảm xúc, ý kiến|Nói ý kiến, cảm xúc|Từ chối ý kiến nhẹ nhàng: I don't think so.
I think so|Tôi nghĩ vậy|
- Is he coming? I think so.|Anh ấy có đến không? Tôi nghĩ là có.
- I think so, but let me check.|Tôi nghĩ vậy, nhưng để tôi kiểm tra.
- Is it open today? Yes, I think so.|Hôm nay có mở cửa không? Có, tôi nghĩ vậy.
I don't think so|Tôi không nghĩ vậy|Nói không một cách nhẹ nhàng
- Is it expensive? I don't think so.|Nó có đắt không? Tôi nghĩ là không.
- I don't think so. It's too late.|Tôi không nghĩ vậy. Trễ quá rồi.
- Sorry, I don't think so.|Xin lỗi, tôi nghĩ là không.
of course|dĩ nhiên rồi|*
- Can you help me? Of course!|Bạn giúp tôi được không? Dĩ nhiên rồi!
- Of course, you can sit here.|Dĩ nhiên, bạn ngồi đây được mà.
- Are you angry? Of course not.|Bạn giận hả? Dĩ nhiên là không.
that makes sense|nghe hợp lý, hiểu rồi|
- Oh, OK. That makes sense.|À, OK. Hợp lý rồi.
- That makes sense. Thank you for explaining.|Tôi hiểu rồi. Cảm ơn bạn đã giải thích.
- This doesn't make sense to me.|Cái này tôi thấy khó hiểu.
never mind|thôi, không có gì đâu|
- Never mind. I found it.|Thôi khỏi. Tôi tìm thấy rồi.
- What did you say? Never mind.|Bạn nói gì? Thôi, không có gì.
- Never mind, I can do it myself.|Thôi, tôi tự làm được.
don't worry about it|đừng bận tâm|
- Sorry I'm late. Don't worry about it.|Xin lỗi tôi trễ. Đừng bận tâm.
- Don't worry about it. It's OK.|Đừng bận tâm. Không sao mà.
- It was a small mistake. Don't worry about it.|Lỗi nhỏ thôi. Đừng bận tâm.
I can't wait|Tôi háo hức quá|
- I can't wait for the weekend.|Tôi mong tới cuối tuần quá.
- I can't wait to see you!|Tôi mong gặp bạn quá!
- We're going to the beach. I can't wait!|Mình sắp đi biển. Háo hức quá!
I'm tired of|Tôi chán ngán|tired of là chán. tired thôi là mệt
- I'm tired of this traffic.|Tôi ngán kẹt xe lắm rồi.
- I'm tired of waiting.|Tôi chán chờ đợi rồi.
- She's tired of the same food.|Cô ấy ngán ăn hoài một món.
I'm sorry to hear that|Tôi rất tiếc khi nghe vậy|Khi nghe tin buồn
- You're sick? I'm sorry to hear that.|Bạn ốm hả? Tôi rất tiếc.
- I'm so sorry to hear that.|Nghe vậy tôi tiếc quá.
- I'm sorry to hear that. Can I help?|Tôi rất tiếc. Tôi giúp gì được không?
not at all|không hề|*
- Are you tired? Not at all.|Bạn mệt không? Không hề.
- Do you mind? Not at all.|Bạn có phiền không? Không phiền chút nào.
- It's not difficult at all.|Nó không khó chút nào.
good for you|mừng cho bạn|Nói giọng vui, vì giọng mỉa thì thành châm chọc
- You got the job? Good for you!|Bạn được nhận việc hả? Mừng cho bạn!
- Good for you! That's great news.|Mừng cho bạn! Tin vui quá.
- You run every day? Good for you.|Bạn chạy bộ mỗi ngày hả? Giỏi quá.
`;
const PH = { src: 'Cụm có ghi "A2 Cambridge" nằm trong danh sách từ vựng A2 Key của Cambridge. Các cụm còn lại do app chọn theo tình huống hằng ngày. Ví dụ do app tự soạn.', lessons: [] };
PH_RAW.trim().split(/\r?\n/).forEach(l => {
  const p = l.replace(/^[#-] ?/, '').split('|').map(x => x.trim()), les = PH.lessons[PH.lessons.length - 1];
  if (l[0] === '#') PH.lessons.push({ id: p[0], g: p[1], t: p[2], note: p[3], items: [] });
  else if (l[0] === '-') { const c = les.items.filter(x => x.k).pop(); if (!c.ex) c.ex = p[0]; les.items.push({ en: p[0], vi: p[1], h: c.en }); }
  else { const n = [p[2][0] === '*' ? 'A2 Cambridge' : '', p[2].replace('*', '')].filter(Boolean).join('. '); les.items.push({ en: p[0], vi: p[1], h: p[0], k: 'v', ...(n ? { n } : {}) }); }
});
