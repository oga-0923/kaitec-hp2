export const langs = [['ja','日本語'],['en','English'],['zh','简体中文'],['hi','हिन्दी'],['es','Español'],['ar','العربية'],['fr','Français'],['bn','বাংলা'],['pt','Português'],['ru','Русский'],['id','Bahasa Indonesia']];
export const TEL = '0532-46-8196';
// 写真（公式サイトのWix画像ID）
export const photo = {
  hero:'612ca1_4130b22d490b4780b7d86c81f748c034~mv2.jpg', site:'612ca1_364d49f6ac894a048c123d4f31a74d84~mv2.jpg',
  dem1:'612ca1_df91c100d09f4b968efbd0269e5112c0~mv2.jpg', dem2:'612ca1_14c489a672d6441885858b4a2996d477~mv2.jpg', safe:'612ca1_9fe97ad565da4ca5af4ac8274d3f0001~mv2.jpg',
  asb:'612ca1_8cf5798fd86a44d79726c845df7e6551~mv2.jpg',
  cew:'612ca1_ac3e3a20c90c449ab12f9cae26d65295~mv2.jpg', cew1:'612ca1_0b969d1061054279b8f0c5313b520fa9~mv2.jpg', cew2:'612ca1_63e3630086a74636bc3c0dd6961f9efb~mv2.jpg',
  rec:'612ca1_b67e69b775444839b407a8f11b6bd5fa~mv2.jpg', rec1:'612ca1_ca8392a20d7e4908909b85c409b010c8~mv2.jpg', rec2:'612ca1_59ed00b050484d07aa480864f9d599b0~mv2.jpg', sign:'612ca1_44f3ad8e64ae45208da2e1b64ea0d2d0~mv2.jpg',
  dump:'612ca1_7b02b1c854364fedb8da9141683f83b1~mv2.jpg', con:'612ca1_153d3f2da8e842da9e070b62adfb808d~mv2.jpg', con1:'612ca1_dfcfcf3dc4434033b32b0796ebaa80a9~mv2.jpg', truck:'612ca1_7c3f735e892c45e5a856afb3b1bff765~mv2.jpg',
  water:'612ca1_5a1aae2f50fb466389b589f97d9754d7~mv2.jpg', team:'612ca1_8d2cbf3a97ba4a8f967c2ff0a938da19~mv2.jpg', ceo:'612ca1_f27e234a4996413cba6b08e14261e3be~mv2.jpg',
  e1:'612ca1_54279479561b452fad5ace05311b6964~mv2.jpg', e2:'612ca1_f53ce86b5b3d4f559f6d1270532170d7~mv2.jpg', e3:'612ca1_f25c458a1cb4422d84c1fb741a94ac28~mv2.jpg',
};
export const logo = ['612ca1_c132e3f2f1c44dee8caac8cf2b90e9ac~mv2.gif','612ca1_d8f3e1118b0043a2bf710eb6403480f9~mv2.gif'];
export const biz = [['business-demolition','dem'],['business-asb','asb'],['business-cew','cew'],['business-recycling','rec'],['business-container','con']];
export const kinds = ['wood','house','apt','steel','rc','small','tree','asb','scrap','land'];
export const pick = [['wood','dem2'],['steel','dem1'],['rc','site'],['small','cew2'],['tree','cew'],['asb','asb'],['scrap','dump'],['land','cew1']];
export const areas = { toyohashi:['豊橋市','Toyohashi'], toyokawa:['豊川市','Toyokawa'], tahara:['田原市','Tahara'], gamagori:['蒲郡市','Gamagori'], kosai:['湖西市','Kosai'], hamamatsu:['浜松市','Hamamatsu'] };
export const tags = ['praise','repeat','ref','remote','fast','sorry'];
export const news = [['2025-03-10','nw1'],['2024-12-20','nw3'],['2024-10-17','nw2'],['2024-08-09','nw5'],['2024-07-11','nw4']];
export const offices = [
  ['of1','441-8113','愛知県豊橋市西幸町字東脇211-1','211-1 Higashiwaki, Nishimiyuki-cho, Toyohashi, Aichi','0532-46-8196','0532-47-3670'],
  ['of4','462-0847','愛知県名古屋市北区金城2-1-2','2-1-2 Kinjo, Kita-ku, Nagoya, Aichi','052-825-3444','052-825-3445'],
  ['of5','431-0201','静岡県浜松市中央区篠原町21629-1','21629-1 Shinohara-cho, Chuo-ku, Hamamatsu, Shizuoka','053-523-8662','053-523-8672'],
  ['of3','441-3112','愛知県豊橋市東細谷町一里山105-1','105-1 Ichiriyama, Higashihosoya-cho, Toyohashi, Aichi'],
  ['of2','440-0842','愛知県豊橋市岩屋町字岩屋下55-3','55-3 Iwayashita, Iwaya-cho, Toyohashi, Aichi'],
];
export const licences = [['lic1','第26336号'],['lic2','第26336号'],['lic3','第09620029798号'],['lic4','愛知県 第02300029798号 / 豊橋市 第09610029798号 / 静岡県 第02201029798号'],['lic5','愛知県 第02350029798号 / 静岡県 第02251029789号']];
export const history = [['1989.5','hs1'],['1995.2','hs2'],['2006.2','hs3'],['2015.6','hs4'],['2021.7','hs5'],['2022.7','hs6'],['2023.8','hs7']];
export const people = [['e1','木村 幹太','Kanta Kimura'],['e2','柳瀬 勇治','Yuji Yanase'],['e3','松野 博行','Hiroyuki Matsuno']];
export const container = { 2:33000, 4:66000, 8:132000, ship:18000 }; // 税別・円
// 旧URL → 新URL（同じ名前のページはそのまま引き継ぐので書かない）
export const moved = {
  '/message':'companyoverview#message','/corporatephilosophy':'companyoverview#philosophy','/office':'companyoverview#offices',
  '/取得認証認定':'certifications','/取得認証認定/sbt':'certifications#sbt','/取得認証認定/bcp':'certifications#bcp','/取得認証認定/greenでんき':'certifications#power',
  '/ｉｓｏ':'certifications#iso','/kenkokeiei2025':'certifications#health','/kenkoukikaku':'certifications#health','/sdgs':'certifications#sdgs','/複製-カイテックの取り組み-iso':'certifications#sdgs',
  '/recruit-entry':'kyujin#apply','/blog/categories/customers':'blog','/blog/categories/employee':'kyujin#people','/blog/categories/jimudayori':'blog#news',
};
