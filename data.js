// Vocabulary: [word, phonetic, category, definition, 日本語, example, 例文]  -> add rows freely, the whole app scales
const VOCAB=[
["commute","/kəˈmjuːt/","Daily Life","to travel regularly between home and work","通勤する","I commute to work by train.","私は電車で通勤しています。"],
["groceries","/ˈɡroʊsəriz/","Daily Life","food and household items you buy at a store","食料品","I need to buy groceries tonight.","今夜食料品を買わなければ。"],
["neighbor","/ˈneɪbər/","Daily Life","a person who lives near you","隣人","My neighbor is very friendly.","隣の人はとても親切です。"],
["deadline","/ˈdedlaɪn/","Business & Industrial","the time by which something must be finished","締め切り","We must meet the deadline on Friday.","金曜日の締め切りに間に合わせなければ。"],
["supplier","/səˈplaɪər/","Business & Industrial","a company that provides goods","供給業者","Our supplier delayed the shipment.","供給業者が出荷を遅らせた。"],
["inventory","/ˈɪnvəntɔːri/","Business & Industrial","the goods a business has in stock","在庫","We check the inventory every week.","毎週在庫を確認します。"],
["quote","/kwoʊt/","Commercial","a price a seller offers for a job or product","見積もり","Could you send me a quote?","見積もりを送っていただけますか。"],
["refund","/ˈriːfʌnd/","Commercial","money paid back to a customer","返金","I'd like a refund, please.","返金をお願いします。"],
["discount","/ˈdɪskaʊnt/","Commercial","a reduction in price","割引","Is there a discount for students?","学生割引はありますか。"],
["totally","/ˈtoʊtəli/","Casual Slang","completely, used casually","完全に・まじで","I totally forgot about it.","完全に忘れてた。"],
["hang out","/hæŋ aʊt/","Casual Slang","to spend time relaxing with friends","遊ぶ・たむろする","Let's hang out this weekend.","今週末遊ぼうよ。"],
["no worries","/noʊ ˈwɜːriz/","Casual Slang","it's fine; don't worry","気にしないで","No worries, it happens.","気にしないで、よくあることだよ。"],
["itinerary","/aɪˈtɪnəreri/","Travel","a planned route or schedule for a trip","旅程","Here is our itinerary for Kyoto.","これが京都の旅程です。"],
["layover","/ˈleɪoʊvər/","Travel","a short stop between flights","乗り継ぎ待ち","We have a two-hour layover.","2時間の乗り継ぎ待ちがあります。"],
["luggage","/ˈlʌɡɪdʒ/","Travel","bags and suitcases for travel","手荷物","My luggage didn't arrive.","私の荷物が届きませんでした。"],
["bandwidth","/ˈbændwɪdθ/","Tech","capacity of a network, or free time at work","帯域幅・余裕","I don't have the bandwidth right now.","今は余裕がありません。"],
["update","/ˈʌpdeɪt/","Tech","a newer version of software","更新","Please install the latest update.","最新の更新を入れてください。"],
["password","/ˈpæswɜːrd/","Tech","a secret word used to log in","パスワード","I forgot my password.","パスワードを忘れました。"]];
// Daily challenge: [日本語, English, distractor words, nuance note]
const SENT=[
["私は明日友達に会う予定です。","I am going to meet my friend tomorrow.","yesterday with","'Going to' shows a plan."],
["電車で通勤しています。","I commute to work by train.","on bus","Use 'by' with transport."],
["金曜日までに終わらせなければなりません。","I have to finish it by Friday.","until at","'By' = no later than."],
["見積もりを送っていただけますか。","Could you send me a quote?","give the","'Could you' is polite."],
["今夜は食料品を買う必要があります。","I need to buy groceries tonight.","some at","'Groceries' is always plural."],
["彼は昨日遅くまで働いていました。","He was working late yesterday.","is did","Past continuous: was + -ing."],
["気にしないで、よくあることだよ。","No worries, it happens.","problem is","Casual and friendly."],
["この週末に遊びませんか。","Do you want to hang out this weekend?","on go","'Hang out' = relax together."],
["空港で荷物をなくしました。","I lost my luggage at the airport.","in bag","'Luggage' is uncountable."],
["最新の更新を入れてください。","Please install the latest update.","newest to","'Latest' = most recent."],
["返金をお願いしたいのですが。","I would like to ask for a refund.","give me","'Would like' is polite."],
["今は余裕がありません。","I don't have the bandwidth right now.","time is","Business idiom for being too busy."]];
// Shadowing: [textbook, casual, 日本語, tip]
const SHADOW=[
["going to","gonna","〜するつもり","'going to' shrinks to 'gonna'."],
["want to","wanna","〜したい","'want to' shrinks to 'wanna'."],
["should have","should've","〜すべきだった","Sounds like 'should-uv'."],
["What do you","Whaddya","何を〜？","Words glide into one."],
["Did you eat?","Jeet?","食べた？","'Did you' becomes 'jyou'."],
["Give me a minute","Gimme a minute","ちょっと待って","'Give me' becomes 'gimme'."]];
