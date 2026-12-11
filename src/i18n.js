// Words for the four languages. Hindi, Bengali and Nepali need a native speaker's check before launch.

export const LANG_CODES = ['en', 'hi', 'bn', 'ne'];

// Header and hero.
export const PAGE = {
  en: {
    n1: 'How it works', n2: 'Kits', n3: 'Live tracking', n4: 'FAQ',
    cta: 'Book in 3 taps',
    pill: 'Sound, lights and artists in Siliguri',
    h1: 'Your event, perfectly tuned.',
    sub: 'Sound, lights and artists for birthdays, anniversaries, office events and weddings. Book once, and a Freqset technician has everything set up and tested 30 minutes before you start.',
    wa: 'WhatsApp us',
    b1: 'Confirmed within an hour', b2: 'Ready 30 minutes early', b3: 'Kits from {from}, price shown before you book',
    hello: 'Hi Freqset! I would like to plan an event.'
  },
  hi: {
    n1: 'कैसे काम करता है', n2: 'किट', n3: 'लाइव ट्रैकिंग', n4: 'सवाल-जवाब',
    cta: '3 टैप में बुक करें',
    pill: 'सिलीगुड़ी में साउंड, लाइट और कलाकार',
    h1: 'आपका इवेंट, एकदम सुर में।',
    sub: 'जन्मदिन, सालगिरह, ऑफ़िस इवेंट और शादी के लिए साउंड, लाइट और कलाकार। एक बार बुक करें, और Freqset का टेक्नीशियन शुरू होने से 30 मिनट पहले सब कुछ लगाकर जाँच लेता है।',
    wa: 'WhatsApp करें',
    b1: 'एक घंटे में पक्की बुकिंग', b2: '30 मिनट पहले तैयार', b3: 'किट {from} से शुरू, कीमत बुकिंग से पहले',
    hello: 'नमस्ते Freqset! मुझे एक इवेंट प्लान करना है।'
  },
  bn: {
    n1: 'কীভাবে কাজ করে', n2: 'কিট', n3: 'লাইভ ট্র্যাকিং', n4: 'প্রশ্নোত্তর',
    cta: '3 ট্যাপে বুক করুন',
    pill: 'শিলিগুড়িতে সাউন্ড, লাইট আর শিল্পী',
    h1: 'আপনার অনুষ্ঠান, নিখুঁত সুরে বাঁধা।',
    sub: 'জন্মদিন, বিবাহবার্ষিকী, অফিসের অনুষ্ঠান আর বিয়ের জন্য সাউন্ড, লাইট আর শিল্পী। একবার বুক করুন, অনুষ্ঠান শুরুর 30 মিনিট আগেই Freqset-এর টেকনিশিয়ান সব লাগিয়ে পরীক্ষা করে রাখবেন।',
    wa: 'WhatsApp করুন',
    b1: 'এক ঘণ্টার মধ্যে কনফার্ম', b2: '30 মিনিট আগেই তৈরি', b3: 'কিট {from} থেকে শুরু, দাম বুক করার আগেই',
    hello: 'নমস্কার Freqset! আমি একটা অনুষ্ঠানের পরিকল্পনা করতে চাই।'
  },
  ne: {
    n1: 'कसरी काम गर्छ', n2: 'किट', n3: 'लाइभ ट्र्याकिङ', n4: 'प्रश्नोत्तर',
    cta: '3 ट्यापमा बुक गर्नुहोस्',
    pill: 'सिलिगुडीमा साउन्ड, लाइट र कलाकार',
    h1: 'तपाईंको कार्यक्रम, एकदम सुरमा।',
    sub: 'जन्मदिन, विवाह वार्षिकोत्सव, अफिस कार्यक्रम र बिहेका लागि साउन्ड, लाइट र कलाकार। एक पटक बुक गर्नुहोस्, Freqset का टेक्निसियनले कार्यक्रम सुरु हुनुभन्दा 30 मिनेट अगावै सबै जडान गरेर जाँचिसक्नुहुन्छ।',
    wa: 'WhatsApp गर्नुहोस्',
    b1: 'एक घण्टाभित्र पक्का', b2: '30 मिनेट अगावै तयार', b3: 'किट {from} देखि सुरु, मूल्य बुक गर्नुअघि नै',
    hello: 'नमस्ते Freqset! मलाई एउटा कार्यक्रमको योजना गर्नु छ।'
  }
};

