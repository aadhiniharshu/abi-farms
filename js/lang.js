/* =========================================================
   lang.js — English / Tamil language switch
   - English is the default.
   - The button in the header (தமிழ் / English) switches language
     and remembers the choice.
   - TA below is the Tamil translation of every English sentence
     on the site. To fix a translation, change the Tamil side only.
   ========================================================= */

const LANG = (() => { try { return localStorage.getItem("vf_lang") || "en"; } catch (e) { return "en"; } })();
const LOCALE = LANG === "ta" ? "ta-IN" : "en-IN";
document.documentElement.lang = LANG;
if (LANG === "ta") document.documentElement.classList.add("lang-ta");

const TA = {
  /* ---- header, footer, page titles ---- */
  "Abi Farms": "அபி ஃபார்ம்ஸ்",
  "Abi Farms logo": "அபி ஃபார்ம்ஸ் லோகோ",
  "Main menu": "முதன்மை மெனு",
  "Home": "முகப்பு",
  "Shop": "கடை",
  "About Us": "எங்களைப் பற்றி",
  "Visit Farm": "பண்ணை வருகை",
  "Reviews": "கருத்துகள்",
  "My Orders": "என் ஆர்டர்கள்",
  "Change language": "மொழியை மாற்று",
  "Cart": "கூடை",
  "Sign in": "உள்நுழை",
  "Open menu": "மெனுவைத் திற",
  "Quick links": "விரைவு இணைப்புகள்",
  "Order milk": "பால் ஆர்டர் செய்ய",
  "Seempal special": "சீம்பால் சிறப்பு",
  "Book a farm visit": "பண்ணை வருகையை முன்பதிவு செய்ய",
  "Customer reviews": "வாடிக்கையாளர் கருத்துகள்",
  "Contact": "தொடர்புக்கு",
  "WhatsApp us": "வாட்ஸ்அப்பில் தொடர்பு கொள்ள",
  "Fresh A1 & A2 milk, curd, ghee, butter and farm products from our own cows — fed only on greens grown on our farm.": "எங்கள் சொந்த பசுக்களிடமிருந்து புதிய A1 & A2 பால், தயிர், நெய், வெண்ணெய் மற்றும் பண்ணைப் பொருட்கள் — எங்கள் பண்ணையில் விளைந்த பசுந்தீவனம் மட்டுமே உண்ணும் பசுக்கள்.",
  "Abi Farms. Made with care for our customers and our cows.": "அபி ஃபார்ம்ஸ். எங்கள் வாடிக்கையாளர்கள் மற்றும் பசுக்கள் மீது அக்கறையுடன் உருவாக்கப்பட்டது.",
  "Abi Farms — Fresh A2 Kangayam Cow Milk Delivered": "அபி ஃபார்ம்ஸ் — புதிய A2 காங்கேயம் பசும்பால் வீட்டுக்கே",
  "Shop — Abi Farms": "கடை — அபி ஃபார்ம்ஸ்",
  "Your Cart — Abi Farms": "உங்கள் கூடை — அபி ஃபார்ம்ஸ்",
  "Track Your Order — Abi Farms": "ஆர்டரைக் கண்காணிக்க — அபி ஃபார்ம்ஸ்",
  "About Us & Farm Visit — Abi Farms": "எங்களைப் பற்றி & பண்ணை வருகை — அபி ஃபார்ம்ஸ்",
  "Customer Reviews — Abi Farms": "வாடிக்கையாளர் கருத்துகள் — அபி ஃபார்ம்ஸ்",

  /* ---- home ---- */
  "From our farm to your doorstep": "எங்கள் பண்ணையிலிருந்து உங்கள் வீட்டு வாசல் வரை",
  "Pure milk from happy native cows": "மகிழ்ச்சியான நாட்டுப் பசுக்களின் தூய பால்",
  "Fresh A1 & A2 Kangayam cow milk, curd, homemade ghee, butter and cheese — milked this morning and delivered to your home.": "புதிய A1 & A2 காங்கேயம் பசும்பால், தயிர், வீட்டில் செய்த நெய், வெண்ணெய் மற்றும் சீஸ் — இன்று காலை கறந்து உங்கள் வீட்டுக்கே கொண்டு வருகிறோம்.",
  "🥛 Order fresh milk": "🥛 புதிய பால் ஆர்டர் செய்ய",
  "Visit our farm": "எங்கள் பண்ணைக்கு வாருங்கள்",
  "What we sell": "நாங்கள் விற்பவை",
  "Everything fresh from our farm": "எல்லாமே எங்கள் பண்ணையிலிருந்து புதியதாக",
  "Choose your milk by fat content, add ghee or butter, and we'll deliver it the same day.": "கொழுப்பு அளவைப் பார்த்து உங்கள் பாலைத் தேர்ந்தெடுங்கள், நெய் அல்லது வெண்ணெய் சேர்த்துக்கொள்ளுங்கள் — அதே நாளில் டெலிவரி செய்கிறோம்.",
  "A1 & A2 Milk": "A1 & A2 பால்",
  "Full cream, toned & low fat": "முழு கொழுப்பு, டோன்டு & குறைந்த கொழுப்பு",
  "Curd, Ghee & Butter": "தயிர், நெய் & வெண்ணெய்",
  "Fresh curd, ghee, butter & cheese": "புதிய தயிர், நெய், வெண்ணெய் & சீஸ்",
  "Seempal": "சீம்பால்",
  "Limited seasonal treat": "குறைந்த அளவு, பருவகால சிறப்பு",
  "Farm Products": "பண்ணைப் பொருட்கள்",
  "Organic manure & go-mutra": "இயற்கை எரு & கோமியம்",
  "Seempal pudding": "சீம்பால்",
  "LIMITED · FIRST COME FIRST SERVED": "குறைந்த அளவு · முதலில் வருபவருக்கு முன்னுரிமை",
  "Seempal — சீம்பால்": "சீம்பால் — Seempal",
  "A rare village delicacy made by steaming the thick first milk (colostrum) a cow gives just after calving, with jaggery and cardamom. Soft like a pudding and rich in protein. Available only for a few days after a calf is born.": "பசு கன்று ஈன்ற உடனே கொடுக்கும் கெட்டியான முதல் பாலை (சீம்பால்) வெல்லம், ஏலக்காய் சேர்த்து ஆவியில் வேகவைத்துச் செய்யும் அரிய கிராமத்து இனிப்பு. புட்டிங் போல மென்மையானது, புரதச்சத்து நிறைந்தது. கன்று பிறந்த சில நாட்கள் மட்டுமே கிடைக்கும்.",
  "Grab yours": "இப்போதே வாங்குங்கள்",
  "Why Abi Farms": "ஏன் அபி ஃபார்ம்ஸ்",
  "Honest milk. Nothing added, nothing hidden.": "நேர்மையான பால். எதுவும் கலக்கவில்லை, எதுவும் மறைக்கவில்லை.",
  "200+ cows": "200+ பசுக்கள்",
  "Including native Kangayam cows for pure A2 milk.": "தூய A2 பாலுக்காக நாட்டு காங்கேயம் பசுக்களும் உள்ளன.",
  "Farm-grown feed": "பண்ணையில் விளைந்த தீவனம்",
  "Our cows eat greens grown on our own farm.": "எங்கள் பசுக்கள் எங்கள் பண்ணையில் விளைந்த பசுந்தீவனத்தையே உண்கின்றன.",
  "No mixing": "கலப்படம் இல்லை",
  "No water, no preservatives — just milk.": "தண்ணீர் இல்லை, பதப்படுத்திகள் இல்லை — வெறும் பால் மட்டுமே.",
  "Fully transparent": "முழு வெளிப்படைத்தன்மை",
  "Visit the farm anytime and see it yourself.": "எப்போது வேண்டுமானாலும் பண்ணைக்கு வந்து நேரில் பாருங்கள்.",
  "How it works": "எப்படி ஆர்டர் செய்வது",
  "Order in 3 easy steps": "3 எளிய படிகளில் ஆர்டர்",
  "Pick your milk": "பாலைத் தேர்ந்தெடுங்கள்",
  "Choose A1 or A2, the fat content and how many litres you need.": "A1 அல்லது A2, கொழுப்பு அளவு மற்றும் எத்தனை லிட்டர் வேண்டும் என்பதைத் தேர்ந்தெடுங்கள்.",
  "Delivery or pickup": "டெலிவரி அல்லது நேரில் பெறுதல்",
  "Pin your home on the map, or collect it from the farm yourself.": "வரைபடத்தில் உங்கள் வீட்டைக் குறியிடுங்கள், அல்லது பண்ணைக்கு வந்து பெற்றுக்கொள்ளுங்கள்.",
  "Pay & track": "பணம் செலுத்தி கண்காணியுங்கள்",
  "Pay by UPI or cash, then watch your delivery arrive live.": "UPI அல்லது ரொக்கமாக செலுத்துங்கள், பிறகு டெலிவரி வருவதை நேரலையில் பாருங்கள்.",
  "Start your order": "ஆர்டரைத் தொடங்குங்கள்",
  "Our customers": "எங்கள் வாடிக்கையாளர்கள்",
  "Tasted the difference?": "வித்தியாசத்தை உணர்ந்தீர்களா?",
  "Read what families say about our milk, or share your own experience.": "எங்கள் பால் பற்றி குடும்பங்கள் சொல்வதைப் படியுங்கள், அல்லது உங்கள் அனுபவத்தைப் பகிருங்கள்.",
  "Read & write reviews": "கருத்துகளைப் படிக்க & எழுத",
  "Come see our farm 🌾": "எங்கள் பண்ணையைப் பார்க்க வாருங்கள் 🌾",
  "Book a 1–2 hour visit to see how our cows are cared for and how the milk is collected and packed.": "எங்கள் பசுக்களை எப்படிப் பராமரிக்கிறோம், பால் எப்படிக் கறந்து பேக் செய்யப்படுகிறது என்பதைப் பார்க்க 1–2 மணி நேர வருகையை முன்பதிவு செய்யுங்கள்.",

  /* ---- shop ---- */
  "Shop fresh from the farm": "பண்ணையிலிருந்து நேரடியாக வாங்குங்கள்",
  "Milk is milked every morning — order before it runs out!": "தினமும் காலையில் பால் கறக்கப்படுகிறது — தீர்ந்துபோகும் முன் ஆர்டர் செய்யுங்கள்!",
  "Please turn on JavaScript to order online, or call us.": "ஆன்லைனில் ஆர்டர் செய்ய JavaScript-ஐ இயக்கவும், அல்லது எங்களை அழைக்கவும்.",
  "All": "அனைத்தும்",
  "Milk": "பால்",
  "Curd, Ghee, Butter & Cheese": "தயிர், நெய், வெண்ணெய் & சீஸ்",
  "Seempal Special": "சீம்பால் சிறப்பு",
  "Sold out": "தீர்ந்துவிட்டது",
  "Add to cart": "கூடையில் சேர்",
  "Buy now": "இப்போதே வாங்கு",

  /* products */
  "A2 Kangayam Cow Milk": "A2 காங்கேயம் பசும்பால்",
  "A1 Farm Fresh Milk": "A1 பண்ணைப் புதிய பால்",
  "Farm Fresh Curd": "பண்ணைப் புதிய தயிர்",
  "Pure Cow Ghee": "தூய பசு நெய்",
  "Fresh White Butter": "புதிய வெள்ளை வெண்ணெய்",
  "Farm Cheese": "பண்ணை சீஸ்",
  "Seempal (Colostrum Milk Pudding)": "சீம்பால்",
  "Cow Dung Manure (Solid)": "சாண எரு",
  "Go-mutra (Cow Urine)": "கோமியம்",
  "From our native Kangayam cows. Contains only the A2 type of beta-casein protein. Fresh from this morning's milking.": "எங்கள் நாட்டு காங்கேயம் பசுக்களின் பால். இதில் A2 வகை பீட்டா-கேசின் புரதம் மட்டுமே உள்ளது. இன்று காலை கறந்த புதிய பால்.",
  "Fresh, creamy milk from our crossbred cows. Great for tea, coffee and curd at an everyday price.": "எங்கள் கலப்பின பசுக்களின் புதிய, கெட்டியான பால். டீ, காபி, தயிருக்கு ஏற்றது — அன்றாட விலையில்.",
  "Thick, naturally set curd made every day from our own milk. No preservatives, no thickeners.": "எங்கள் சொந்த பாலில் தினமும் இயற்கையாக உறைய வைத்த கெட்டியான தயிர். பதப்படுத்திகள் இல்லை, கெட்டியாக்கிகள் இல்லை.",
  "Slow-cooked from butter made with our own milk. Rich aroma, golden grainy texture.": "எங்கள் பாலில் செய்த வெண்ணெயை மெதுவாகக் காய்ச்சிய நெய். நல்ல மணம், தங்க நிற குருணை பதம்.",
  "Hand-churned butter. Choose salted for toast, or unsalted for cooking and sweets.": "கையால் கடைந்த வெண்ணெய். டோஸ்டுக்கு உப்பு சேர்த்தது, சமையல் மற்றும் இனிப்புகளுக்கு உப்பில்லாதது.",
  "Soft farm cheese made in small batches. Available salted and unsalted.": "சிறிய அளவில் செய்யப்படும் மென்மையான பண்ணை சீஸ். உப்பு சேர்த்தது மற்றும் உப்பில்லாதது கிடைக்கும்.",
  "A traditional treat made by steaming the thick first milk (colostrum) a cow gives in the first days after calving, with jaggery/sugar and cardamom. Soft, jelly-like and rich in protein. Only available when a cow has just calved.": "கன்று ஈன்ற முதல் நாட்களில் பசு கொடுக்கும் கெட்டியான சீம்பாலை வெல்லம்/சர்க்கரை, ஏலக்காய் சேர்த்து ஆவியில் வேகவைத்த பாரம்பரிய இனிப்பு. மென்மையானது, ஜெல்லி போன்றது, புரதச்சத்து நிறைந்தது. பசு கன்று ஈன்றிருக்கும்போது மட்டுமே கிடைக்கும்.",
  "Natural fertiliser for gardens and fields. Also used for traditional courtyard cleaning (சாணம் தெளித்தல்). Small packs for homes, tractor loads for farms.": "தோட்டங்களுக்கும் வயல்களுக்கும் இயற்கை உரம். வீட்டு வாசலில் சாணம் தெளிக்கவும் பயன்படும். வீடுகளுக்கு சிறிய பாக்கெட்டுகள், பண்ணைகளுக்கு டிராக்டர் லோடு.",
  "Collected from our native cows and filtered. Traditionally used in poojas and as an organic plant spray. Not for drinking.": "எங்கள் நாட்டுப் பசுக்களிடமிருந்து சேகரித்து வடிகட்டியது. பூஜைகளுக்கும் இயற்கை பயிர் தெளிப்பானாகவும் பாரம்பரியமாகப் பயன்படுகிறது. குடிப்பதற்கு அல்ல.",
  "Native breed": "நாட்டு இனம்",
  "Daily fresh": "தினமும் புதியது",
  "Set fresh daily": "தினமும் புதிதாக உறைய வைத்தது",
  "Homemade": "வீட்டில் செய்தது",
  "Limited · First come first served": "குறைந்த அளவு · முதலில் வருபவருக்கு",
  "Organic": "இயற்கை",
  "Fat content": "கொழுப்பு அளவு",
  "Pack size": "பாக்கெட் அளவு",
  "Jar size": "ஜாடி அளவு",
  "Type": "வகை",
  "Portion": "பங்கு",
  "Buy in": "அளவு முறை",
  "Bottle": "பாட்டில்",
  "Full cream · ~5% fat": "முழு கொழுப்பு · ~5% கொழுப்பு",
  "Full cream · ~4.5% fat": "முழு கொழுப்பு · ~4.5% கொழுப்பு",
  "Toned · ~3% fat": "டோன்டு · ~3% கொழுப்பு",
  "Low fat · ~1.5% fat": "குறைந்த கொழுப்பு · ~1.5% கொழுப்பு",
  "500 g pack": "500 கி பாக்கெட்",
  "1 kg pack": "1 கிலோ பாக்கெட்",
  "200 ml jar": "200 மி.லி ஜாடி",
  "500 ml jar": "500 மி.லி ஜாடி",
  "1 litre jar": "1 லிட்டர் ஜாடி",
  "Salted · 200 g": "உப்பு சேர்த்தது · 200 கி",
  "Unsalted · 200 g": "உப்பில்லாதது · 200 கி",
  "Unsalted · 500 g": "உப்பில்லாதது · 500 கி",
  "250 g portion": "250 கி பங்கு",
  "Grams (home use)": "கிராம் (வீட்டு உபயோகம்)",
  "Kilograms": "கிலோகிராம்",
  "Tractor load (~2 tonnes)": "டிராக்டர் லோடு (~2 டன்)",
  "20 ml bottle": "20 மி.லி பாட்டில்",
  "200 ml bottle": "200 மி.லி பாட்டில்",

  /* ---- cart ---- */
  "Your cart": "உங்கள் கூடை",
  "Check your items, choose delivery or pickup, and pay.": "பொருட்களைச் சரிபார்த்து, டெலிவரி அல்லது நேரில் பெறுதலைத் தேர்ந்தெடுத்து, பணம் செலுத்துங்கள்.",
  "Your cart is empty": "உங்கள் கூடை காலியாக உள்ளது",
  "Fresh milk is waiting for you.": "புதிய பால் உங்களுக்காகக் காத்திருக்கிறது.",
  "Shop now": "இப்போதே வாங்குங்கள்",
  "1. Your items": "1. உங்கள் பொருட்கள்",
  "2. How would you like it?": "2. எப்படிப் பெற விரும்புகிறீர்கள்?",
  "🛵 Home delivery": "🛵 வீட்டுக்கே டெலிவரி",
  "We bring it to your door": "உங்கள் வீட்டு வாசலுக்கே கொண்டு வருகிறோம்",
  "🏡 Pick up at farm": "🏡 பண்ணையில் பெற்றுக்கொள்ள",
  "Collect it yourself — no delivery fee": "நீங்களே வந்து பெறுங்கள் — டெலிவரி கட்டணம் இல்லை",
  "Name": "பெயர்",
  "Your name": "உங்கள் பெயர்",
  "Contact number": "தொடர்பு எண்",
  "10-digit number": "10 இலக்க எண்",
  "Delivery address": "டெலிவரி முகவரி",
  "House no, street, landmark, area": "வீட்டு எண், தெரு, அடையாளம், பகுதி",
  "Pin your location": "உங்கள் இடத்தைக் குறியிடுங்கள்",
  "— tap on the map or drag the 🏠 marker": "— வரைபடத்தில் தட்டுங்கள் அல்லது 🏠 குறியை இழுங்கள்",
  "📍 Use my current location": "📍 என் தற்போதைய இடத்தைப் பயன்படுத்து",
  "No location pinned yet": "இன்னும் இடம் குறியிடப்படவில்லை",
  "Delivery time": "டெலிவரி நேரம்",
  "Today, as soon as possible": "இன்று, கூடிய விரைவில்",
  "Tomorrow morning (5:30 – 8:30 AM)": "நாளை காலை (5:30 – 8:30)",
  "Tomorrow evening (4:30 – 7:00 PM)": "நாளை மாலை (4:30 – 7:00)",
  "Farm address": "பண்ணை முகவரி",
  "Get directions": "வழி காட்டு",
  "Pickup time": "பெற்றுக்கொள்ளும் நேரம்",
  "Today, in 20 minutes": "இன்று, 20 நிமிடங்களில்",
  "Tomorrow morning (6:00 – 9:00 AM)": "நாளை காலை (6:00 – 9:00)",
  "Tomorrow evening (4:00 – 7:00 PM)": "நாளை மாலை (4:00 – 7:00)",
  "3. Payment": "3. பணம் செலுத்துதல்",
  "📱 UPI": "📱 UPI",
  "Cash on delivery": "டெலிவரியின்போது ரொக்கம்",
  "Pay at the farm (cash)": "பண்ணையில் ரொக்கமாக செலுத்துதல்",
  "Pay at the farm": "பண்ணையில் செலுத்துதல்",
  "Pay when you receive it": "பொருள் கிடைத்ததும் செலுத்துங்கள்",
  "Amount": "தொகை",
  "UPI ID": "UPI ஐடி",
  "Pay with UPI app": "UPI செயலி மூலம் செலுத்து",
  "Coming soon — please choose cash for now": "விரைவில் — இப்போதைக்கு ரொக்கத்தைத் தேர்ந்தெடுக்கவும்",
  "UPI transaction ID": "UPI பரிவர்த்தனை எண்",
  "(optional, after paying)": "(விருப்பம், செலுத்திய பிறகு)",
  "Order summary": "ஆர்டர் சுருக்கம்",
  "Items": "பொருட்கள்",
  "Delivery": "டெலிவரி",
  "Total": "மொத்தம்",
  "Place order": "ஆர்டர் செய்",
  "🔒 We only use your number and address to deliver your order.": "🔒 உங்கள் எண்ணையும் முகவரியையும் டெலிவரிக்கு மட்டுமே பயன்படுத்துகிறோம்.",
  "Remove": "நீக்கு",
  "Pickup — free": "நேரில் பெறுதல் — இலவசம்",
  "FREE": "இலவசம்",
  "Pickup": "நேரில் பெறுதல்",
  "No more milk left for today.": "இன்றைக்கு இனி பால் இல்லை.",
  "No more Seempal left today.": "இன்று இனி சீம்பால் இல்லை.",
  "Location is not supported on this device.": "இந்தச் சாதனத்தில் இட வசதி இல்லை.",
  "Finding your location…": "உங்கள் இடத்தைக் கண்டுபிடிக்கிறோம்…",
  "Couldn't get your location. Please tap on the map instead.": "உங்கள் இடத்தைப் பெற முடியவில்லை. வரைபடத்தில் தட்டிக் குறியிடுங்கள்.",
  "Please enter your delivery address.": "டெலிவரி முகவரியை உள்ளிடவும்.",
  "Please pin your location on the map (tap the map or use 'Use my current location').": "வரைபடத்தில் உங்கள் இடத்தைக் குறியிடுங்கள் (வரைபடத்தில் தட்டவும் அல்லது 'என் தற்போதைய இடத்தைப் பயன்படுத்து' அழுத்தவும்).",

  /* ---- tracking ---- */
  "Track your order": "உங்கள் ஆர்டரைக் கண்காணியுங்கள்",
  "See where your milk is, live.": "உங்கள் பால் எங்கே இருக்கிறது என்று நேரலையில் பாருங்கள்.",
  "No orders yet": "இன்னும் ஆர்டர்கள் இல்லை",
  "No orders yet.": "இன்னும் ஆர்டர்கள் இல்லை.",
  "Once you place an order, you can track it here.": "ஆர்டர் செய்தவுடன் இங்கே கண்காணிக்கலாம்.",
  "Order now": "இப்போதே ஆர்டர் செய்",
  "Order": "ஆர்டர்",
  "Estimated arrival": "வந்துசேரும் நேரம்",
  "Thank you for your order! 🎉": "உங்கள் ஆர்டருக்கு நன்றி! 🎉",
  "Order placed": "ஆர்டர் பெறப்பட்டது",
  "Packed": "பேக் செய்யப்பட்டது",
  "Out for delivery": "டெலிவரிக்குப் புறப்பட்டது",
  "Delivered": "டெலிவரி ஆனது",
  "Ramesh": "ரமேஷ்",
  "is packing your order": "உங்கள் ஆர்டரை பேக் செய்கிறார்",
  "is packing your order at the farm": "பண்ணையில் உங்கள் ஆர்டரை பேக் செய்கிறார்",
  "has delivered your order": "உங்கள் ஆர்டரை டெலிவரி செய்துவிட்டார்",
  "Your delivery partner": "உங்கள் டெலிவரி நபர்",
  "📞 Call": "📞 அழை",
  "▶ Demo: fast-forward delivery": "▶ டெமோ: டெலிவரியை வேகமாக்கு",
  "⏸ Back to real time": "⏸ உண்மையான நேரத்துக்குத் திரும்பு",
  "Order details": "ஆர்டர் விவரங்கள்",
  "Payment": "பணம் செலுத்துதல்",
  "Time": "நேரம்",
  "Address": "முகவரி",
  "My recent orders": "என் சமீபத்திய ஆர்டர்கள்",
  "Paid by UPI": "UPI மூலம் செலுத்தப்பட்டது",
  "Ready for pickup by": "பெற்றுக்கொள்ள தயாராகும் நேரம்",
  "Ready at farm": "பண்ணையில் தயார்",
  "Picked up": "பெற்றுக்கொண்டார்",
  "Delivered ✔": "டெலிவரி ஆனது ✔",
  "Ready ✔": "தயார் ✔",

  /* ---- about ---- */
  "About us": "எங்களைப் பற்றி",
  "A family farm that treats its cows like family": "பசுக்களைக் குடும்பமாக நேசிக்கும் ஒரு குடும்பப் பண்ணை",
  "Abi Farms is run by Mr. Vinod and his family. We started with a few cows and today care for more than 200 — including native Kangayam cows, one of Tamil Nadu's proudest breeds.": "அபி ஃபார்ம்ஸை திரு. வினோத் அவர்களும் அவரது குடும்பமும் நடத்துகின்றனர். சில பசுக்களுடன் தொடங்கி, இன்று 200-க்கும் மேற்பட்ட பசுக்களைப் பராமரிக்கிறோம் — தமிழ்நாட்டின் பெருமைமிகு இனமான நாட்டு காங்கேயம் பசுக்களும் இதில் அடங்கும்.",
  "Cows": "பசுக்கள்",
  "Calves": "கன்றுகள்",
  "Acres of fodder": "ஏக்கர் தீவனப் பயிர்",
  "Milk every day": "தினசரி பால்",
  "Our native breed": "எங்கள் நாட்டு இனம்",
  "Why Kangayam cows?": "ஏன் காங்கேயம் பசுக்கள்?",
  "Kangayam (காங்கேயம்) is a native cattle breed from the Kangayam area of Tiruppur district, Tamil Nadu. They are strong, heat-tolerant and well suited to our climate.": "காங்கேயம் என்பது தமிழ்நாட்டின் திருப்பூர் மாவட்டம் காங்கேயம் பகுதியைச் சேர்ந்த நாட்டு மாட்டு இனம். இவை வலிமையானவை, வெயிலைத் தாங்கக்கூடியவை, நம் தட்பவெப்பத்துக்கு ஏற்றவை.",
  "Milk from native Indian breeds like Kangayam contains only the A2 type of beta-casein protein. Milk from most crossbred and Jersey cows contains a mix of A1 and A2. Many families prefer A2 milk, so we offer both — you choose.": "காங்கேயம் போன்ற இந்திய நாட்டு இனங்களின் பாலில் A2 வகை பீட்டா-கேசின் புரதம் மட்டுமே உள்ளது. பெரும்பாலான கலப்பின மற்றும் ஜெர்சி பசுக்களின் பாலில் A1, A2 இரண்டும் கலந்திருக்கும். பல குடும்பங்கள் A2 பாலை விரும்புகின்றன; அதனால் இரண்டையும் வழங்குகிறோம் — நீங்களே தேர்ந்தெடுங்கள்.",
  "Order A2 milk": "A2 பால் ஆர்டர் செய்",
  "A1 vs A2 at a glance": "A1 vs A2 — ஒரு பார்வை",
  "A2 milk": "A2 பால்",
  "A1 milk": "A1 பால்",
  "From": "எங்கிருந்து",
  "Native Kangayam cows": "நாட்டு காங்கேயம் பசுக்கள்",
  "Crossbred cows": "கலப்பின பசுக்கள்",
  "Protein type": "புரத வகை",
  "A2 beta-casein only": "A2 பீட்டா-கேசின் மட்டும்",
  "A1 + A2 beta-casein": "A1 + A2 பீட்டா-கேசின்",
  "Quantity per cow": "ஒரு பசுவின் பால் அளவு",
  "Lower": "குறைவு",
  "Higher": "அதிகம்",
  "Price": "விலை",
  "Premium": "சற்று அதிகம்",
  "Everyday": "அன்றாட விலை",
  "What our cows eat": "எங்கள் பசுக்கள் என்ன உண்கின்றன",
  "Only greens from our own farm": "எங்கள் பண்ணையில் விளைந்த பசுந்தீவனம் மட்டுமே",
  "Good milk starts with good food. Our cows eat fodder we grow ourselves, so we know exactly what goes into every litre.": "நல்ல பால் நல்ல உணவில் தொடங்குகிறது. நாங்களே விளைவிக்கும் தீவனத்தையே எங்கள் பசுக்கள் உண்கின்றன; அதனால் ஒவ்வொரு லிட்டரிலும் என்ன இருக்கிறது என்பது எங்களுக்குத் தெரியும்.",
  "Green fodder": "பசுந்தீவனம்",
  "Napier grass, maize fodder and agathi leaves grown on our farm.": "எங்கள் பண்ணையில் விளையும் நேப்பியர் புல், மக்காச்சோளத் தீவனம் மற்றும் அகத்திக் கீரை.",
  "Dry fodder": "உலர் தீவனம்",
  "Paddy straw and dried grass for fibre.": "நார்ச்சத்துக்காக வைக்கோல் மற்றும் உலர்ந்த புல்.",
  "Concentrate feed": "அடர் தீவனம்",
  "BIS-certified (Type I) cattle feed with cotton-seed, groundnut cake and bran.": "பருத்திக்கொட்டை, கடலைப் பிண்ணாக்கு, தவிடு சேர்ந்த BIS சான்றுபெற்ற (வகை I) கால்நடைத் தீவனம்.",
  "Mineral mixture": "தாது உப்புக் கலவை",
  "For strong bones and healthy calves.": "வலுவான எலும்புகளுக்கும் ஆரோக்கியமான கன்றுகளுக்கும்.",
  "Clean water": "சுத்தமான தண்ணீர்",
  "Fresh borewell water, available all day.": "நாள் முழுவதும் கிடைக்கும் புதிய போர்வெல் தண்ணீர்.",
  "Nutrition in our milk": "எங்கள் பாலின் ஊட்டச்சத்து",
  "(per 100 ml, approx.)": "(100 மி.லிக்கு, தோராயமாக)",
  "Nutrient": "ஊட்டச்சத்து",
  "Full cream": "முழு கொழுப்பு",
  "Toned": "டோன்டு",
  "Low fat": "குறைந்த கொழுப்பு",
  "Energy": "ஆற்றல்",
  "Fat": "கொழுப்பு",
  "Protein": "புரதம்",
  "Carbohydrate (lactose)": "மாவுச்சத்து (லாக்டோஸ்)",
  "Calcium": "கால்சியம்",
  "Values are typical for cow milk and vary slightly with season and feed.": "இவை பசும்பாலுக்கான பொதுவான அளவுகள்; பருவம் மற்றும் தீவனத்தைப் பொறுத்து சிறிது மாறுபடும்.",
  "From cow to cup": "பசுவிலிருந்து உங்கள் கோப்பை வரை",
  "How your milk is handled": "உங்கள் பால் எப்படிக் கையாளப்படுகிறது",
  "Milking": "பால் கறத்தல்",
  "Clean udders, clean hands, every time.": "ஒவ்வொரு முறையும் சுத்தமான மடி, சுத்தமான கைகள்.",
  "Filtering": "வடிகட்டுதல்",
  "Filtered through clean mesh cloth.": "சுத்தமான வலைத் துணியில் வடிகட்டப்படுகிறது.",
  "Chilling": "குளிரூட்டுதல்",
  "Cooled quickly to keep it fresh.": "புதுமையாக இருக்க விரைவாகக் குளிரூட்டப்படுகிறது.",
  "Packing": "பேக்கிங்",
  "Sealed in clean bottles and pouches.": "சுத்தமான பாட்டில்கள் மற்றும் பைகளில் அடைக்கப்படுகிறது.",
  "At your door within hours.": "சில மணி நேரங்களில் உங்கள் வீட்டு வாசலில்.",
  "Gallery": "புகைப்படங்கள்",
  "Life on our farm": "எங்கள் பண்ணை வாழ்க்கை",
  "Real photos from our farm. Tap a photo to see it bigger.": "எங்கள் பண்ணையின் உண்மையான புகைப்படங்கள். பெரிதாகப் பார்க்க புகைப்படத்தைத் தட்டுங்கள்.",
  "Green fodder growing on our farm": "எங்கள் பண்ணையில் வளரும் பசுந்தீவனம்",
  "Our cattle shed": "எங்கள் மாட்டுக் கொட்டகை",
  "Cows resting in the shed": "கொட்டகையில் ஓய்வெடுக்கும் பசுக்கள்",
  "Fodder grass for our cows": "எங்கள் பசுக்களுக்கான தீவனப் புல்",
  "Feeding time": "தீவன நேரம்",
  "Open, airy shed with shade nets": "நிழல் வலையுடன் காற்றோட்டமான கொட்டகை",
  "Dry fodder: paddy straw bales": "உலர் தீவனம்: வைக்கோல் கட்டுகள்",
  "Cattle feed stock": "கால்நடைத் தீவன இருப்பு",
  "Morning in the shed": "கொட்டகையில் காலைப் பொழுது",
  "Previous photo": "முந்தைய புகைப்படம்",
  "Next photo": "அடுத்த புகைப்படம்",
  "Calves in their shed": "கொட்டகையில் கன்றுகள்",
  "Our fodder fields": "எங்கள் தீவன வயல்கள்",
  "Clean, airy cattle shed": "சுத்தமான, காற்றோட்டமான மாட்டுக் கொட்டகை",
  "Morning milking": "காலை பால் கறத்தல்",
  "Making ghee the traditional way": "பாரம்பரிய முறையில் நெய் தயாரித்தல்",
  "Come and see": "வந்து பாருங்கள்",
  "Spend 1–2 hours with us. Meet the cows, see the milking and packing, and walk through our fodder fields. We have nothing to hide.": "எங்களுடன் 1–2 மணி நேரம் செலவிடுங்கள். பசுக்களைச் சந்தியுங்கள், பால் கறப்பதையும் பேக் செய்வதையும் பாருங்கள், தீவன வயல்களில் நடந்து பாருங்கள். மறைக்க எங்களிடம் எதுவும் இல்லை.",
  "Mobile number": "கைபேசி எண்",
  "Date": "தேதி",
  "Time slot": "நேரம்",
  "Morning 6:00 – 8:00 AM (see milking)": "காலை 6:00 – 8:00 (பால் கறப்பதைப் பார்க்கலாம்)",
  "Morning 9:00 – 11:00 AM": "காலை 9:00 – 11:00",
  "Evening 4:00 – 6:00 PM (see milking)": "மாலை 4:00 – 6:00 (பால் கறப்பதைப் பார்க்கலாம்)",
  "Number of visitors": "வருபவர்களின் எண்ணிக்கை",
  "1 person": "1 நபர்",
  "2 people": "2 நபர்கள்",
  "3–5 people": "3–5 நபர்கள்",
  "6–10 people": "6–10 நபர்கள்",
  "School / group (10+)": "பள்ளி / குழு (10+)",
  "Book my visit": "என் வருகையை முன்பதிவு செய்",
  "Visits are free. Closed on Mondays.": "வருகை இலவசம். திங்கட்கிழமை விடுமுறை.",
  "Please choose a date.": "தேதியைத் தேர்ந்தெடுக்கவும்.",
  "Sorry, farm visits are closed on Mondays. Please choose another day.": "மன்னிக்கவும், திங்கட்கிழமை பண்ணை வருகை இல்லை. வேறு நாளைத் தேர்ந்தெடுக்கவும்.",
  "Come visit us!": "எங்களைப் பார்க்க வாருங்கள்!",

  /* ---- reviews ---- */
  "Honest words from the families we serve.": "நாங்கள் சேவை செய்யும் குடும்பங்களின் நேர்மையான வார்த்தைகள்.",
  "Write a review": "கருத்து எழுதுங்கள்",
  "Your rating": "உங்கள் மதிப்பீடு",
  "1 star": "1 நட்சத்திரம்", "2 stars": "2 நட்சத்திரங்கள்", "3 stars": "3 நட்சத்திரங்கள்", "4 stars": "4 நட்சத்திரங்கள்", "5 stars": "5 நட்சத்திரங்கள்",
  "Your review": "உங்கள் கருத்து",
  "How was the milk? How was the delivery?": "பால் எப்படி இருந்தது? டெலிவரி எப்படி இருந்தது?",
  "Post review": "கருத்தைப் பதிவிடு",
  "No reviews yet.": "இன்னும் கருத்துகள் இல்லை.",
  "Tried our milk? Be the first to share your experience!": "எங்கள் பாலைச் சுவைத்தீர்களா? உங்கள் அனுபவத்தை முதலில் பகிருங்கள்!",
  "Please choose a star rating.": "நட்சத்திர மதிப்பீட்டைத் தேர்ந்தெடுக்கவும்.",
  "Please write a few words (at least 10 characters).": "சில வார்த்தைகள் எழுதுங்கள் (குறைந்தது 10 எழுத்துகள்).",
  "Thank you for your review! 🙏": "உங்கள் கருத்துக்கு நன்றி! 🙏",

  /* ---- sign-in pop-up & common messages ---- */
  "Close": "மூடு",
  "Skip": "தவிர்",
  "Abi Farms logo animation": "அபி ஃபார்ம்ஸ் லோகோ அனிமேஷன்",
  "Welcome to Abi Farms": "அபி ஃபார்ம்ஸுக்கு வரவேற்கிறோம்",
  "Sign in once with your phone number so we can deliver to you quickly.": "விரைவாக டெலிவரி செய்ய, உங்கள் கைபேசி எண்ணுடன் ஒருமுறை உள்நுழையுங்கள்.",
  "e.g. Priya": "எ.கா. பிரியா",
  "Primary home address": "வீட்டு முகவரி",
  "House no, street, area, town": "வீட்டு எண், தெரு, பகுதி, ஊர்",
  "Sign in & continue": "உள்நுழைந்து தொடரவும்",
  "Sign out": "வெளியேறு",
  "Signed out.": "வெளியேறினீர்கள்.",
  "Please enter your name.": "உங்கள் பெயரை உள்ளிடவும்.",
  "Please enter a valid 10-digit mobile number.": "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",
  "Please enter your full address.": "உங்கள் முழு முகவரியை உள்ளிடவும்.",
  "Unfortunately our milk for today has been sold out. We hope to serve you tomorrow!": "மன்னிக்கவும், இன்றைய பால் முழுவதும் விற்றுத் தீர்ந்துவிட்டது. நாளை உங்களுக்குச் சேவை செய்ய காத்திருக்கிறோம்!",
  "Unfortunately our milk for today has been sold out. We hope to serve you tomorrow! 🐄": "மன்னிக்கவும், இன்றைய பால் முழுவதும் விற்றுத் தீர்ந்துவிட்டது. நாளை உங்களுக்குச் சேவை செய்ய காத்திருக்கிறோம்! 🐄"
};

