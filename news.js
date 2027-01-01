// ニュースデータ（index.html と news.html で共有）
// date: "YYYY.MM.DD", category: カテゴリ, title: 一覧タイトル（※リンクやHTMLタグは入れない。Homeでは行全体がリンクになるため）, slug: ASCII識別子(省略時は連番)
// 業績ページの学会発表へつなぐには links:[{label:"この大会での発表を見る",url:"publications.html#ev-<大会ID>"}]（大会IDは events.js の id）
// body の中で段落を分けたいときは、分け目に </p><p> を入れる（本文全体が <p>…</p> で包まれるため）
// category「フィールド」の記事は Home の右列・News ページの「フィールド」タブに分かれて表示される（isField を参照）
// body: 展開時の本文(省略可), photos: 画像パス配列(省略可), captions: キャプション配列(省略可), links: [{label,url}](省略可)
// category「論文」の記事は、photos に論文1ページ目の上部（誌名から著者名まで）を切り抜いた画像を1枚入れる（サムネイルは左寄せで切り抜かれる）
// 一覧の右端の小さな写真（サムネイル）は photos の1枚目から作る。別の写真にしたい記事は photos の前に thumbFrom:3,（3枚目を使う）、出したくない記事は thumbFrom:0, と書く。
//   図・グラフ・看板・貼り紙の写真は避け、人や風景が写っているものを選ぶ。写真を足す・並べ替える・thumbFrom を変えたら python tools/make_news_thumbs.py を回す
window.NEWS = [
  {date:"2026.12.29",category:"フィールド",slug:"niigata-kaetsu",title:"新潟・下越の水田で、10断面と66か所の土壌調査をやり切りました！",
   body:'12/14–24、新潟県の下越地域。河上さんの研究テーマである水田土壌の断面調査と、2023年に行った胎内市の水田の集中調査の追跡調査をしてきました。雨にも負けず雪にも負けず、亀村くんや宮崎くん、新潟食料農業大学の教員や学生のみなさんにも手伝ってもらいながら、10断面の調査と、66か所の作土・次表層土のサンプリングをやり切りました！基本的には暖冬の恩恵を受けて、12月の新潟とは思えないぐらい天候に恵まれた調査でした。</p><p>断面調査で雨雪よけにテントを張っていたら、「田んぼで若者がBBQをしている」との連絡を受けた持ち主の方が覗きに来られて、笑い合ったり。寒い中、夜明け前から日没後までの調査が一週間以上続きましたが、終始楽しく調査できました。食農大の方々とも交流し、お互いに刺激を受け合いました。楽しく頑張れる方々と一緒に仕事ができるのは幸せですね。</p><p>最終日には、JA北新潟の方への土壌調査見学会を開くこともできました！貴重な経験をさせていただき、ありがとうございます。生産者の方への説明や交渉などをしてくださった水澤部長はじめ、JA北新潟営農販売部など関係者の方々に感謝申し上げます。分析結果が楽しみです！！あと、最後まで持ちこたえてくれた自分の腰にも感謝！！</p><p>みなさま、良いお年を！',
   thumbFrom:11, photos:["img/news/2026-12-29-niigata-kaetsu/01.jpg","img/news/2026-12-29-niigata-kaetsu/02.jpg","img/news/2026-12-29-niigata-kaetsu/03.jpg","img/news/2026-12-29-niigata-kaetsu/04.jpg","img/news/2026-12-29-niigata-kaetsu/05.jpg","img/news/2026-12-29-niigata-kaetsu/06.jpg","img/news/2026-12-29-niigata-kaetsu/07.jpg","img/news/2026-12-29-niigata-kaetsu/08.jpg","img/news/2026-12-29-niigata-kaetsu/09.jpg","img/news/2026-12-29-niigata-kaetsu/10.jpg","img/news/2026-12-29-niigata-kaetsu/11.jpg","img/news/2026-12-29-niigata-kaetsu/12.jpg","img/news/2026-12-29-niigata-kaetsu/13.jpg","img/news/2026-12-29-niigata-kaetsu/14.jpg","img/news/2026-12-29-niigata-kaetsu/15.jpg","img/news/2026-12-29-niigata-kaetsu/16.jpg","img/news/2026-12-29-niigata-kaetsu/17.jpg","img/news/2026-12-29-niigata-kaetsu/18.jpg","img/news/2026-12-29-niigata-kaetsu/19.jpg","img/news/2026-12-29-niigata-kaetsu/20.jpg","img/news/2026-12-29-niigata-kaetsu/21.jpg","img/news/2026-12-29-niigata-kaetsu/29.jpg","img/news/2026-12-29-niigata-kaetsu/22.jpg","img/news/2026-12-29-niigata-kaetsu/23.jpg","img/news/2026-12-29-niigata-kaetsu/30.jpg","img/news/2026-12-29-niigata-kaetsu/24.jpg","img/news/2026-12-29-niigata-kaetsu/25.jpg","img/news/2026-12-29-niigata-kaetsu/26.jpg","img/news/2026-12-29-niigata-kaetsu/27.jpg","img/news/2026-12-29-niigata-kaetsu/31.jpg","img/news/2026-12-29-niigata-kaetsu/34.jpg","img/news/2026-12-29-niigata-kaetsu/32.jpg","img/news/2026-12-29-niigata-kaetsu/33.jpg","img/news/2026-12-29-niigata-kaetsu/28.jpg"],
   captions:["マンガン斑！","","","","","テントを張って、冬の新潟の雨雪に負けずに土壌断面調査","","広い田んぼにぽつんとテント","もともと潟だった地域の水田では、排水部隊が必須です","頼もしい排水戦士たち","","","","表層土のサンプリング","雪の朝、キツネに出会いました","雪景色の中の土壌号","日の出直後、雪の降りしきる凍える山手でも負けずに土を採りました！","雪の残る田んぼでも断面調査","比較的浅いところから巨礫が出現。昭和42年の羽越水害のときのものだそうです","美しき田んぼプチ断面！！！！教科書に出てきそうな、典型的な作土直下の鉄の集積と、その下に続くマンガンの集積！","一日の終わりの夕焼け","","ご褒美の綺麗な朝焼け","日本一小さな山脈、櫛形山脈","美しい夕焼け","","日が沈んで、月が出るまで","最終日の朝、JA北新潟","最終日の断面","断面の中に入って","JA北新潟の方への土壌調査見学会","泥だらけの手で","断面の層位について参加者に説明","京都から土壌号で往復、1850km以上走破しました！"]},
  {date:"2026.12.04",category:"学会",slug:"kansai-kochi",title:"日本土壌肥料学会 関西支部会（高知）で2件発表",
   body:'12/3、高知。河上さんは、これまでの可給態ケイ酸の結果に、新たに測った可給態窒素を合わせると、玄米品質とどう関係するのかを発表しました。県の農業試験場など現場に近い方の参加が多く、有意義な意見交換ができました！僕は、去年卒業した石田さんと取り組んだ、ベトナムの熱帯林の強風化土壌の硝酸化成について発表しました。博士課程の頃からカメルーンで続けてきたテーマです。</p><p>河上さんは、去年分析したデータに今年の実験を重ね、解析も進めながらの、怒涛の発表ラッシュの一年でした。走り切ったことは糧になるし、次の課題も見えてきて、実り多き一年になったと思います。ここからは論文にまとめる番。何はともあれ、お疲れさまでした。引き続き前のめりに楽しんでいきましょう！',
   photos:["img/news/2026-12-04-kansai-kochi/01.jpg","img/news/2026-12-04-kansai-kochi/02.jpg","img/news/2026-12-04-kansai-kochi/04.jpg","img/news/2026-12-04-kansai-kochi/05.jpg","img/news/2026-12-04-kansai-kochi/06.jpg","img/news/2026-12-04-kansai-kochi/03.jpg"],
   captions:["発表する河上さん","学会翌日のシンポジウムでは、高知県の最新の農業技術について","高知の清水鯖！","ド迫力の藁焼きカツオ","海の幸をいただきました","高知は日本酒も豊富ですね〜"],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-jssspn-kansai2026"}]},
  {date:"2026.12.01",category:"お知らせ",slug:"yamanashi",title:"山梨大学で根の滲出物の分析をしてきました",
   body:'師走になりましたね！！11/30、共同研究者の向井先生のところで実験をさせてもらいに、雄生君と山梨大学にお邪魔しました。北タイの森林や樹園地で採取した根の滲出物の化学組成を分析します。雄生君は今週いっぱい、実験をさせてもらう予定です。澄み渡る青空に、冠雪した南アルプスの峰々や富士山の眺望が素晴らしいキャンパスでした！甲府駅前には武田信玄が鎮座していました。',
   photos:["img/news/2026-12-01-yamanashi/01.jpg","img/news/2026-12-01-yamanashi/02.jpg","img/news/2026-12-01-yamanashi/03.jpg","img/news/2026-12-01-yamanashi/04.jpg","img/news/2026-12-01-yamanashi/05.jpg","img/news/2026-12-01-yamanashi/06.jpg","img/news/2026-12-01-yamanashi/12.jpg","img/news/2026-12-01-yamanashi/08.jpg","img/news/2026-12-01-yamanashi/09.jpg","img/news/2026-12-01-yamanashi/10.jpg","img/news/2026-12-01-yamanashi/11.jpg"],
   captions:["初めて山梨大にきました","キャンパスのローソン","キャンパスからは雪化粧の南アルプスがきれいに見えて気持ちがいいです","有機酸を測定しています","リン酸を測定しています","","武田信玄公が鎮座！","ほうとう","甲斐サーモンに","桜肉。甲府名物いただきました","帰りの電車の車窓から見えた富士山"]},
  {date:"2026.11.26",category:"フィールド",slug:"tea-1125",title:"茶園で溶脱水とガスフラックスのサンプリングをしました！",
   body:'11/25–26、昼から翌朝にかけて、茶園で溶脱水とガスフラックスのサンプリング。夜は1度、朝は−2度の寒い中での作業でしたが、バーニングレッドのエクストレイル（通称・土壌号）を見ながら、熱い気持ちでサンプリングしました！茶園で見る満月に、朝焼けに、雲海に、心癒されました。',
   thumbFrom:3, photos:["img/news/2026-11-26-tea-1125/04.jpg","img/news/2026-11-26-tea-1125/05.jpg","img/news/2026-11-26-tea-1125/06.jpg","img/news/2026-11-26-tea-1125/07.jpg","img/news/2026-11-26-tea-1125/08.jpg","img/news/2026-11-26-tea-1125/09.jpg","img/news/2026-11-26-tea-1125/10.jpg","img/news/2026-11-26-tea-1125/01.jpg","img/news/2026-11-26-tea-1125/02.jpg","img/news/2026-11-26-tea-1125/03.jpg"],
   captions:["ガスをリアルタイムで測定する様子","狭い通路でかがんで作業するのは大変です","茶園で作業する亀村君","色づいた山々の紅葉。月日は流れます","茶園に輝く満月、いとをかし","早朝、土壌号のフロントガラスが凍結","朝7時過ぎ、茶園に着いたら気温が−2度","早朝の朝焼け。遠くに雲海も見えます。早起きのご褒美","霜にも負けず頑張る寝起きの亀村君","溶脱水を採取する様子。寒すぎてシャーベット状になっていました…"]},
  {date:"2026.11.26",category:"フィールド",slug:"campus-sampling-3",title:"学内圃場で稲わら分解実験の3回目のサンプリングをしました！",
   body:'11/25、宮崎くんの3回目のサンプリングを行いました。早朝にサンプリングし、その後、実験室で土を篩いました。埋設から半年。4か月ほどの湛水条件のあと、水を落とした状態で2か月弱。その間にどれぐらい残渣が分解したのか、部位によってどれぐらい違うのか、結果が出るのがとっても楽しみです！',
   photos:["img/news/2026-11-26-campus-sampling-3/01.jpg","img/news/2026-11-26-campus-sampling-3/02.jpg","img/news/2026-11-26-campus-sampling-3/03.jpg","img/news/2026-11-26-campus-sampling-3/04.jpg"],
   captions:["サンプリング前の圃場","パイプを抜き取る宮崎くん","","抜き取ったあと。残りのパイプは埋設から1年後、あと半年たってから抜き取ります"]},
  {date:"2026.11.22",category:"お知らせ",slug:"keishin-seminar",title:"京神3大学土壌研合同セミナーに参加",
   body:'11/21–22、神戸大・京都府立大・京都大の土壌学研究室による合同セミナー＠あうる京北に参加しました。京大からは教員2名と学生6名、全体では27名。今年で5回目。毎年の参加者が一段ずつ積み上げて、ここまで育ってきた場です。他流試合によって、自分のラボが取り組んでいる研究の位置づけを知り、土壌学の広さを体感し、それぞれの熱い想いを感じ、いろいろな種類の研究の楽しさを実感してくれたのではないかと思います。開催に至った経緯（第1回の報告）と第3回の報告は、写真の下のリンクからどうぞ。',
   photos:["img/news/2026-11-22-keishin-seminar/02.jpg","img/news/2026-11-22-keishin-seminar/03.jpg","img/news/2026-11-22-keishin-seminar/04.jpg","img/news/2026-11-22-keishin-seminar/01.jpg"],
   captions:["亀村君の発表","河上さんの発表","質疑と議論の時間","ポスター発表の時間。宮崎くんも発表しました"],
   links:[{label:"始まった経緯：第1回の開催報告（日本土壌肥料学雑誌 94(2), 152–153）",url:"https://doi.org/10.20710/dojo.94.2_152"},{label:"第3回の開催報告（日本土壌肥料学雑誌 96(3), 342–343）",url:"https://www.jstage.jst.go.jp/article/dojo/96/3/96_960325/_article/-char/ja"}]},
  {date:"2026.11.21",category:"お知らせ",slug:"kinki-kyogikai",title:"近畿土壌肥料研究協議会に参加（大阪）",
   body:'11/20、大阪。近畿6府県の農業現場の課題について情報を交換する会です。日々、生産現場と深く関わっている方々のお話を聞くこと、そしてそういう方々と交流を持つことは、現場のリアリティを知るうえでも大事だと感じています。ケイ酸関係での新たなつながりや、昔まったく別の場所でお会いした方との思いがけない再会もあり、今後の新たな展開につながっていきそうな出会いもあって、参加してすごくよかったです！',
   thumbFrom:0, photos:["img/news/2026-11-21-kinki-kyogikai/01.jpg"],
   captions:["会場の大阪産業創造館にて"]},
  {date:"2026.11.17",category:"お知らせ",slug:"tada-luzon",title:"多田君がフィリピン・ルソン島の水田調査へ旅立ちました",
   body:'11/17、多田君がフィリピン・ルソン島へ、水田土壌調査の後半戦に旅立ちました。2週間ほどの滞在です。IRRIでインターン中の永田君と一緒に頑張って！フィリピンの田んぼを満喫してきてちょうだい。'},
  {date:"2026.11.16",category:"フィールド",slug:"adult-program",title:"社会人履修プログラムで土壌断面の観察実習をしました！",
   body:'11/14、社会人履修証明プログラム「農業と農学の最前線」で土壌断面観察の回を担当しました。育種学分野の北白川の圃場をお借りして、午前中に断面を掘り、午後に受講生29名のみなさんと観察しました。この圃場は、もとは水田で、2020年からはおもにコムギ畑。いまも毎年夏に1か月ほど水を張っています。深さ20cmほどに耕盤があり、その下には鉄やマンガンの斑紋、わずかに還元の跡も見られました。65cm付近の土性が大きく異なる境界に鉄が強烈に集積し、カッチカチに固まっていました！</p><p>受講生のみなさんからは、1m掘るだけでその土地の歴史が見えてくることにワクワクした、畑で見かけていた青い土の理由がわかった、田畑を見る目が変わった、自分の庭や畑も掘ってみたい、といった感想がありました。実際に見て、触って、いろいろなことを実感してもらえたのが、何より嬉しかったです。</p><p>圃場を快く貸してくださった那須田先生、場所の調整から試掘の立ち会いまでしてくださった妹尾先生、本当にありがとうございました！',
   thumbFrom:2,
   photos:["img/news/2026-11-16-adult-program/01.jpg","img/news/2026-11-16-adult-program/02.jpg"],
   captions:["掘る前の圃場","受講生と観察した断面"]},
  {date:"2026.11.13",category:"フィールド",slug:"luzon-sampling",title:"フィリピン・ルソン島中部の水田で土壌を採取してきました！",
   body:'11/2–12、フィリピンで水田土壌調査をしてきました！フィリピンいちのコメどころ・ヌエバエシハ州です。乾季で田んぼに水はなく、野帳が隠れてしまうほど深い亀裂に感動しました。バーティソル地帯だそう。裏作でスイカやカボチャなどが植えられているところが多かったです。',
   photos:["img/news/2026-11-13-luzon-sampling/01.jpg","img/news/2026-11-13-luzon-sampling/02.jpg","img/news/2026-11-13-luzon-sampling/03.jpg","img/news/2026-11-13-luzon-sampling/04.jpg","img/news/2026-11-13-luzon-sampling/05.jpg","img/news/2026-11-13-luzon-sampling/06.jpg","img/news/2026-11-13-luzon-sampling/07.jpg","img/news/2026-11-13-luzon-sampling/08.jpg","img/news/2026-11-13-luzon-sampling/09.jpg","img/news/2026-11-13-luzon-sampling/10.jpg"],
   captions:["土壌採取した仲間と","サンプリングの説明に州庁へ","市役所へも","裏作のカボチャ","オーガーを使ってのサンプリング","深く大きな亀裂！！膨潤性2:1型粘土鉱物を感じます","裏作のスイカを運ぶ水牛さん","田んぼの土","拠点にした中央ルソン州立大学の学食",""]},
  {date:"2026.11.05",category:"受賞",slug:"jssspn-award",title:"日本土壌肥料学会奨励賞に選出",
   body:'第45回 <a href="https://jssspn.jp/info-secretariat-20261102_02/" target="_blank" rel="noopener">日本土壌肥料学会奨励賞</a>に選出されました。業績題目は「多様な湿潤生態環境下の農耕地における土壌養分動態の解明と持続的土壌管理技術の構築」。来年度の学会創立100周年記念大会（京都）で授賞式の予定です。これまでお世話になった諸先輩方や現在一緒に楽しく研究をしている学生の皆さんのおかげです。これを励みにより一層努力していきたいと思います！'},
  {date:"2026.11.02",category:"学会",slug:"lowph-gifu",title:"低pH国際シンポジウム（岐阜）で3件発表",
   body:'10/27–30、岐阜。酸性土壌の研究者が世界中から集まる国際学会で、研究室から3件のポスター発表を行いました。河上さんは、水田の下層土の可給態ケイ酸が、その田んぼにもともと備わったケイ酸の供給力を表すという話。亀村君は、長期無施肥の茶園と施肥を続けてきた茶園の土壌断面の比較。僕は、新潟の農家の水田でケイ酸資材が土のケイ酸と玄米品質にどう効いているかを発表しました。二人とも対面の国際学会はデビュー戦、しっかり発表していました！今後の研究の展開に深みが出そうな新たな出会いもあり、刺激的な4日間でした。3年後は中国、6年後はクロアチアでの開催だそうです。',
   photos:["img/news/2026-11-02-lowph-gifu/01.jpg","img/news/2026-11-02-lowph-gifu/02.jpg"],
   captions:["ポスター発表の様子",""],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-psilph2026"}]},
  {date:"2026.10.23",category:"フィールド",slug:"campus-pipe-move",title:"学内水田圃場でパイプの移設をしました！",
   body:'10/22、学内の水田圃場の耕うんに伴い、宮崎くんのパイプの移設作業を行いました。',
   photos:["img/news/2026-10-23-campus-pipe-move/01.jpg","img/news/2026-10-23-campus-pipe-move/02.jpg"],
   captions:["","移設したパイプ"]},
  {date:"2026.10.22",category:"お知らせ",slug:"nagata-irri",title:"永田君がIRRIのインターンへ旅立ちました",
   body:'10/21、永田君が地球環境学舎のインターンシップで、フィリピンの国際稲研究所（IRRI）へ旅立ちました。1月末までの約3か月です。ビザの手続きなどで直前はバタバタしましたが、無事に出発できて良かった。気をつけて、そして楽しんで。多くを学んできてほしいと思います。いってらっしゃい！'},
  {date:"2026.10.20",category:"フィールド",slug:"shugakuin-harvest",title:"修学院離宮での稲刈りに参加しました！",
   body:'10/19。間藤先生が管理されている離宮の棚田で、バインダーという刈取り機械を使って稲刈りし、稲木掛けを行いました。今年は9月の長雨で品質管理が難しかったそうです。',
   photos:["img/news/2026-10-20-shugakuin-harvest/01.jpg","img/news/2026-10-20-shugakuin-harvest/02.jpg"],
   captions:["稲木掛けを終えた棚田。奥に京都の街が見える","離宮の棚田に並ぶ稲木"]},
  {date:"2026.10.19",category:"お知らせ",slug:"fujii-madagascar",title:"雄生君がJICAのインターンでマダガスカルへ旅立ちました",
   body:'10/17、雄生君がJICAのインターンシップで、マダガスカルのアンカラファンツィカ国立公園へ旅立ちました。1か月ほどの滞在です。初めてのアフリカ、たくさんの刺激を全身に受けてきてほしいと思います！思いっきり楽しんで！'},
  {date:"2026.10.16",category:"フィールド",slug:"bnf-wrapup",title:"亀岡・小倉の水田、収穫が終わりました！",
   body:'10/15、宇治市小倉。6月に設置した測定機器を撤収し、今シーズンの水田での窒素固定の測定が終わりました。亀岡の無施肥水田と宇治の水田を約10日に1回ずつ、夏の間ずっと通いました。溶脱水を採るためのポーラスカップは引き続き埋設。イネが植わっていない間の水の動きも追いかけます。',
   photos:["img/news/2026-10-16-bnf-wrapup/01.jpg","img/news/2026-10-16-bnf-wrapup/02.jpg"],
   captions:["小倉の水田","亀岡の水田"]},
  {date:"2026.10.13",category:"学会",slug:"hust-ku",title:"HUST-KU International Symposium 2026（ハノイ）で4件発表・Best Poster Award 2件受賞",
   body:'10/5–9、地球環境学堂主催の国際シンポジウムの運営のため、ハノイに行ってきました。ハノイの朝はバイクで渋滞していました！！</p><p>シンポジウムは10/7、ハノイ工科大学での現地開催（オンライン併用）。研究室から4件のポスター発表をしました。亀村君は、長期無施肥の茶園土壌の酸性とリン酸。河上さんは、水田の下層土から供給されるケイ酸。雄生君は、北タイで森林を樹木作物の農園に変えたときの土の変化。宮崎くんは、<sup>13</sup>Cで印をつけたイネの残渣が、無施肥と慣行の水田土壌でどこへ行くのか。このうち亀村君と河上さんの発表が Best Poster Award を受賞しました。しっかり準備した成果が出ましたね。',
   photos:["img/news/2026-10-13-hust-ku/01.jpg","img/news/2026-10-13-hust-ku/02.jpg","img/news/2026-10-13-hust-ku/03.jpg","img/news/2026-10-13-hust-ku/04.jpg"],
   captions:["ハノイの朝","","","受賞者の発表（オンライン中継の画面）"],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-hustku2026"}]},
  {date:"2026.10.02",category:"フィールド",slug:"tea-garden-season",title:"茶園に通い始めて半年たちました！",
   body:'4月から10月まで、滋賀の茶園に1〜2週に1回通いました。土壌水の採取に加え、6月からはガスフラックスの測定も。肥料に頼らずお茶を育てる畑で、土の中で何が起きているのかを追いかけています。'},
  {date:"2026.10.01",category:"お知らせ",slug:"jistec-meeting",title:"国際科学技術財団の研究助成 交流会に参加（東京）",
   body:'9/30、東京。平成記念研究助成の採択者交流会に出席しました。分野の違う研究者と話せる貴重な機会でした！'},
  {date:"2026.09.30",category:"フィールド",slug:"tea-0928",title:"茶園で調査をしました！",
   body:'9/28–29、滋賀・奈良の茶園。ガスフラックスの測定をしました。自分で茶園へ来るのが約2か月ぶりだったことにビックリ。周りの田んぼのほとんどのイネが収穫されていて、季節が進んだことを実感しました。'},
  {date:"2026.09.25",category:"お知らせ",slug:"phd-wang-watanabe",title:"Wang君・渡邉伸一君が博士号を取得",
   body:'9/24、Wang君と渡邉伸一君に京都大学博士（農学）の学位が授与されました。Wang君は温帯酸性森林土壌における有機物の質とその窒素循環への潜在的影響の評価、渡邉君はマレーシア・インドネシア・カメルーンの熱帯林生態系の養分循環におけるO層（堆積腐植層）の役割をテーマに、長い時間をかけて粘り強く研究を積み重ねてきました。二人とも本当におめでとう！これからの活躍を楽しみにしています。'},
  {date:"2026.09.21",category:"フィールド",slug:"bnf-ogura-4",title:"小倉の水田で4回目の測定をしました！",
   body:'9/18、宇治市小倉。窒素固定の測定、4回目。稲穂が垂れてきました！！',
   photos:["img/news/2026-09-21-bnf-ogura-4/01.jpg"]},
  {date:"2026.09.16",category:"お知らせ",slug:"sansai-interview",title:"地球環境学堂のニュースレターにインタビューが載りました",
   body:'地球環境学堂 三才学林の <a href="https://www.ges.kyoto-u.ac.jp/ges/wp-content/pdf.js-master/web/viewer.html?file=https://www.ges.kyoto-u.ac.jp/ges/wp-content/uploads/2026/09/SANSAI_NewsLetter_No.39.pdf#page=4" target="_blank" rel="noopener">Sansai Newsletter No.39</a> に、インタビューを載せていただきました（聞き手：落合知帆先生）。土に興味を持ったきっかけ、タイやカメルーンでの調査、これからやりたいことを話しています。日本語は4ページから、英語は2ページからです。'},
  {date:"2026.09.10",category:"学会",slug:"jssspn-fukushima",title:'日本土壌肥料学会（福島）で2件の口頭発表・河上さんが若手口頭発表優秀賞',
   body:'9/8–10、福島。新潟・胎内川扇状地の水田のケイ酸について、2件の口頭発表をしました。僕は、ケイ酸資材の投入と玄米品質の関係を、カントリーエレベーターを活用して広域で評価した話。河上さんは、作土の可給態ケイ酸を、資材投入量と下層土のケイ酸供給力で説明できるか、という話で、若手口頭発表優秀賞を受賞しました。2学会連続の受賞、日頃の努力が実りましたね。おめでとう！',
   photos:["img/news/2026-09-10-jssspn-fukushima/01.jpg"],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-jssspn2026"}]},
  {date:"2026.09.08",category:"フィールド",slug:"tainai-paddy",title:"新潟・胎内の水田で稲刈り前の調査をしてきました！",
   body:'9/6–7、新潟県胎内市。カントリーエレベーターを活用した水田の肥沃度評価の調査地で、胎内川扇状地の水田を回り、生産者の方にもお話を伺いました。今年は稲刈り時期に雨が続いて収穫のタイミングに苦労されているそうです。',
   photos:["img/news/2026-09-08-tainai-paddy/01.jpg","img/news/2026-09-08-tainai-paddy/04.jpg","img/news/2026-09-08-tainai-paddy/02.jpg","img/news/2026-09-08-tainai-paddy/03.jpg"]},
  {date:"2026.09.07",category:"フィールド",slug:"osaki-kabukuri",title:"宮城・大崎で研究会と現地視察を行いました！",
   body:'9/4–5、宮城県大崎市。伊藤先生とディスカッションを行い、蕪栗沼（かぶくりぬま）のまわりの水田を見せていただきました。冬の田んぼに水を張る「ふゆみずたんぼ」に取り組まれている地域です。',
   thumbFrom:3, photos:["img/news/2026-09-07-osaki-kabukuri/01.jpg","img/news/2026-09-07-osaki-kabukuri/02.jpg","img/news/2026-09-07-osaki-kabukuri/03.jpg"]},
  {date:"2026.09.04",category:"お知らせ",slug:"iwate-sympo",title:"岩手大学のシンポジウムに参加",
   body:'9/2。青森のペドロジー学会のあと、岩手大学でシンポジウム「コメの未来を東北から考える〜私たちは日本のお米を食べ続けられるのか？」に参加しました。我々が当たり前におコメを食べられる日常は当たり前じゃないことに危機感を抱きました。そのまま新潟での調査・福島での土壌肥料学会へと続きました。',
   photos:["img/news/2026-09-04-iwate-sympo/01.jpg","img/news/2026-09-04-iwate-sympo/02.jpg"]},
  {date:"2026.09.02",category:"学会",slug:"pedology-aomori",title:'日本ペドロジー学会（青森）でポスター発表・河上さんと永田君がポスター賞',
   body:'9/1、青森。河上さんは、胎内川流域の水田土壌で、遊離鉄の活性度が層位によってどう違い、可給態ケイ酸にどう影響するのか。亀村君は、長期無施肥の茶園と施肥を続けてきた茶園の土壌断面の理化学性。永田君は、京都府立大での卒論の仕事で、蛇紋岩に関する研究を発表しました。このうち河上さんと永田君の発表がポスター賞を受賞！河上さんは、ギリギリまで粘って解析したデータで頑張って作ったポスターがちゃんと評価されて嬉しいです。永田君は、京大では新たなテーマに取り組みます。引き続き頑張っていきましょう！</p><p>賞をいただけるのは嬉しいことですが、時の運もあるし、それ自体は本質ではありません。亀村君の頑張りにも天晴れです。4月に修士で入ってきて、ゼロから始めたフィールドに月に数回は通いながら、サンプルを採るところから始めて、分析して、解析して、8月末には学会で発表できるところまでまとめたのは、本当にすごい。この調子で楽しくいきましょう！',
   photos:["img/news/2026-09-02-pedology-aomori/01.jpg"],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-pedology2026"}]},
  {date:"2026.09.01",category:"論文",slug:"wang-catena",title:"Wang et al. が CATENA に掲載",
   body:'温帯の酸性森林土壌での有機物の安定化に関する論文（Wang et al.）が <i>CATENA</i> に掲載されました。Wang君の粘り強い分析がようやく形になりました。長かったけれどいい論文になったと思います。</p><p>八ヶ岳、丹後、芦生、比叡山など、中部から西日本の森林14地点で表層（A層）と次表層（B層）の土を採り、有機物を「粒子状のまま残っているもの」「団粒の中に閉じ込められたもの」「鉱物に結びついたもの」に分けて、それぞれの量と分子組成を調べました。有機物を土にとどめるしくみは深さで違い、表層では粘土とシルトがつくる団粒が、次表層では活性なアルミニウムと鉄がつくる団粒が効いていました。団粒の中の有機物は、表層では植物のワックスに由来する成分が、次表層では微生物に由来する窒素を含む成分が多いほど増えていました。次表層では、有機物の約7割が鉱物に結びついた形で存在していました。',
   photos:["img/news/2026-09-01-wang-catena/01.jpg"],
   links:[{label:"論文を読む（CATENA 271, 110248）",url:"https://doi.org/10.1016/j.catena.2026.110248"}]},
  {date:"2026.08.28",category:"フィールド",slug:"bnf-ogura-3",title:"小倉の水田で3回目の測定をしました！",
   body:'8/27、宇治市小倉。窒素固定の測定、3回目。今日も5時半発。曇っていたおかげで楽でした。明日から青森！！'},
  {date:"2026.08.27",category:"フィールド",slug:"campus-sampling-2",title:"学内圃場で稲わら分解実験の2回目のサンプリングをしました！",
   body:'8/26、学内圃場。宮崎くんの研究の2回目のサンプリングです。稲わらの分解がどれぐらい進んでいるか、土のどこにくっついているか、分析結果が楽しみです！',
   photos:["img/news/2026-08-27-campus-sampling-2/01.jpg"]},
  {date:"2026.08.19",category:"フィールド",slug:"bnf-kameoka-3",title:"亀岡の水田で3回目の測定をしました！",
   body:'8/18、亀岡。タイから帰った翌日、そのまま田んぼへ。窒素固定の測定、3回目。',
   photos:["img/news/2026-08-19-bnf-kameoka-3/01.jpg","img/news/2026-08-19-bnf-kameoka-3/02.jpg"],
   captions:["","この日は小倉にも行きました"]},
  {date:"2026.08.18",category:"フィールド",slug:"thailand-2026",title:"北タイで土壌調査をしてきました！",
   body:'8/8–17、タイ。Epron先生との共同研究で、北タイのチェンマイ近郊で土地利用変化が土壌のメタン吸収能に及ぼす影響を評価しています。名古屋大の村瀬先生は微生物の解析を、山梨大の向井先生は樹木根からの滲出液を、僕と雄生君は土壌調査をそれぞれ協力しながら行いました。解析結果が今から楽しみです！',
   photos:["img/news/2026-08-18-thailand-2026/01.jpg","img/news/2026-08-18-thailand-2026/02.jpg","img/news/2026-08-18-thailand-2026/03.jpg","img/news/2026-08-18-thailand-2026/04.jpg","img/news/2026-08-18-thailand-2026/05.jpg"],
   captions:["北タイの落葉フタバガキ林で","落葉フタバガキ林の森林土壌","","宿舎で抽出実験","チェンマイ名物「カオソーイ」。スパイスを効かせたココナッツミルクベースのカレースープに中太の中華麺を合わせて食べる麺料理"]},
  {date:"2026.08.10",category:"フィールド",slug:"bnf-ogura-2",title:"小倉の水田で2回目の測定をしました！",
   body:'8/7、宇治市小倉。窒素固定の測定、2回目。5時半発です。イネも暑い中よく頑張って成長しています！！明日からタイ！！',
   photos:["img/news/2026-08-10-bnf-ogura-2/01.jpg"]},
  {date:"2026.08.07",category:"論文",slug:"shruthi-npj",title:"Shruthi et al. が npj Sustainable Agriculture に掲載",
   body:'海の光合成細菌を窒素肥料として使う研究の論文（Shruthi et al.）が <i>npj Sustainable Agriculture</i> に掲載されました。京都大学の工学研究科や附属農場のみなさんとの共同研究で、N<sub>2</sub>Oの測定をサポートしました。</p><p>海の紅色光合成細菌（<i>Rhodovulum sulfidophilum</i>）を壊して乾かしたもの（窒素11%）を窒素肥料に使い、ブロッコリーを2年間、畑で育てました。生育と収量は、市販の有機肥料や化学肥料と同等でした。窒素はゆっくり出てきて、約1か月で出た量は68〜72%でした（化学肥料は95〜99%）。同じ窒素量の化学肥料と比べると、N<sub>2</sub>Oの放出は培養の初期に最大で約7割少なくなりました。',
   photos:["img/news/2026-08-07-shruthi-npj/01.jpg"],
   links:[{label:"論文を読む（npj Sustainable Agriculture 4, 68）",url:"https://doi.org/10.1038/s44264-026-00174-5"}]},
  {date:"2026.08.03",category:"フィールド",slug:"tea-0730",title:"真夏の茶園で調査をしました！",
   body:'7/30–31、滋賀・奈良の茶園。ガスフラックスの測定。暑い！',
   photos:["img/news/2026-08-03-tea-0730/01.jpg"]},
  {date:"2026.07.29",category:"お知らせ",slug:"watanabe-defense",title:"渡邉伸一君の博士論文公聴会",
   body:'7/28、博士論文の公聴会が行われました。博士からテーマを変えて、マレーシアのパソ森林保護区でフィールドワークを始めました。なかなかトラブルも多く、海外で一人で試行錯誤しながら進めてとった大変貴重なデータの数々。本当に辛抱強くよく頑張ってまとめました。伸一君、お疲れ様！！',
   photos:["img/news/2026-07-29-watanabe-defense/01.jpg"]},
  {date:"2026.07.28",category:"フィールド",slug:"bnf-kameoka-2",title:"亀岡の水田で2回目の測定をしました！",
   body:'7/27、亀岡の窒素固定の測定、2回目。イネがどんどん成長していきます！！',
   photos:["img/news/2026-07-28-bnf-kameoka-2/01.jpg","img/news/2026-07-28-bnf-kameoka-2/02.jpg"],
   captions:["","この日は小倉にも行きました"]},
  {date:"2026.07.20",category:"フィールド",slug:"bnf-ogura-1",title:"小倉の水田で窒素固定の測定を始めました！",
   body:'7/17、宇治市小倉。亀岡に続いて、こちらも1回目の測定。暑くなる前の早朝に作業開始です。',
   photos:["img/news/2026-07-20-bnf-ogura-1/01.jpg"]},
  {date:"2026.07.17",category:"フィールド",slug:"tea-0715",title:"滋賀・奈良の茶園で調査をしました！",
   body:'7/15–16、いつものルーティン測定。いよいよ圃場も暑くなってきました！！',
   photos:["img/news/2026-07-17-tea-0715/01.jpg","img/news/2026-07-17-tea-0715/02.jpg"]},
  {date:"2026.07.09",category:"フィールド",slug:"bnf-kameoka-1",title:"亀岡の水田で窒素固定の測定を始めました！",
   body:'7/8、亀岡。6月に設置した機器で、1回目の窒素固定の測定。パイプ内の水を抜きつつ、試行錯誤しながらのサンプリングです！！',
   photos:["img/news/2026-07-09-bnf-kameoka-1/01.jpg","img/news/2026-07-09-bnf-kameoka-1/02.jpg","img/news/2026-07-09-bnf-kameoka-1/03.jpg","img/news/2026-07-09-bnf-kameoka-1/04.jpg"]},
  {date:"2026.07.07",category:"フィールド",slug:"tango-azumino",title:"丹後と安曇野で藤織りと天蚕の土地を訪ねてきました！",
   body:'7/4–6。金谷先生の科研（布工芸の継承）の分担研究で、京都・丹後の藤織りと、長野・安曇野の天蚕の現場を訪ねました。土そのものというより、その土地の環境と人の暮らしがどうつながってきたのかを考える調査です。',
   photos:["img/news/2026-07-07-tango-azumino/01.jpg","img/news/2026-07-07-tango-azumino/02.jpg","img/news/2026-07-07-tango-azumino/03.jpg","img/news/2026-07-07-tango-azumino/04.jpg","img/news/2026-07-07-tango-azumino/05.jpg","img/news/2026-07-07-tango-azumino/06.jpg","img/news/2026-07-07-tango-azumino/07.jpg"],
   captions:["京都・丹後の集落","美しい繭です。この繭から糸を引き出して糸にしたものが天蚕糸です。「繊維のダイヤモンド」や「繊維の女王」と呼ばれます。","猿・鳥よけのネットをかけたクヌギの樹","四回脱皮した五齢の幼虫。エメラルドグリーンで綺麗です","カエルもいました！","まさにいま繭を作っている最中",""]},
  {date:"2026.07.07",category:"論文",slug:"watanabe-sspn",title:"Watanabe et al. が SSPN に掲載",
   body:'マレーシアの熱帯林での硝酸・塩基の溶脱に関する論文（Watanabe et al.）が <i>Soil Science and Plant Nutrition</i> に掲載されました。長年のデータがようやくまとまりました。パソ森林保護区での地道な観測の積み重ねです。色んな思いが詰まった作品です。本当におめでとう！</p><p>マレーシア・パソ森林保護区の、斜面の上と下で隣り合う2地点で、雨、林内雨、落ち葉、土壌水、N<sub>2</sub>Oガスを1年間測り続けました。どちらの地点でも、堆積腐植層（O層）から流れ出る窒素の主役は硝酸で、1ヘクタールあたり年間15.5〜16.9 kgでした。O層から出てくる水のpHは季節によって3.9〜6.3と大きく揺れ、一緒に流れ出る塩基の5〜6割をカリウムが占めていました。カリウムが多いとpHを一定に保つ力が弱く、硝化が急に活発になるpH（5.5〜6.0）の前後を行き来するために、硝酸の流れ出る量が時期や場所で大きく変わっていた、と結論しました。流れ出た硝酸の行き先のひとつとして、湿った斜面下の地点でN<sub>2</sub>Oの放出が多かったことも示しました。',
   photos:["img/news/2026-07-07-watanabe-sspn/01.jpg"],
   links:[{label:"論文を読む（Soil Science and Plant Nutrition 72(4), 398–413）",url:"https://doi.org/10.1080/00380768.2026.2646880"}]},
  {date:"2026.07.06",category:"フィールド",slug:"tea-0702",title:"雨上がりの茶園で調査をしました！",
   body:'7/2–3、前日雨が降ったので土壌水の回収と、あわせてガスフラックスの測定も行いました。作業に慣れてきました。',
   photos:["img/news/2026-07-06-tea-0702/01.jpg","img/news/2026-07-06-tea-0702/02.jpg"]},
  {date:"2026.06.30",category:"フィールド",slug:"campus-sampling-1",title:"学内圃場で稲わら分解実験の初回サンプリングをしました！",
   body:'6/29、学内圃場。宮崎くんの研究の初回サンプリングです。',
   photos:["img/news/2026-06-30-campus-sampling-1/01.jpg","img/news/2026-06-30-campus-sampling-1/02.jpg"],
   captions:["初回サンプリングを終えたあとのパイプ群（7/3撮影）",""]},
  {date:"2026.06.22",category:"フィールド",slug:"tea-gasflux",title:"茶園で初めてガスフラックスを測定しました！",
   body:'6/19、二酸化炭素とメタンのフラックスを測定する方法を、Epron先生から現地で教えてもらいました。',
   photos:["img/news/2026-06-22-tea-gasflux/01.jpg","img/news/2026-06-22-tea-gasflux/02.jpg","img/news/2026-06-22-tea-gasflux/03.jpg","img/news/2026-06-22-tea-gasflux/04.jpg","img/news/2026-06-22-tea-gasflux/05.jpg"],
   captions:["Epron先生にガスフラックスの測定をレクチャーしてもらいました","","","",""]},
  {date:"2026.06.16",category:"フィールド",slug:"kameoka-ogura-leaching",title:"亀岡・小倉の水田で溶脱水のサンプリングをしました！",
   body:'6/15、小倉と亀岡の水田で溶脱水のサンプリングをしました。',
   photos:["img/news/2026-06-16-kameoka-ogura-leaching/01.jpg","img/news/2026-06-16-kameoka-ogura-leaching/02.jpg","img/news/2026-06-16-kameoka-ogura-leaching/03.jpg"],
   captions:["小倉の水田。足をとられないように、攪乱を最小限にするように、そうっと歩きます。","亀岡の水田",""]},
  {date:"2026.06.16",category:"学会",slug:"wcss-nanjing",title:"世界土壌会議（中国・南京）でポスター発表",
   body:'6/7–12、中国・南京。ベトナム中部高原の熱帯林で、強風化土壌の表層の硝化を何が決めているのかについて、ポスター発表を行いました。4年に一度の世界大会、懐かしい再会もあり、世界中の土壌研究者と話せる刺激の多い1週間でした。Wang君の地元・南京をたくさん案内してもらいました。ありがとう！',
   photos:["img/news/2026-06-16-wcss-nanjing/01.jpg","img/news/2026-06-16-wcss-nanjing/02.jpg","img/news/2026-06-16-wcss-nanjing/03.jpg","img/news/2026-06-16-wcss-nanjing/04.jpg"],
   captions:["","","南京名物、ザリガニ料理",""],
   links:[{label:"この大会での発表を見る",url:"publications.html#ev-wcss23"}]},
  {date:"2026.06.08",category:"フィールド",slug:"tea-0603",title:"滋賀・奈良の茶園にガス測定のパイプを埋設しました！",
   body:'6/3–5、3日間かけて。土と大気の間のガスのやりとりを測るためのパイプを計40本埋設しました！！無事に終わって一安心です。',
   photos:["img/news/2026-06-08-tea-0603/01.jpg","img/news/2026-06-08-tea-0603/02.jpg","img/news/2026-06-08-tea-0603/03.jpg"]},
  {date:"2026.06.03",category:"フィールド",slug:"kameoka-bnf-setup",title:"亀岡の無施肥水田に測定機器を設置しました",
   body:'6/2、京都府亀岡市。肥料を入れずに稲を育てている水田に、窒素固定を測るための機器を設置しました。作物学研究室の桂先生との共同研究「無投入水田における収量安定性の機構解明」の一環です。6/9には慣行区と宇治市小倉の水田にも設置。ここから秋まで通います。',
   photos:["img/news/2026-06-03-kameoka-bnf-setup/01.jpg"],
   captions:["小雨の中作業を行いました"]},
  {date:"2026.06.01",category:"お知らせ",slug:"promotion",title:"准教授に昇任しました",
   body:'大学院地球環境学堂／大学院農学研究科（両任）の准教授に昇任しました。引き続き、現場と実験室を行き来しながら土の研究を続けます！'},
  {date:"2026.06.01",category:"フィールド",slug:"campus-pipe",title:"学内圃場に稲わら分解実験のパイプを埋設しました！",
   body:'5/29、宮崎くんのテーマである「水田圃場で稲わら残渣が分解すると土壌有機物のどの画分に入っていくのか」を調べるためのパイプの埋設を、学内圃場で行いました。多くの学生に手伝ってもらって作業を行いました。素晴らしいチームワークで予定通り作業が終えられ、ほっとしました。',
   photos:["img/news/2026-06-01-campus-pipe/01.jpg","img/news/2026-06-01-campus-pipe/02.jpg","img/news/2026-06-01-campus-pipe/03.jpg","img/news/2026-06-01-campus-pipe/04.jpg","img/news/2026-06-01-campus-pipe/05.jpg"],
   captions:["","","埋設手順のレク中です","水田での作業の様子","パイプの埋設が終わった圃場"]},
  {date:"2026.06.01",category:"フィールド",slug:"kizu-taue",title:"木津農場で田植えをしました！",
   body:'5/30、毎年恒例、ゆりの木会での田植えと早苗饗BBQを楽しみました！！',
   photos:["img/news/2026-06-01-kizu-taue/01.jpg"]},
  {date:"2026.05.29",category:"お知らせ",slug:"wang-defense",title:"Wang君の博士論文公聴会",
   body:'5/28、博士論文の公聴会が行われました。質疑応答も含め、非常に素晴らしい発表でした。僕が助教で着任したタイミングで修士で入ってきたWang君の集大成の姿に胸が熱くなりました！！Wang君、お疲れ様！！'},
  {date:"2026.05.28",category:"フィールド",slug:"keihoku-practice",title:"京北で地球環境学舎の野外実習をしました！",
   body:'5/27、京北の森林と水田で土壌断面調査実習を行いました！！水田では、テトラベース試薬が見事に反応しました。一筆の圃場でもレキが出現する深さや還元の程度が異なることを実感しました！！',
   photos:["img/news/2026-05-28-keihoku-practice/01.jpg","img/news/2026-05-28-keihoku-practice/02.jpg"],
   captions:["森林の土壌断面。表層の有機物が溜まっている層（A層）に根が集中しているのが分かります。B層は褐色を呈しています。傾斜地なのですぐ岩盤が出てきて浅い断面です。","水田の土壌断面には、テトラベースが反応して紫色になり、マンガン斑があらわになっています。右横のピンク色はジピリジル反応で、還元状態の二価鉄の存在がわかります。"]},
  {date:"2026.05.22",category:"フィールド",slug:"tea-0521",title:"奈良・滋賀の茶園で土壌水を採取しました！",
   body:'5/21、雨が降ったので土壌水採取。茶園周辺は細い道路が多いですが、安全運転で！！'},
  {date:"2026.05.19",category:"お知らせ",slug:"softball-2026",title:"研究室対抗ソフトボールで初戦突破！！",
   body:'5/18、元農芸化学専攻の研究室によるソフトボール大会です。強豪ひしめくトーナメントで僕が学生の頃から一度も勝ったことがありませんでしたが、なんと、今年は強豪相手に初戦突破！！元気で運動好きな学生が集まり、大盛り上がりでした！！'},
  {date:"2026.05.15",category:"フィールド",slug:"tea-nara-0513",title:"滋賀の無施肥茶園と奈良の無施肥・慣行茶園で一番茶の収量調査をしました！",
   body:'5/13–14、再び収穫調査。奈良の茶園では、機械による茶摘みも手伝わせてもらいました！',
   photos:["img/news/2026-05-15-tea-nara-0513/01.jpg","img/news/2026-05-15-tea-nara-0513/02.jpg","img/news/2026-05-15-tea-nara-0513/03.jpg","img/news/2026-05-15-tea-nara-0513/04.jpg","img/news/2026-05-15-tea-nara-0513/05.jpg"],
   captions:["一部の茶樹は黒いネットで遮光されていました！テアニン含量を上げるためです。","","","傾斜がある所は手持ちのバリカンのような機械で作業を進めます。","平らなところは乗用の茶摘み機で作業を進めます。"]},
  {date:"2026.05.11",category:"フィールド",slug:"tea-0508",title:"滋賀の有機茶園で一番茶の収量調査をしました！",
   body:'5/8、茶の新芽の品質と収量を調査しました！柔らかく、上品な緑色をした、とても美味しそうな茶葉です！！',
   photos:["img/news/2026-05-11-tea-0508/01.jpg","img/news/2026-05-11-tea-0508/02.jpg","img/news/2026-05-11-tea-0508/03.jpg","img/news/2026-05-11-tea-0508/04.jpg","img/news/2026-05-11-tea-0508/05.jpg"]},
  {date:"2026.04.30",category:"フィールド",slug:"kameoka-ogura-sampling",title:"亀岡・小倉の水田で土壌サンプリングをしました！",
   body:'4/28、長い間無施肥無農薬で管理されている水田圃場の視察と土壌サンプリングを行いました！隣接する慣行栽培の水田土壌と物質収支の比較を行っていきます。作物研の桂先生、水環境工学の濱先生、微生物生態学者の東樹先生との共同研究です。',
   thumbFrom:2, photos:["img/news/2026-04-30-kameoka-ogura-sampling/01.jpg","img/news/2026-04-30-kameoka-ogura-sampling/02.jpg"],
   captions:["","灌漑水の流量を測定するための三角堰の設置"]},
  {date:"2026.04.27",category:"フィールド",slug:"tea-0423",title:"茶園で2回目の調査をしました！",
   body:'4/23–24、滋賀・奈良の茶園。雨が降ったので土壌水のサンプリングと、初回に設置した機器の確認、やり残した設置の続きをしました。走りながら調査の仕方を覚えていきます！'},
  {date:"2026.04.23",category:"お知らせ",slug:"sansai-konwakai",title:"三才学林懇話会でモデレーターを務めました",
   body:'4/22、地球環境学堂の第129回三才学林懇話会「若手研究者は地球環境学をどのように描くか？」で、野村先生と一緒にモデレーターを務めました。教員・URA・事務職員あわせて26名が参加しました。地球環境を描いた一枚の絵の上に、それぞれの調査地とキーワードを書き込むと、研究者どうしのつながりが自動で見えてくるしくみを使って、分野や国をこえた研究の連携をどうつくっていくかを話し合いました。様々な分野の教員がいる組織に属している利点を活かして、楽しく面白い研究に繋げていきたいなと思います！当日の様子は、下のリンクの開催報告をどうぞ。',
   photos:["img/news/2026-04-23-sansai-konwakai/01.jpg","img/news/2026-04-23-sansai-konwakai/02.jpg","img/news/2026-04-23-sansai-konwakai/03.jpg"],
   captions:["","会場の様子","地球環境を描いた絵に、それぞれの調査地を落としたもの"],
   links:[{label:"地球環境学堂の開催報告",url:"https://www.ges.kyoto-u.ac.jp/news/events/20260501_26977"}]},
  {date:"2026.04.17",category:"お知らせ",slug:"tuat-meeting",title:"東京農工大で打合せ",
   body:'4/16、農工大の杉原先生との共同研究です。安定同位体で標識されたイネのサンプルを受け取り、圃場に埋設するパイプの設計に関する意見交換を行いました。4回生の宮崎くんのテーマです！',
   thumbFrom:3, photos:["img/news/2026-04-17-tuat-meeting/01.jpg","img/news/2026-04-17-tuat-meeting/02.jpg","img/news/2026-04-17-tuat-meeting/03.jpg"],
   captions:["埋設実験用のパイプ","粉砕された残渣","同位体で標識された稲わら残渣"]},
  {date:"2026.04.14",category:"フィールド",slug:"tea-garden-start",title:"滋賀・京都・奈良の茶園で土壌調査を始めました",
   body:'4/9–13、肥料に頼らない茶園づくりを土の側から調べる調査が始まりました。亀村君のテーマで、無施肥無農薬栽培調査研究会の多田氏との共同研究です。滋賀・奈良・京都の茶園を回り、宿泊は間の三重という、4府県にまたがる調査です。初回は5日間かけて土壌断面調査と調査機器の設置。茶園での研究は初めてなので、今からどんな結果が出るかワクワクします！',
   photos:["img/news/2026-04-14-tea-garden-start/18.jpg","img/news/2026-04-14-tea-garden-start/19.jpg","img/news/2026-04-14-tea-garden-start/20.jpg","img/news/2026-04-14-tea-garden-start/01.jpg","img/news/2026-04-14-tea-garden-start/02.jpg","img/news/2026-04-14-tea-garden-start/03.jpg","img/news/2026-04-14-tea-garden-start/04.jpg","img/news/2026-04-14-tea-garden-start/05.jpg","img/news/2026-04-14-tea-garden-start/06.jpg","img/news/2026-04-14-tea-garden-start/07.jpg","img/news/2026-04-14-tea-garden-start/08.jpg","img/news/2026-04-14-tea-garden-start/09.jpg","img/news/2026-04-14-tea-garden-start/10.jpg","img/news/2026-04-14-tea-garden-start/11.jpg","img/news/2026-04-14-tea-garden-start/12.jpg","img/news/2026-04-14-tea-garden-start/13.jpg","img/news/2026-04-14-tea-garden-start/14.jpg","img/news/2026-04-14-tea-garden-start/15.jpg","img/news/2026-04-14-tea-garden-start/16.jpg","img/news/2026-04-14-tea-garden-start/17.jpg"],
   captions:["土壌断面の写真をとる体勢（正常です）","","断面の成形中","滋賀県無施肥茶園","","とあるお店のご主人直筆のおことば","信楽駅前のたぬき","","滋賀県有機茶園","","","奈良県無施肥茶園","","奈良県慣行茶園","京都府無施肥茶園","","京都府有機茶園","","",""]},
  {date:"2026.04.01",category:"研究費",slug:"kakenhi-ce",title:"科研費 基盤研究(B) が採択（代表）",
   body:'「カントリーエレベーターを活用した地域分散型水田肥沃度評価システムの開発」が始まりました。生産者の圃場でコメの品質を向上させる肥培管理について調べていきます。'},
  {date:"2026.04.01",category:"研究費",slug:"jistec-india",title:"国際科学技術財団 平成記念研究助成に採択",
   body:'インド農村部で、土と暮らしが代々どう続いてきたのかを、社会構造とあわせて調べます。新しいフィールドに出るのが楽しみです。どんな土に出会えるか、わくわくしています。',
   photos:["img/news/2026-04-01-jistec-india/01.jpg"],
   captions:["4/14は2026年Japan Prize授賞式に招待されました。"]},
  {date:"2026.04.01",category:"論文",slug:"wang-fe",title:"Wang et al. が Forest Ecosystems に掲載",
   body:'酸性針葉樹林で地形と細根が土壌窒素の変化に与える影響を調べた論文が掲載されました。斜面ごとの違いがきれいに出ました。森の中の小さな地形が、土の中の窒素をこんなにも左右するのかと改めて驚きます。</p><p>滋賀県・比叡山のヒノキ林の急な斜面で、上部と下部の表層土壌（0〜2.5 cm）に<sup>15</sup>Nで印をつけた窒素を注入し、24時間のうちに、樹木の細根がどれだけ吸い、微生物がどれだけ取り込み、どれだけ硝化されたのかを現場で測りました。根を切らずに残す方法と、根を切ってしまう従来の方法も比べました。斜面の上部では、アンモニウムのほぼすべてを微生物が取り込み、細根の吸収と硝化は合わせても約0.1%でした。一方、下部では細根の吸収が4〜6%、硝化が26%を占めていました。また、上部では根を切ると硝化の速度が高く出たことから、根を切る方法では硝化を過大に見積もるおそれがあることも示しました。',
   photos:["img/news/2026-04-01-wang-fe/01.jpg"],
   links:[{label:"論文を読む（Forest Ecosystems 15, 100420）",url:"https://doi.org/10.1016/j.fecs.2025.100420"}]},
];

// ── ID生成 ──
// slug があれば "n" + 日付8桁 + "-" + slug、なければ日付+連番
(function() {
  var dateCnt = {};
  window.NEWS.forEach(function(n) {
    var d8 = n.date.replace(/\./g,"");
    if (n.slug) {
      n._id = "n" + d8 + "-" + n.slug;
    } else {
      dateCnt[d8] = (dateCnt[d8] || 0) + 1;
      n._id = "n" + d8 + "-" + dateCnt[d8];
    }
  });
})();
function newsId(n) { return n._id; }

// ── ユーティリティ ──
function photosHtml(n) {
  if (!n.photos || !n.photos.length) return "";
  // 論文の記事の写真は論文1ページ目の上部（誌名〜著者）。文字が読めるように幅を広くとる（class="paper"）
  var cls = n.photos.length >= 2 ? ' class="news-photos grid2"' : (n.category === "論文" ? ' class="news-photos paper"' : ' class="news-photos"');
  var h = "<div" + cls + ">";
  // 2枚ずつ1段に並べる。縦長と横長が混ざっていても、段の中で高さが揃うように
  // 写真の縦横比に応じて幅を配分する（setupImgFallback 内の fitRow）。写真は切らない。
  var multi = n.photos.length >= 2;
  n.photos.forEach(function(src, i) {
    if (multi && i % 2 === 0) h += '<div class="photo-row' + (i === n.photos.length - 1 ? ' solo' : '') + '">';
    h += '<figure><img src="' + src + '" alt="" loading="lazy">';
    if (n.captions && n.captions[i]) h += '<figcaption>' + n.captions[i] + '</figcaption>';
    h += '</figure>';
    if (multi && (i % 2 === 1 || i === n.photos.length - 1)) h += '</div>';
  });
  return h + "</div>";
}

function linksHtml(n) {
  if (!n.links || !n.links.length) return "";
  var h = '<p class="news-links">';
  n.links.forEach(function(l) {
    // サイト内へのリンク（http で始まらない）は同じタブで開き、矢印は →
    if (/^https?:/.test(l.url)) h += '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + ' ↗</a> ';
    else h += '<a href="' + l.url + '">' + l.label + ' →</a> ';
  });
  return h + "</p>";
}

// 一覧の行の右端に出す小さな写真。tools/make_news_thumbs.py が記事フォルダに作る thumb.jpg を使う。
// thumb.jpg がまだ無いとき（スクリプトを回し忘れたとき）は元の写真で代用し、それも無ければ何も出さない。
function thumbHtml(n) {
  if (!n.photos || !n.photos.length || n.thumbFrom === 0) return "";
  var full = n.photos[Math.min(n.thumbFrom || 1, n.photos.length) - 1];
  var src = n.photos[0].replace(/[^\/]+$/, "thumb.jpg");
  return '<img class="news-thumb' + (n.category === "論文" ? ' paper' : '') + '" src="' + src + '" data-full="' + full + '" alt="" width="96" height="72" loading="lazy"' +
         ' onerror="var f=this.dataset.full;if(f){this.dataset.full=\'\';this.src=f}else{this.remove()}">';
}

var KIND_MAP={"学会":"","受賞":"kind-award","論文":"kind-paper","フィールド":"kind-field","現場":"kind-field","調査":"kind-field","研究費":"kind-grant","お知らせ":"kind-info"};
function kindCls(cat) { return KIND_MAP[cat] || ""; }

// 画像が読み込めない場合にプレースホルダーを表示
function setupImgFallback() {
  document.querySelectorAll(".news-photos img").forEach(function(img) {
    // 段の中で高さを揃える：幅を縦横比に比例させる
    var fitRow = function() {
      var fig = img.parentNode;
      if (img.naturalWidth && fig && fig.parentNode && fig.parentNode.classList.contains("photo-row") && !fig.parentNode.classList.contains("solo")) {
        fig.style.flexGrow = (img.naturalWidth / img.naturalHeight).toFixed(4);
      }
    };
    if (img.complete) fitRow();
    img.addEventListener("load", fitRow);
    img.addEventListener("error", function() {
      // 通信の瞬断や公開直後の反映待ちで失敗することがあるので、1回だけ読み直す
      if (!img.dataset.retried) {
        img.dataset.retried = "1";
        var src = img.getAttribute("src").split("?")[0];
        setTimeout(function() { img.src = src + "?r=" + Date.now(); }, 1500);
        return;
      }
      var ph = document.createElement("div");
      ph.className = "news-img-placeholder";
      ph.textContent = "写真準備中";
      img.parentNode.replaceChild(ph, img);
    });
  });
}

// ── ハッシュで該当記事を開く・スクロール・ハイライト ──
function openHash() {
  var hash = location.hash;
  if (!hash) return;
  var id;
  try { id = decodeURIComponent(hash.slice(1)); } catch(e) { id = hash.slice(1); }
  var el = document.getElementById(id);
  if (!el) return;
  if (el.tagName === "DETAILS") el.open = true;
  setTimeout(function() {
    el.scrollIntoView({behavior:"smooth",block:"start"});
    el.classList.add("news-highlight");
    setTimeout(function(){ el.classList.remove("news-highlight"); }, 2000);
  }, 100);
}

// ── 月グループ化ヘルパー ──
function groupByMonth(items) {
  var months = [], mmap = {};
  items.forEach(function(n) {
    var m = n.date.slice(0,7);
    if (!mmap[m]) { mmap[m] = []; months.push(m); }
    mmap[m].push(n);
  });
  return {months: months, map: mmap};
}

// ── 「フィールド」とそれ以外を分ける ──
// Home は2列（左：学会・論文・お知らせなど／右：フィールド）、News ページはタブで切り替える
function isField(n) { return n.category === "フィールド" || n.category === "現場" || n.category === "調査"; }
function filterNews(items, which) {
  if (which === "field") return items.filter(isField);
  if (which === "other") return items.filter(function(n){ return !isField(n); });
  return items;
}

// ── Top用: 最新N件を月グループ化して表示 ──
// which: "field"（フィールドだけ）/ "other"（フィールド以外）/ 省略（全部）
window.renderNewsTop = function(containerId, limit, which) {
  var g = groupByMonth(filterNews(window.NEWS || [], which).slice(0, limit || 6));
  var html = "";
  g.months.forEach(function(m) {
    html += '<h3 class="news-month">' + m + '</h3>';
    g.map[m].forEach(function(n) {
      var id = newsId(n);
      html += '<a class="news-row" href="news.html#' + id + '">';
      html += '<span class="kind ' + kindCls(n.category) + '">' + n.category + '</span>';
      html += '<span class="news-row-title">' + n.title + '</span>';
      html += thumbHtml(n);
      html += '</a>';
    });
  });
  document.getElementById(containerId).innerHTML = html;
};

// ── Home用: 2列（左＝できごと／右＝フィールド）を描き、2列で並ぶ幅では下端をそろえる ──
// base: 基本の件数。高いほうの列はこの件数のまま、低いほうの列に1件ずつ足して、高さがいちばん近くなる件数にする。
//       それでも残る差（1行の半分以下）は、低いほうの列の行の上下の余白に均等に割り振ってぴったりそろえる。
// narrow: 列を縦に積む幅（760px 以下）での件数。この幅ではそろえない。
window.renderNewsHome = function(otherId, fieldId, base, narrow) {
  var A = { el: document.getElementById(otherId), which: "other" };
  var B = { el: document.getElementById(fieldId), which: "field" };
  if (!A.el || !B.el) return;
  [A, B].forEach(function(c) { c.max = filterNews(window.NEWS || [], c.which).length; });
  function draw(c, n) { c.n = n; window.renderNewsTop(c.el.id, n, c.which); }
  function h(c) { return c.el.getBoundingClientRect().height; }
  function layout() {
    A.el.style.removeProperty("--row-extra");
    B.el.style.removeProperty("--row-extra");
    if (window.matchMedia("(max-width:760px)").matches) { draw(A, narrow); draw(B, narrow); return; }
    draw(A, Math.min(base, A.max));
    draw(B, Math.min(base, B.max));
    var lo = h(A) < h(B) ? A : B, hi = lo === A ? B : A, target = h(hi), prev = h(lo);
    while (lo.n < lo.max && prev < target) {
      draw(lo, lo.n + 1);
      var cur = h(lo);
      if (cur >= target) { if (cur - target > target - prev) draw(lo, lo.n - 1); break; }
      prev = cur;
    }
    var hA = h(A), hB = h(B), low = hA < hB ? A : B, diff = Math.abs(hA - hB);
    var rows = low.el.querySelectorAll(".news-row").length;
    if (diff > 0.5 && rows && diff / rows <= 6) low.el.style.setProperty("--row-extra", (diff / rows / 2) + "px");
  }
  layout();
  // 書体が読み込まれると題の折り返しが変わるので、そのあとでもう一度そろえる。幅が変わったときも
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener("load", layout);
  var w = window.innerWidth, timer;
  window.addEventListener("resize", function() {
    if (window.innerWidth === w) return;       // スマホのアドレスバーの出入り（高さだけの変化）では組み直さない
    w = window.innerWidth; clearTimeout(timer); timer = setTimeout(layout, 150);
  });
};

// ── news.html用: 全件を月グループ化し details/summary で開閉表示 ──
// which: "all" / "other" / "field"。tabsId を渡すとタブ（すべて／できごと／フィールド）を描く
window.renderNewsAll = function(containerId, which, tabsId) {
  which = which || "all";
  if (tabsId) renderNewsTabs(tabsId, containerId, which);
  var g = groupByMonth(filterNews(window.NEWS || [], which === "all" ? undefined : which));
  var html = "";
  g.months.forEach(function(m) {
    var anchor = m.replace(".","-");
    html += '<h3 class="news-month" id="' + anchor + '">' + m + '</h3>';
    g.map[m].forEach(function(n) {
      var id = newsId(n);
      var hasBody = n.body || (n.photos && n.photos.length);
      if (hasBody) {
        html += '<details class="news-item" id="' + id + '">';
        html += '<summary><span class="news-row-main"><span class="kind ' + kindCls(n.category) + '">' + n.category + '</span>' + n.title + '</span>' + thumbHtml(n) + '</summary>';
        html += '<div class="news-body">';
        html += '<p class="news-date mono">' + n.date + '</p>';
        if (n.body) html += '<p>' + n.body + '</p>';
        html += photosHtml(n);
        html += linksHtml(n);
        html += '</div></details>';
      } else {
        html += '<div class="news-item" id="' + id + '">';
        html += '<span class="kind ' + kindCls(n.category) + '">' + n.category + '</span>' + n.title;
        html += '</div>';
      }
    });
  });
  document.getElementById(containerId).innerHTML = html;

  // 描画完了後に画像フォールバック＋ハッシュ処理
  setupImgFallback();
  openHash();
  if (!window._newsHashBound) { window.addEventListener("hashchange", openHash); window._newsHashBound = true; }
};

function renderNewsTabs(tabsId, containerId, current) {
  var all = window.NEWS || [];
  var defs = [["all","すべて",all.length],["other","できごと",filterNews(all,"other").length],["field","フィールド",filterNews(all,"field").length]];
  var box = document.getElementById(tabsId);
  box.innerHTML = "";
  defs.forEach(function(d) {
    var b = document.createElement("button");
    b.className = "tab"; b.type = "button"; b.setAttribute("role","tab");
    b.setAttribute("aria-selected", d[0] === current ? "true" : "false");
    b.innerHTML = d[1] + '<span class="mono">' + d[2] + '</span>';
    b.addEventListener("click", function() {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      window.renderNewsAll(containerId, d[0], tabsId);
    });
    box.appendChild(b);
  });
}
