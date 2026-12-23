// All app content. Each week: English + Tamil, same meaning line by line.
// To add a week: copy the Week 1 object, change the text, drop the poster in posters/.
window.APP_DATA = {
  intro: [
    { icon: "🌅",
      en: { t: "Welcome", b: "52 weeks. One affirmation a week. A calmer, stronger mind." },
      ta: { t: "வரவேற்கிறோம்", b: "52 வாரங்கள். வாரத்திற்கு ஒரு உறுதிமொழி. அமைதியான, வலிமையான மனம்." } },
    { icon: "🌱",
      en: { t: "Your mind is a garden", b: "Your thoughts are seeds. What you repeat, grows." },
      ta: { t: "உங்கள் மனம் ஒரு தோட்டம்", b: "உங்கள் எண்ணங்கள் விதைகள். நீங்கள் மீண்டும் மீண்டும் நினைப்பதே வளர்கிறது." } },
    { icon: "📅",
      en: { t: "One week, one affirmation", b: "Stay with each affirmation for a full week. Don't rush ahead." },
      ta: { t: "ஒரு வாரம், ஒரு உறுதிமொழி", b: "ஒவ்வொரு உறுதிமொழியுடனும் ஒரு முழு வாரம் இருங்கள். அவசரப்பட்டு முன்னேறாதீர்கள்." } },
    { icon: "🪷",
      en: { t: "How to practice", b: "Pause · Breathe · Read Slowly · Believe" },
      ta: { t: "எப்படி பயிற்சி செய்வது", b: "நிறுத்துங்கள் · மூச்சை ஆழமாக இழுங்கள் · மெதுவாக வாசியுங்கள் · நம்புங்கள்" } },
    { icon: "✨", setup: true,
      en: { t: "Let's begin", b: "Choose your language and the day you start." },
      ta: { t: "தொடங்குவோம்", b: "உங்கள் மொழியையும் தொடங்கும் நாளையும் தேர்ந்தெடுங்கள்." } }
  ],

  howto: [
    { i: "🗣️", en: "Read it aloud, or whisper it.", ta: "சத்தமாக வாசியுங்கள், அல்லது மெல்லிய குரலில் சொல்லுங்கள்." },
    { i: "🌙", en: "Read it in the morning and at bedtime, when the mind is quiet.", ta: "மனம் அமைதியாக இருக்கும் காலையிலும் தூங்கும் முன்பும் வாசியுங்கள்." },
    { i: "💫", en: "Feel it as already true. Say \"I am\", not \"I wish\" or \"I hope\".", ta: "இது ஏற்கனவே உண்மை என்று உணருங்கள். \"நான் விரும்புகிறேன்\" அல்ல, \"நான் இருக்கிறேன்\" என்று சொல்லுங்கள்." },
    { i: "🌿", en: "Think of health, not illness; of wealth, not debt.", ta: "நோயைப் பற்றி அல்ல, ஆரோக்கியத்தைப் பற்றி; கடனைப் பற்றி அல்ல, செல்வத்தைப் பற்றி நினையுங்கள்." },
    { i: "🖼️", en: "Keep the poster where you will see it every day.", ta: "தினமும் பார்க்கும் இடத்தில் போஸ்டரை வையுங்கள்." },
    { i: "🩺", en: "This practice supports you; it is not medical treatment. Keep seeing your doctor.", ta: "இந்தப் பயிற்சி உங்களுக்கு துணை மட்டுமே; இது மருத்துவ சிகிச்சை அல்ல. உங்கள் மருத்துவரைத் தொடர்ந்து சந்தியுங்கள்." }
  ],

  steps: [
    { i: "⏸️", en: "Pause", ta: "நிறுத்துங்கள்", den: "Stop what you are doing. Sit comfortably.", dta: "செய்வதை நிறுத்துங்கள். வசதியாக அமருங்கள்." },
    { i: "🌬️", en: "Breathe", ta: "மூச்சை ஆழமாக இழுங்கள்", den: "Follow the circle: breathe in as it grows, out as it shrinks.", dta: "வட்டத்தைப் பின்தொடருங்கள்: பெரிதாகும்போது மூச்சை இழுங்கள், சிறிதாகும்போது விடுங்கள்." },
    { i: "📖", en: "Read Slowly", ta: "மெதுவாக வாசியுங்கள்", den: "One line at a time. Think about what it means.", dta: "ஒரு நேரத்தில் ஒரு வரி. அதன் பொருளைச் சிந்தியுங்கள்." },
    { i: "✅", en: "Believe", ta: "நம்புங்கள்", den: "Rest in the feeling that it is already done.", dta: "இது ஏற்கனவே நிறைவேறிவிட்டது என்ற உணர்வில் ஓய்வெடுங்கள்." }
  ],

  // All 52 week titles, for search and the week grid. [English, Tamil, search keywords (EN + TA)]
  topics: [
    ["Cleanse Your Mind","உங்கள் மனதை சுத்தப்படுத்துங்கள்","peace calm love joy clean mind stress அமைதி மனம் அன்பு மகிழ்ச்சி"],
    ["Affirm the Power of Your Subconscious Mind","உங்கள் ஆழ்மனதின் சக்தியை உறுதிப்படுத்துங்கள்","subconscious power belief ஆழ்மனம் சக்தி நம்பிக்கை"],
    ["Assign Your Conscious Mind the Role of Gatekeeper","உங்கள் விழிப்பு மனதை வாயில் காவலராக்குங்கள்","thoughts control negative self-esteem எண்ணம் கட்டுப்பாடு எதிர்மறை"],
    ["Embrace and Embody Truth","உண்மையைத் தழுவி வாழுங்கள்","truth wisdom god உண்மை ஞானம் கடவுள்"],
    ["Identify Your Life's Purpose","உங்கள் வாழ்க்கையின் நோக்கத்தைக் கண்டறியுங்கள்","purpose job career work நோக்கம் வேலை தொழில்"],
    ["Receive the Perfect Plan","சரியான திட்டத்தைப் பெறுங்கள்","plan desire goal திட்டம் ஆசை இலக்கு"],
    ["Live a Harmonious Life","இணக்கமான வாழ்க்கை வாழுங்கள்","harmony health order இணக்கம் ஆரோக்கியம் ஒழுங்கு"],
    ["Sleep in Peace and Wake in Joy","அமைதியாக உறங்கி மகிழ்ச்சியுடன் விழித்தெழுங்கள்","sleep insomnia night rest relax தூக்கம் உறக்கம் இரவு ஓய்வு"],
    ["Make Happiness a Habit","மகிழ்ச்சியை பழக்கமாக்குங்கள்","happy happiness habit morning மகிழ்ச்சி பழக்கம் காலை"],
    ["Claim a Better Future","சிறந்த எதிர்காலத்தை உரிமையாக்குங்கள்","future hope new day எதிர்காலம் நம்பிக்கை புதிய"],
    ["Cure Yourself","உங்களை நீங்களே குணப்படுத்துங்கள்","health healing illness body ஆரோக்கியம் குணம் நோய் உடல்"],
    ["Heal Others Remotely","தொலைவில் உள்ளவர்களுக்கு குணமளியுங்கள்","heal others prayer family குணம் பிரார்த்தனை குடும்பம்"],
    ["Attract Money","பணத்தை ஈர்த்திடுங்கள்","money wealth rich prosperity பணம் செல்வம் செழிப்பு"],
    ["Secure a Constant Supply of Money","நிலையான பண வரவை உறுதிசெய்யுங்கள்","money wealth income பணம் செல்வம் வருமானம்"],
    ["Prosper in All of Your Interests","உங்கள் எல்லா முயற்சிகளிலும் செழித்திடுங்கள்","prosper sales business money செழிப்பு விற்பனை பணம்"],
    ["Make Wise Financial and Investment Decisions","ஞானமான நிதி மற்றும் முதலீட்டு முடிவுகளை எடுங்கள்","investment stocks finance money முதலீடு நிதி பணம்"],
    ["Recover from a Financial Setback","நிதி இழப்பிலிருந்து மீண்டு வாருங்கள்","loss debt money setback இழப்பு கடன் பணம்"],
    ["Find Your Ideal Home or Apartment","உங்களுக்கு ஏற்ற வீட்டைக் கண்டடையுங்கள்","home house rent apartment வீடு வாடகை"],
    ["Sell Your Home or Other Property","உங்கள் வீடு அல்லது சொத்தை விற்பனை செய்யுங்கள்","sell house property land விற்பனை வீடு சொத்து நிலம்"],
    ["Solve a Problem","ஒரு பிரச்சினையைத் தீர்த்திடுங்கள்","problem solution answer பிரச்சினை தீர்வு பதில்"],
    ["Find Lost or Misplaced Items","தொலைந்த பொருட்களைக் கண்டுபிடியுங்கள்","lost find missing தொலைந்த கண்டுபிடி"],
    ["Make an Important or Difficult Decision","முக்கியமான அல்லது கடினமான முடிவை எடுங்கள்","decision choice intuition முடிவு தேர்வு உள்ளுணர்வு"],
    ["Love Unconditionally","நிபந்தனையின்றி அன்பு செலுத்துங்கள்","love giving அன்பு கொடை"],
    ["Forgive Others","பிறரை மன்னியுங்கள்","forgive hurt anger மன்னிப்பு காயம் கோபம்"],
    ["Wish Others Well","பிறர் நலம் வாழ்த்துங்கள்","goodwill blessing others நல்வாழ்த்து ஆசீர்வாதம்"],
    ["Attract Your Soulmate","உங்கள் வாழ்க்கைத் துணையை ஈர்த்திடுங்கள்","soulmate marriage love partner துணை திருமணம் காதல்"],
    ["Support Your Spouse Spiritually","உங்கள் வாழ்க்கைத் துணைக்கு ஆன்மீக ஆதரவளியுங்கள்","spouse husband wife support கணவன் மனைவி ஆதரவு"],
    ["Maintain a Strong Marriage","வலுவான திருமண வாழ்க்கையைப் பேணுங்கள்","marriage family home திருமணம் குடும்பம்"],
    ["Let Go of a Troublesome Relationship","தொல்லை தரும் உறவை விட்டுவிடுங்கள்","relationship let go breakup உறவு விடுதல் பிரிவு"],
    ["Gain Closure","மன நிறைவான முடிவைப் பெறுங்கள்","closure difficult situation peace முடிவு கடினம் அமைதி"],
    ["Improve Your Memory","உங்கள் நினைவாற்றலை மேம்படுத்துங்கள்","memory forget study நினைவு மறதி படிப்பு"],
    ["Break a Bad Habit","தீய பழக்கத்தை விட்டொழியுங்கள்","habit addiction smoking drinking பழக்கம் போதை புகை"],
    ["Overcome a Bad Temper","கோபத்தை வெல்லுங்கள்","anger temper கோபம் எரிச்சல்"],
    ["Overcome Envy","பொறாமையை வெல்லுங்கள்","envy jealousy பொறாமை"],
    ["Overcome Procrastination","தள்ளிப்போடுதலை வெல்லுங்கள்","procrastination lazy productivity tasks சோம்பல் தள்ளிப்போடுதல் வேலை"],
    ["Improve Your Athletic Performance","உங்கள் விளையாட்டுத் திறனை மேம்படுத்துங்கள்","sports athlete game விளையாட்டு"],
    ["Speak Publicly with Confidence","நம்பிக்கையுடன் மேடையில் பேசுங்கள்","speech public speaking stage fear பேச்சு மேடை பயம்"],
    ["Improve Your Performance in School","பள்ளியில் உங்கள் செயல்திறனை மேம்படுத்துங்கள்","school study student exam grades பள்ளி படிப்பு மாணவர் தேர்வு"],
    ["Improve Your Career/Business Success","உங்கள் தொழில் / வணிக வெற்றியை மேம்படுத்துங்கள்","career business work office தொழில் வணிகம் வேலை அலுவலகம்"],
    ["Improve Relationships with Coworkers","சக பணியாளர்களுடனான உறவை மேம்படுத்துங்கள்","coworkers office gossip work சக பணியாளர் அலுவலகம்"],
    ["Improve Relations with Your Supervisor","உங்கள் மேலதிகாரியுடனான உறவை மேம்படுத்துங்கள்","boss manager supervisor மேலதிகாரி முதலாளி"],
    ["See Projects through to Completion","பணிகளை முழுமையாக முடித்திடுங்கள்","finish complete project persistence முடித்தல் பணி விடாமுயற்சி"],
    ["Excel as a Teacher","ஆசிரியராக சிறந்து விளங்குங்கள்","teacher school students ஆசிரியர் பள்ளி மாணவர்"],
    ["Build and Grow Your Business","உங்கள் வணிகத்தை உருவாக்கி வளர்த்திடுங்கள்","business startup money growth வணிகம் தொழில் வளர்ச்சி"],
    ["Protect Your Home, Business, and Possessions","உங்கள் வீடு, வணிகம் மற்றும் உடைமைகளைப் பாதுகாத்திடுங்கள்","protection safety home பாதுகாப்பு வீடு"],
    ["Overcome Irrational Fears","தேவையற்ற பயங்களை வெல்லுங்கள்","fear phobia anxiety பயம் அச்சம் பதற்றம்"],
    ["Overcome Test Anxiety","தேர்வு பதற்றத்தை வெல்லுங்கள்","exam test anxiety student தேர்வு பதற்றம் மாணவர்"],
    ["Maintain Poise When Threatened","அச்சுறுத்தலின் போதும் அமைதியைக் காத்திடுங்கள்","calm threat criticism அமைதி அச்சுறுத்தல் விமர்சனம்"],
    ["Calm a Troubled Mind","கலங்கிய மனதை அமைதிப்படுத்துங்கள்","mental health worry depression calm மனநலம் கவலை மன அழுத்தம் அமைதி"],
    ["Remain Youthful","இளமையுடன் இருங்கள்","youth age energy இளமை வயது ஆற்றல்"],
    ["Commit to Positive Thinking","நேர்மறை சிந்தனைக்கு உறுதியளியுங்கள்","positive thinking mindset நேர்மறை சிந்தனை"],
    ["Write Your Own Affirmation","உங்கள் சொந்த உறுதிமொழியை எழுதுங்கள்","own personal write custom சொந்த எழுது"]
  ],

  weeks: [
    { n: 1, poster: "posters/week-01.webp",
      title: { en: "Cleanse Your Mind", ta: "உங்கள் மனதை சுத்தப்படுத்துங்கள்" },
      lines: [
        { en: "Divine love fills my soul.", ta: "தெய்வீக அன்பு என் ஆன்மாவை நிரப்புகிறது." },
        { en: "Divine right action is mine.", ta: "தெய்வீகமான சரியான செயல் எனக்குரியது." },
        { en: "Divine harmony governs my life.", ta: "தெய்வீக ஒற்றுமை என் வாழ்க்கையை ஆள்கிறது." },
        { en: "Divine peace fills my soul.", ta: "தெய்வீக அமைதி என் ஆன்மாவை நிரப்புகிறது." },
        { en: "Divine beauty is mine.", ta: "தெய்வீக அழகு எனக்குரியது." },
        { en: "Divine joy fills my soul.", ta: "தெய்வீக மகிழ்ச்சி என் ஆன்மாவை நிரப்புகிறது." },
        { en: "I am divinely guided in all ways.", ta: "எல்லா வகையிலும் நான் தெய்வீக வழிகாட்டுதலில் இருக்கிறேன்." },
        { en: "I am illumined from On High.", ta: "உயர்ந்த தெய்வீக சக்தியால் நான் ஒளியூட்டப்படுகிறேன்." },
        { en: "I know and believe that I will receive a measure of life, love, truth, and beauty that transcends my boldest dreams.", ta: "என் மிகப் பெரிய கனவுகளையும் கடந்து, வாழ்வு, அன்பு, உண்மை மற்றும் அழகு ஆகியவற்றின் ஒரு அளவை நான் பெறுவேன் என்று நான் அறிந்தும் நம்பியும் இருக்கிறேன்." },
        { en: "I know that universal love and generosity embrace me.", ta: "பரந்த அண்ட அன்பும் கருணையும் என்னை தழுவிக்கொண்டுள்ளன என்பதை நான் அறிந்திருக்கிறேன்." }
      ] }
  ]
};