/* sentences that contain numbers or names: [English, Tamil] */
const TA_T = {
  milkOnly:     ["Only {n} L of milk is left for today.", "இன்று {n} லிட்டர் பால் மட்டுமே மீதம் உள்ளது."],
  seempalOnly:  ["Sorry! Only {n} Seempal portions left today.", "மன்னிக்கவும்! இன்று {n} சீம்பால் பங்குகள் மட்டுமே உள்ளன."],
  added:        ["Added to cart: {name}", "கூடையில் சேர்க்கப்பட்டது: {name}"],
  hi:           ["Hi, {name}", "வணக்கம், {name}"],
  welcome:      ["Signed in. Welcome, {name}!", "உள்நுழைந்தீர்கள். வருக, {name}!"],
  stockLeft:    ["<strong>{left} L</strong> of {total} L fresh milk left today", "இன்றைய {total} லிட்டரில் <strong>{left} லி</strong> புதிய பால் மீதம் உள்ளது"],
  portionsLeft: ["Only <strong>{n}</strong> portions left today", "இன்று <strong>{n}</strong> பங்குகள் மட்டுமே உள்ளன"],
  freeMore:     ["Add {amt} more for free delivery", "இலவச டெலிவரிக்கு இன்னும் {amt} சேர்க்கவும்"],
  pinned:       ["Location pinned ({ll})", "இடம் குறியிடப்பட்டது ({ll})"],
  stockChanged: ["Sorry, milk stock changed — only {n} L left today. Please reduce the quantity.", "மன்னிக்கவும், பால் இருப்பு மாறிவிட்டது — இன்று {n} லி மட்டுமே உள்ளது. அளவைக் குறைக்கவும்."],
  mins:         ["{n} min", "{n} நிமி"],
  onWay:        ["is on the way — {n} min away", "வந்துகொண்டிருக்கிறார் — இன்னும் {n} நிமிடம்"],
  visitDone:    ["Thank you, <strong>{name}</strong>! Your visit for <strong>{people}</strong> on <strong>{date}</strong> ({slot}) is requested. We will call you on {phone} to confirm.",
                 "நன்றி, <strong>{name}</strong>! <strong>{date}</strong> அன்று ({slot}) <strong>{people}</strong> வருகைக்கான கோரிக்கை பெறப்பட்டது. உறுதிசெய்ய {phone} எண்ணில் அழைப்போம்."],
  reviews:      ["{n} reviews", "{n} கருத்துகள்"],
  review1:      ["{n} review", "{n} கருத்து"]
};