// The booking card.
export const BOOK = {
  en: {
    title: 'Book in 3 taps',
    steps: ['Occasion', 'Day', 'Guests'],
    q1: "What's the occasion?",
    q1s: 'Tap one and the dial turns to it.',
    occ: ['Get-together', 'Puja', 'Anniversary', 'Birthday', 'Office event', 'Wedding'],
    q2: 'Which day?',
    today: 'Today',
    other: 'Another date',
    pickDate: 'Choose a date',
    wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    mo: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    q3: 'How many guests?',
    guests: ['Under 40', '40 to 80', '80 to 200', '200 to 400'],
    gmsg: ['under 40 guests', '40 to 80 guests', '80 to 200 guests', '200 to 400 guests'],
    picked: ['Picked for under 40 guests', 'Picked for 40 to 80 guests', 'Picked for 80 to 200 guests', 'Picked for 200 to 400 guests'],
    kits: ['Speech kit', 'Basic PA', 'Party set (1 pair)', 'Big party set (2 pair)'],
    kdesc: ['A Bluetooth speaker and a wireless mic.', 'A small PA system with two mics.', 'Two bass and two top boxes, a mixer and mics.', 'Four bass and four top boxes, two amps and an operator.'],
    time: 'Time',
    start: 'Starts',
    hoursLbl: 'Hours',
    hrs: (n) => n + ' hours',
    where: 'Indoors or outdoors',
    indoors: 'Indoors', outdoors: 'Outdoors', indoorsW: 'indoors', outdoorsW: 'outdoors',
    lights: 'Lights', lightsW: 'lights',
    operator: 'Operator', operatorW: 'operator', opIncl: 'Operator included',
    artist: 'Artist',
    artists: ['None', 'DJ', 'Singer', 'Anchor', 'Photographer'],
    artistsW: ['', 'DJ', 'singer', 'anchor', 'photographer'],
    price: 'Your price',
    priceW: 'Price shown:',
    forHours: (n) => 'For ' + n + ' hours, everything included',
    incl: 'Delivery, setup, sound check and pickup are in the price.',
    send: 'Send on WhatsApp',
    note: 'No sign-up and no forms. We reply within an hour, 9 am to 9 pm.',
    late: 'Outdoor music has to stop by 10 pm under West Bengal rules. Start earlier, cut an hour, or choose indoors.',
    earlier: 'Start earlier', later: 'Start later', fewer: 'Fewer hours', more: 'More hours',
    sentTitle: 'Your message is ready',
    sentBody: 'WhatsApp opens with this already written. Press send, and we reply within an hour.',
    reopen: 'WhatsApp did not open? Tap here',
    back: 'Back to my booking',
    startOver: 'Start over',
    greet: 'Hi Freqset!'
  },
  hi: {
    title: '3 टैप में बुकिंग',
    steps: ['मौका', 'दिन', 'मेहमान'],
    q1: 'कौन-सा मौका है?',
    q1s: 'एक चुनिए, डायल उसी पर घूम जाएगा।',
    occ: ['गेट-टुगेदर', 'पूजा', 'सालगिरह', 'जन्मदिन', 'ऑफ़िस इवेंट', 'शादी'],
    q2: 'किस दिन?',
    today: 'आज',
    other: 'कोई और तारीख',
    pickDate: 'तारीख चुनें',
    wd: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    mo: ['जन', 'फ़र', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
    q3: 'कितने मेहमान?',
    guests: ['40 से कम', '40 से 80', '80 से 200', '200 से 400'],
    gmsg: ['40 से कम मेहमान', '40 से 80 मेहमान', '80 से 200 मेहमान', '200 से 400 मेहमान'],
    picked: ['40 से कम मेहमानों के लिए चुना गया', '40 से 80 मेहमानों के लिए चुना गया', '80 से 200 मेहमानों के लिए चुना गया', '200 से 400 मेहमानों के लिए चुना गया'],
    kits: ['स्पीच किट', 'बेसिक PA', 'पार्टी सेट (1 जोड़ी)', 'बड़ा पार्टी सेट (2 जोड़ी)'],
    kdesc: ['एक ब्लूटूथ स्पीकर और एक वायरलेस माइक।', 'दो माइक के साथ एक छोटा PA सिस्टम।', 'दो बेस और दो टॉप बॉक्स, मिक्सर और माइक।', 'चार बेस और चार टॉप बॉक्स, दो एम्प और एक ऑपरेटर।'],
    time: 'समय',
    start: 'शुरू',
    hoursLbl: 'घंटे',
    hrs: (n) => n + ' घंटे',
    where: 'अंदर या बाहर',
    indoors: 'अंदर', outdoors: 'बाहर', indoorsW: 'अंदर', outdoorsW: 'बाहर',
    lights: 'लाइट', lightsW: 'लाइट',
    operator: 'ऑपरेटर', operatorW: 'ऑपरेटर', opIncl: 'ऑपरेटर शामिल',
    artist: 'कलाकार',
    artists: ['नहीं चाहिए', 'DJ', 'गायक', 'एंकर', 'फ़ोटोग्राफ़र'],
    artistsW: ['', 'DJ', 'गायक', 'एंकर', 'फ़ोटोग्राफ़र'],
    price: 'आपकी कीमत',
    priceW: 'वेबसाइट पर दिखी कीमत:',
    forHours: (n) => n + ' घंटे के लिए, सब कुछ शामिल',
    incl: 'डिलीवरी, सेटअप, साउंड चेक और पिकअप कीमत में शामिल हैं।',
    send: 'WhatsApp पर भेजें',
    note: 'न साइन-अप, न फ़ॉर्म। हम एक घंटे में जवाब देते हैं, सुबह 9 से रात 9 बजे तक।',
    late: 'पश्चिम बंगाल के नियमों के अनुसार बाहर का संगीत रात 10 बजे तक बंद करना होता है। जल्दी शुरू करें, एक घंटा कम करें या अंदर चुनें।',
    earlier: 'पहले शुरू करें', later: 'बाद में शुरू करें', fewer: 'कम घंटे', more: 'ज़्यादा घंटे',
    sentTitle: 'आपका मैसेज तैयार है',
    sentBody: 'WhatsApp यह मैसेज लिखा हुआ खोलेगा। बस भेजें दबाइए, हम एक घंटे में जवाब देंगे।',
    reopen: 'WhatsApp नहीं खुला? यहाँ टैप करें',
    back: 'मेरी बुकिंग पर वापस',
    startOver: 'फिर से शुरू करें',
    greet: 'नमस्ते Freqset!'
  },
  bn: {
    title: '3 ট্যাপে বুকিং',
    steps: ['উপলক্ষ', 'দিন', 'অতিথি'],
    q1: 'কী উপলক্ষ?',
    q1s: 'একটা বাছুন, ডায়াল সেদিকে ঘুরে যাবে।',
    occ: ['গেট-টুগেদার', 'পুজো', 'বিবাহবার্ষিকী', 'জন্মদিন', 'অফিসের অনুষ্ঠান', 'বিয়ে'],
    q2: 'কোন দিন?',
    today: 'আজ',
    other: 'অন্য তারিখ',
    pickDate: 'তারিখ বাছুন',
    wd: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'],
    mo: ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'],
    q3: 'কতজন অতিথি?',
    guests: ['40-এর কম', '40 থেকে 80', '80 থেকে 200', '200 থেকে 400'],
    gmsg: ['40 জনের কম অতিথি', '40 থেকে 80 জন অতিথি', '80 থেকে 200 জন অতিথি', '200 থেকে 400 জন অতিথি'],
    picked: ['40 জনের কম অতিথির জন্য বাছা', '40 থেকে 80 জন অতিথির জন্য বাছা', '80 থেকে 200 জন অতিথির জন্য বাছা', '200 থেকে 400 জন অতিথির জন্য বাছা'],
    kits: ['স্পিচ কিট', 'বেসিক PA', 'পার্টি সেট (1 জোড়া)', 'বড় পার্টি সেট (2 জোড়া)'],
    kdesc: ['একটা ব্লুটুথ স্পিকার আর একটা ওয়্যারলেস মাইক।', 'দুটো মাইক সহ একটা ছোট PA সিস্টেম।', 'দুটো বেস আর দুটো টপ বক্স, মিক্সার আর মাইক।', 'চারটে বেস আর চারটে টপ বক্স, দুটো অ্যাম্প আর একজন অপারেটর।'],
    time: 'সময়',
    start: 'শুরু',
    hoursLbl: 'ঘণ্টা',
    hrs: (n) => n + ' ঘণ্টা',
    where: 'ভেতরে না বাইরে',
    indoors: 'ভেতরে', outdoors: 'বাইরে', indoorsW: 'ভেতরে', outdoorsW: 'বাইরে',
    lights: 'লাইট', lightsW: 'লাইট',
    operator: 'অপারেটর', operatorW: 'অপারেটর', opIncl: 'অপারেটর সহ',
    artist: 'শিল্পী',
    artists: ['লাগবে না', 'DJ', 'গায়ক', 'অ্যাঙ্কর', 'ফটোগ্রাফার'],
    artistsW: ['', 'DJ', 'গায়ক', 'অ্যাঙ্কর', 'ফটোগ্রাফার'],
    price: 'আপনার দাম',
    priceW: 'ওয়েবসাইটে দেখানো দাম:',
    forHours: (n) => n + ' ঘণ্টার জন্য, সব মিলিয়ে',
    incl: 'ডেলিভারি, সেটআপ, সাউন্ড চেক আর পিকআপ দামের মধ্যেই ধরা।',
    send: 'WhatsApp-এ পাঠান',
    note: 'সাইন-আপ বা ফর্ম লাগবে না। সকাল 9টা থেকে রাত 9টার মধ্যে এক ঘণ্টায় উত্তর দিই।',
    late: 'পশ্চিমবঙ্গের নিয়মে খোলা জায়গায় গান রাত 10টার মধ্যে থামাতে হয়। আগে শুরু করুন, এক ঘণ্টা কমান, বা ভেতরে বাছুন।',
    earlier: 'আগে শুরু', later: 'পরে শুরু', fewer: 'কম ঘণ্টা', more: 'বেশি ঘণ্টা',
    sentTitle: 'আপনার মেসেজ তৈরি',
    sentBody: 'WhatsApp এই মেসেজটা লেখা অবস্থায় খুলবে। শুধু সেন্ড টিপুন, এক ঘণ্টার মধ্যে উত্তর দেব।',
    reopen: 'WhatsApp খোলেনি? এখানে টিপুন',
    back: 'আমার বুকিংয়ে ফিরুন',
    startOver: 'আবার শুরু করুন',
    greet: 'নমস্কার Freqset!'
  },
  ne: {
    title: '3 ट्यापमा बुकिङ',
    steps: ['अवसर', 'दिन', 'पाहुना'],
    q1: 'के अवसर हो?',
    q1s: 'एउटा छान्नुहोस्, डायल त्यतै घुम्छ।',
    occ: ['भेटघाट', 'पूजा', 'विवाह वार्षिकोत्सव', 'जन्मदिन', 'अफिस कार्यक्रम', 'बिहे'],
    q2: 'कुन दिन?',
    today: 'आज',
    other: 'अर्को मिति',
    pickDate: 'मिति छान्नुहोस्',
    wd: ['आइत', 'सोम', 'मंगल', 'बुध', 'बिहि', 'शुक्र', 'शनि'],
    mo: ['जन', 'फेब', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अग', 'सेप', 'अक्टो', 'नोभे', 'डिसे'],
    q3: 'कति जना पाहुना?',
    guests: ['40 भन्दा कम', '40 देखि 80', '80 देखि 200', '200 देखि 400'],
    gmsg: ['40 भन्दा कम पाहुना', '40 देखि 80 जना पाहुना', '80 देखि 200 जना पाहुना', '200 देखि 400 जना पाहुना'],
    picked: ['40 भन्दा कम पाहुनाका लागि छानिएको', '40 देखि 80 पाहुनाका लागि छानिएको', '80 देखि 200 पाहुनाका लागि छानिएको', '200 देखि 400 पाहुनाका लागि छानिएको'],
    kits: ['स्पीच किट', 'बेसिक PA', 'पार्टी सेट (1 जोडी)', 'ठूलो पार्टी सेट (2 जोडी)'],
    kdesc: ['एउटा ब्लुटुथ स्पिकर र एउटा वायरलेस माइक।', 'दुईवटा माइकसहितको सानो PA सिस्टम।', 'दुईवटा बेस र दुईवटा टप बक्स, मिक्सर र माइक।', 'चारवटा बेस र चारवटा टप बक्स, दुईवटा एम्प र एक जना अपरेटर।'],
    time: 'समय',
    start: 'सुरु',
    hoursLbl: 'घण्टा',
    hrs: (n) => n + ' घण्टा',
    where: 'भित्र कि बाहिर',
    indoors: 'भित्र', outdoors: 'बाहिर', indoorsW: 'भित्र', outdoorsW: 'बाहिर',
    lights: 'लाइट', lightsW: 'लाइट',
    operator: 'अपरेटर', operatorW: 'अपरेटर', opIncl: 'अपरेटर समावेश',
    artist: 'कलाकार',
    artists: ['चाहिँदैन', 'DJ', 'गायक', 'एङ्कर', 'फोटोग्राफर'],
    artistsW: ['', 'DJ', 'गायक', 'एङ्कर', 'फोटोग्राफर'],
    price: 'तपाईंको मूल्य',
    priceW: 'वेबसाइटमा देखाइएको मूल्य:',
    forHours: (n) => n + ' घण्टाका लागि, सबै समावेश',
    incl: 'डेलिभरी, सेटअप, साउन्ड चेक र पिकअप मूल्यमै समावेश छन्।',
    send: 'WhatsApp मा पठाउनुहोस्',
    note: 'साइन-अप वा फारम चाहिँदैन। बिहान 9 देखि राति 9 बजेसम्म एक घण्टाभित्र जवाफ दिन्छौं।',
    late: 'पश्चिम बङ्गालको नियमअनुसार खुला ठाउँमा संगीत राति 10 बजेभित्र बन्द गर्नुपर्छ। चाँडो सुरु गर्नुहोस्, एक घण्टा घटाउनुहोस्, वा भित्र छान्नुहोस्।',
    earlier: 'चाँडो सुरु', later: 'ढिलो सुरु', fewer: 'कम घण्टा', more: 'बढी घण्टा',
    sentTitle: 'तपाईंको सन्देश तयार छ',
    sentBody: 'WhatsApp यो सन्देश लेखिएकै अवस्थामा खुल्छ। पठाउनुहोस् थिच्नुहोस्, हामी एक घण्टाभित्र जवाफ दिन्छौं।',
    reopen: 'WhatsApp खुलेन? यहाँ थिच्नुहोस्',
    back: 'मेरो बुकिङमा फर्कनुहोस्',
    startOver: 'फेरि सुरु गर्नुहोस्',
    greet: 'नमस्ते Freqset!'
  }
};

// The live tracker phone.
export const TRACK = {
  en: {
    names: ['Booking confirmed', 'Gear checked and loaded', 'On the way', 'Setting up', 'Ready and sound-checked', "Party's on", 'Packed and picked up'],
    details: ['Advance received. Your kit is reserved.', 'Every piece tested and photographed.', '', 'Speakers, mixer and lights going in.', 'Mics, speakers and the sound limiter tested, 30 minutes early.', 'Your technician is close by if you need anything.', 'Every piece counted. Thank you for booking with us.'],
    eta: (t) => 'Arriving about ' + t + '.',
    live: 'Live', done: 'Done',
    stepOf: (n) => 'Step ' + n + ' of 7',
    tech: 'Your technician', techName: 'Shared on the day',
    occ: 'Birthday', kit: 'Party set (1 pair)', withLights: 'and lights'
  },
  hi: {
    names: ['बुकिंग पक्की', 'सामान जाँचा और लोड हुआ', 'रास्ते में', 'सेटअप हो रहा है', 'तैयार, साउंड चेक हो गया', 'पार्टी शुरू', 'पैक करके ले गए'],
    details: ['एडवांस मिल गया। आपका किट रिज़र्व है।', 'हर चीज़ टेस्ट हुई और उसकी फ़ोटो ली गई।', '', 'स्पीकर, मिक्सर और लाइट लग रहे हैं।', 'माइक, स्पीकर और साउंड लिमिटर टेस्ट हो गए, 30 मिनट पहले।', 'कुछ भी चाहिए तो आपका टेक्नीशियन पास ही है।', 'हर चीज़ गिनी गई। हमारे साथ बुक करने के लिए धन्यवाद।'],
    eta: (t) => 'लगभग ' + t + ' तक पहुँचेंगे।',
    live: 'लाइव', done: 'पूरा',
    stepOf: (n) => 'चरण ' + n + ' / 7',
    tech: 'आपका टेक्नीशियन', techName: 'उसी दिन बताया जाएगा',
    occ: 'जन्मदिन', kit: 'पार्टी सेट (1 जोड़ी)', withLights: 'और लाइट'
  },
  bn: {
    names: ['বুকিং কনফার্ম', 'সব পরীক্ষা করে লোড হয়েছে', 'পথে আছে', 'সেটআপ চলছে', 'তৈরি, সাউন্ড চেক হয়ে গেছে', 'পার্টি শুরু', 'গুছিয়ে নিয়ে যাওয়া হয়েছে'],
    details: ['অ্যাডভান্স পেয়েছি। আপনার কিট রাখা আছে।', 'প্রতিটা জিনিস পরীক্ষা করে ছবি তোলা হয়েছে।', '', 'স্পিকার, মিক্সার আর লাইট বসানো হচ্ছে।', 'মাইক, স্পিকার আর সাউন্ড লিমিটার পরীক্ষা হয়ে গেছে, 30 মিনিট আগেই।', 'কিছু লাগলে আপনার টেকনিশিয়ান কাছেই আছেন।', 'প্রতিটা জিনিস গোনা হয়েছে। আমাদের সঙ্গে বুক করার জন্য ধন্যবাদ।'],
    eta: (t) => 'আনুমানিক ' + t + ' নাগাদ পৌঁছবে।',
    live: 'লাইভ', done: 'শেষ',
    stepOf: (n) => 'ধাপ ' + n + ' / 7',
    tech: 'আপনার টেকনিশিয়ান', techName: 'সেদিনই জানানো হবে',
    occ: 'জন্মদিন', kit: 'পার্টি সেট (1 জোড়া)', withLights: 'আর লাইট'
  },
  ne: {
    names: ['बुकिङ पक्का', 'सामान जाँचेर लोड गरियो', 'बाटोमा', 'सेटअप हुँदैछ', 'तयार, साउन्ड चेक भयो', 'पार्टी सुरु', 'प्याक गरेर लगियो'],
    details: ['अग्रिम रकम पाइयो। तपाईंको किट छुट्याइएको छ।', 'हरेक सामान जाँचेर फोटो खिचिएको छ।', '', 'स्पिकर, मिक्सर र लाइट जडान हुँदैछ।', 'माइक, स्पिकर र साउन्ड लिमिटर जाँचियो, 30 मिनेट अगावै।', 'केही चाहिएमा तपाईंको टेक्निसियन नजिकै हुनुहुन्छ।', 'हरेक सामान गनियो। हामीसँग बुक गर्नुभएकोमा धन्यवाद।'],
    eta: (t) => 'करिब ' + t + ' सम्म आइपुग्छ।',
    live: 'लाइभ', done: 'सम्पन्न',
    stepOf: (n) => 'चरण ' + n + ' / 7',
    tech: 'तपाईंको टेक्निसियन', techName: 'त्यही दिन जानकारी दिइन्छ',
    occ: 'जन्मदिन', kit: 'पार्टी सेट (1 जोडी)', withLights: 'र लाइट'
  }
};

export function fmtTime(min, L) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  const h12 = (h % 12) || 12;
  const mm = m ? ':' + String(m).padStart(2, '0') : '';
  if (L === 'en') return h12 + mm + (h < 12 ? ' am' : ' pm');
  let part;
  if (L === 'hi') part = h >= 4 && h < 12 ? 'सुबह' : h >= 12 && h < 16 ? 'दोपहर' : h >= 16 && h < 20 ? 'शाम' : 'रात';
  else if (L === 'bn') part = h >= 4 && h < 12 ? 'সকাল' : h >= 12 && h < 16 ? 'দুপুর' : h >= 16 && h < 18 ? 'বিকেল' : h >= 18 && h < 20 ? 'সন্ধ্যা' : 'রাত';
  else part = h >= 4 && h < 12 ? 'बिहान' : h >= 12 && h < 16 ? 'दिउँसो' : h >= 16 && h < 20 ? 'बेलुका' : 'राति';
  if (m) return part + ' ' + h12 + mm;
  if (L === 'bn') return part + ' ' + h12 + 'টা';
  return part + ' ' + h12 + ' बजे';
}

export function range(a, b, L) {
  if (L === 'hi') return a + ' से ' + b + ' तक';
  if (L === 'bn') return a + ' থেকে ' + b;
  if (L === 'ne') return a + ' देखि ' + b + ' सम्म';
  return a + ' to ' + b;
}

export function fmtDate(d, L) {
  const T = BOOK[L];
  const w = T.wd[d.getDay()];
  const mo = T.mo[d.getMonth()];
  return L === 'en' ? w + ' ' + d.getDate() + ' ' + mo : w + ', ' + d.getDate() + ' ' + mo;
}