const UNITS_TA = { L: "லி", kg: "கிலோ", g: "கி", jar: "ஜாடி", pack: "பாக்கெட்", portion: "பங்கு", bottle: "பாட்டில்", load: "லோடு" };

/* t("English") → Tamil when Tamil is chosen */
function t(s) { return LANG === "ta" && TA[s] ? TA[s] : s; }
/* tf("key", {n: 5}) → filled-in sentence in the chosen language */
function tf(key, vars) {
  let s = TA_T[key][LANG === "ta" ? 1 : 0];
  for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
  return s;
}
/* unit names, e.g. tUnit("jar", 2) → "jars" / "ஜாடி" */
function tUnit(u, qty = 1) {
  if (LANG === "ta") return UNITS_TA[u] || u;
  return ["jar", "pack", "portion", "bottle", "load"].includes(u) && qty > 1 ? u + "s" : u;
}
function pName(p) { return t(p.name); }

/* translate all fixed text on the page (and anything added later) */
function translateTree(root) {
  if (LANG !== "ta" || !root) return;
  if (root.nodeType === 3) { translateText(root); return; }
  if (root.nodeType !== 1) return;
  if (/^(SCRIPT|STYLE)$/.test(root.tagName)) return;
  ["placeholder", "aria-label", "alt", "title"].forEach(a => {
    const v = root.getAttribute && root.getAttribute(a);
    if (v && TA[v.trim()]) root.setAttribute(a, TA[v.trim()]);
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = walker.nextNode())) {
    if (n.nodeType === 3) { if (!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName)) translateText(n); }
    else {
      if (/^(SCRIPT|STYLE)$/.test(n.tagName)) continue;
      ["placeholder", "aria-label", "alt", "title"].forEach(a => {
        const v = n.getAttribute(a);
        if (v && TA[v.trim()]) n.setAttribute(a, TA[v.trim()]);
      });
    }
  }
}
function translateText(node) {
  if (node.parentElement && node.parentElement.closest("[data-notr]")) return;
  const raw = node.nodeValue, key = raw.replace(/\s+/g, " ").trim();
  if (key && TA[key]) {
    const lead = raw.match(/^\s*/)[0] ? " " : "", trail = raw.match(/\s*$/)[0] ? " " : "";
    node.nodeValue = lead + TA[key] + trail;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // language button: shows the OTHER language
  const btn = document.getElementById("langBtn");
  if (btn) {
    btn.textContent = LANG === "ta" ? "English" : "தமிழ்";
    btn.addEventListener("click", () => {
      try { localStorage.setItem("vf_lang", LANG === "ta" ? "en" : "ta"); } catch (e) { }
      location.reload();
    });
  }
  if (LANG !== "ta") return;
  document.title = t(document.title);
  translateTree(document.body);
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(translateTree)))
    .observe(document.body, { childList: true, subtree: true });
});
