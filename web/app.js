const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BANK={
"رياضيات":[
["ما ناتج 7 × 8؟",["54","56","64","48"],1,"7×8=56"],
["ما قيمة 15% من 200؟",["20","25","30","35"],2,"200×15÷100=30"],
["إذا كان س+5=12 فما قيمة س؟",["5","6","7","8"],2,"س=12-5=7"],
["ما مساحة مربع طول ضلعه 6 سم؟",["12","24","36","42"],2,"المساحة=الضلع×نفسه=36 سم²"],
["ما العدد الأولي من الأعداد التالية؟",["9","15","17","21"],2,"17 لا يقبل القسمة إلا على 1 ونفسه"],
["ما ناتج 3² + 4²؟",["25","14","49","7"],0,"9+16=25"],
["كم عدد أضلاع السداسي؟",["5","6","7","8"],1,"السداسي له 6 أضلاع"],
["ما الجذر التربيعي لـ81؟",["7","8","9","11"],2,"9×9=81"],
["إذا اشتريت 3 أقلام بـ12 جنيهًا، فما ثمن القلم؟",["3","4","5","6"],1,"12÷3=4 جنيهات"],
["ما محيط مستطيل طوله 10 وعرضه 4؟",["14","28","40","20"],1,"المحيط=2×(10+4)=28"]],
"عربي":[
["ما إعراب «العلم» في «العلمُ نورٌ»؟",["خبر","مبتدأ مرفوع","فاعل","مفعول به"],1,"العلم مبتدأ مرفوع بالضمة"],
["ما جمع كلمة «كتاب»؟",["كتابات","كتب","كاتبون","مكتبات"],1,"جمع كتاب: كتب"],
["ما ضد كلمة «سعيد»؟",["فرح","حزين","نشيط","هادئ"],1,"ضد سعيد: حزين"],
["أي كلمة فعل ماضٍ؟",["يكتب","اكتب","كتب","كاتب"],2,"كتب فعل ماضٍ"],
["ما نوع الجملة «الجو جميل»؟",["فعلية","اسمية","استفهامية","أمرية"],1,"تبدأ باسم فهي اسمية"],
["ما مرادف «شجاع»؟",["جبان","باسل","ضعيف","خائف"],1,"مرادف شجاع: باسل"],
["أين الفاعل في «كتب الطالب الدرس»؟",["الدرس","كتب","الطالب","لا يوجد"],2,"الطالب هو من قام بالفعل"],
["ما علامة رفع المثنى؟",["الضمة","الألف","الواو","الياء"],1,"المثنى يرفع بالألف"],
["ما مفرد «أقلام»؟",["قلم","قلامة","مقلمة","قليم"],0,"مفرد أقلام: قلم"],
["أي أداة للاستفهام عن المكان؟",["متى","أين","كيف","لماذا"],1,"أين للسؤال عن المكان"]],
"إنجليزي":[
["What is the past tense of 'go'? ",["goed","went","gone to","goes"],1,"go → went"],
["Choose: She ___ to school every day.",["go","goes","going","gone"],1,"مع she نستخدم goes"],
["What does 'library' mean?",["مدرسة","مكتبة","حديقة","مستشفى"],1,"library = مكتبة"],
["Plural of 'child' is:",["childs","childes","children","childrens"],2,"child → children"],
["Choose: I have ___ apple.",["a","an","the a","some a"],1,"قبل صوت متحرك نستخدم an"],
["Opposite of 'hot' is:",["warm","cold","big","fast"],1,"hot عكسها cold"],
["What is 'yesterday'?",["غدًا","اليوم","أمس","دائمًا"],2,"yesterday = أمس"],
["Choose: They ___ playing football now.",["is","am","are","be"],2,"مع they نستخدم are"],
["'Quickly' is an:",["noun","verb","adjective","adverb"],3,"quickly ظرف (adverb)"],
["Translate: 'كتابي'",["my book","your book","his book","our book"],0,"my book = كتابي"]],
"علوم":[
["ما وحدة قياس القوة؟",["الجول","النيوتن","الواط","الأمبير"],1,"القوة تقاس بالنيوتن"],
["أي كوكب أقرب إلى الشمس؟",["الزهرة","الأرض","عطارد","المريخ"],2,"عطارد أقرب كوكب للشمس"],
["ما الغاز الذي نتنفسه للبقاء؟",["ثاني أكسيد الكربون","الأكسجين","النيتروجين","الهيدروجين"],1,"نحتاج الأكسجين للتنفس"],
["كم عدد عظام جسم الإنسان البالغ تقريبًا؟",["106","206","306","406"],1,"206 عظمة"],
["ما مصدر الطاقة الرئيسي للأرض؟",["القمر","الرياح","الشمس","البحار"],2,"الشمس مصدر الطاقة الرئيسي"],
["عند أي درجة يغلي الماء عند سطح البحر؟",["90°","100°","110°","80°"],1,"يغلي عند 100 درجة مئوية"],
["أي عضو يضخ الدم في الجسم؟",["الكبد","الرئة","القلب","المعدة"],2,"القلب يضخ الدم"],
["ما رمز الماء الكيميائي؟",["CO2","H2O","O2","NaCl"],1,"H2O"],
["أي حالة للمادة لها حجم ثابت وشكل متغير؟",["الصلبة","السائلة","الغازية","البلازما"],1,"السائل حجمه ثابت وشكله حسب الوعاء"],
["ما القوة التي تجذب الأجسام نحو الأرض؟",["الاحتكاك","المغناطيسية","الجاذبية","الدفع"],2,"الجاذبية الأرضية"]],
"تاريخ":[
["من بنى الهرم الأكبر في الجيزة؟",["خفرع","خوفو","منقرع","رمسيس الثاني"],1,"الهرم الأكبر بناه الملك خوفو"],
["في أي عام قامت ثورة 1919 في مصر؟",["1882","1919","1952","1973"],1,"ثورة 1919 بقيادة سعد زغلول"],
["من أول رئيس لجمهورية مصر؟",["جمال عبد الناصر","محمد نجيب","أنور السادات","حسني مبارك"],1,"محمد نجيب أول رئيس"],
["متى عبرت القوات المصرية قناة السويس؟",["5 يونيو 1967","6 أكتوبر 1973","23 يوليو 1952","25 يناير 2011"],1,"حرب أكتوبر 1973"],
["أين تقع مدينة طيبة القديمة؟",["الجيزة","الأقصر","الإسكندرية","أسوان"],1,"طيبة هي الأقصر حاليًا"],
["من قائد معركة عين جالوت؟",["صلاح الدين","الظاهر بيبرس","عمرو بن العاص","قطز وبيبرس"],3,"قطز وبيبرس ضد المغول 1260م"],
["متى افتُتحت قناة السويس؟",["1869","1882","1914","1956"],0,"افتتحت عام 1869"],
["من مؤسس مدينة القاهرة؟",["عمرو بن العاص","جوهر الصقلي","صلاح الدين","محمد علي"],1,"جوهر الصقلي عام 969م"],
["ما أقدم حضارات العراق؟",["الآشورية","السومرية","البابلية","الكلدانية"],1,"السومريون أقدم حضارة بالعراق"],
["من حرّر القدس في معركة حطين؟",["عمر بن الخطاب","صلاح الدين الأيوبي","خالد بن الوليد","الظاهر بيبرس"],1,"صلاح الدين عام 1187م"]],
"برمجة":[
["ماذا تعني HTML؟",["لغة برمجة","لغة ترميز لبناء صفحات الويب","قاعدة بيانات","نظام تشغيل"],1,"HTML لغة ترميز لهيكل الصفحات"],
["أي رمز يستخدم للتعليق في بايثون؟",["//","#","/*","--"],1,"التعليق في بايثون يبدأ بـ #"],
["ما ناتج 2 ** 3 في بايثون؟",["6","8","9","5"],1,"2 أس 3 = 8"],
["أي كلمة تعرّف دالة في جافاسكريبت؟",["def","function","fun","method"],1,"function لتعريف الدالة"],
["ما اختصار CSS؟",["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Colorful Style Sheets"],1,"Cascading Style Sheets"],
["أي نوع بيانات يخزن true/false؟",["string","number","boolean","array"],2,"boolean للقيم المنطقية"],
["ماذا يفعل console.log؟",["يحفظ ملفًا","يطبع في وحدة التحكم","يغلق المتصفح","يرسل إيميل"],1,"يطبع رسالة للتجربة والتصحيح"],
["أي وسم لإنشاء رابط في HTML؟",["<link>","<a>","<href>","<url>"],1,"وسم <a> للروابط"],
["ما أول عنصر في مصفوفة فهرسها يبدأ من؟",["1","0","-1","يعتمد"],1,"الفهرسة تبدأ من صفر"],
["أي أداة لحفظ نسخ الكود وتتبع تغييراته؟",["Docker","Git","Figma","Excel"],1,"Git لتتبع نسخ الكود"]]
};
const LESSONS={
"رياضيات":{"النسب المئوية":"النسبة المئوية تعني «من كل 100».\n• لحساب س% من عدد: العدد × س ÷ 100.\n• مثال: 20% من 150 = 150×20÷100 = 30.\n• للخصم: اطرح قيمة الخصم من السعر الأصلي.\nتدريب: احسب 10% من 80 ثم 25% من 64.",
"المعادلات الخطية":"المعادلة الخطية فيها مجهول واحد بأس 1.\n• انقل الأعداد لطرف والمجاهيل لطرف مع تغيير الإشارة.\n• مثال: س+7=15 ← س=15-7=8.\n• تحقق بالتعويض في المعادلة الأصلية.\nتدريب: حل 2س=18 و س-4=9."},
"عربي":{"المبتدأ والخبر":"الجملة الاسمية تبدأ باسم.\n• المبتدأ: الاسم الذي نبدأ به، مرفوع.\n• الخبر: ما يخبرنا عن المبتدأ، مرفوع.\n• مثال: «العلمُ نورٌ» العلم مبتدأ ونور خبر.\nتدريب: حدد المبتدأ والخبر في «الجوُّ جميلٌ».",
"الفاعل":"الفاعل اسم مرفوع يدل على من قام بالفعل.\n• اسأل: من الذي فعل؟\n• مثال: «كتب الطالبُ الدرس» الفاعل: الطالب.\nتدريب: حدد الفاعل في «شرب القطُّ اللبن»."},
"إنجليزي":{"Present Simple":"نستخدمه للعادات والحقائق.\n• مع I/you/we/they: الفعل كما هو. I play.\n• مع he/she/it: نضيف s. She plays.\n• كلمات دالة: every day, always, usually.\nتدريب: حوّل: He (go) to school daily.",
"Past Simple":"نستخدمه لحدث انتهى في الماضي.\n• أفعال منتظمة تنتهي بـ ed: played, watched.\n• أفعال شاذة: go→went, see→saw.\n• كلمات دالة: yesterday, last week.\nتدريب: ضع الفعل في الماضي: I (visit) Cairo yesterday."},
"علوم":{"القوة والحركة":"القوة دفع أو شد يقاس بالنيوتن.\n• القوة تغيّر سرعة الجسم أو اتجاهه.\n• الاحتكاك قوة تعاكس الحركة.\n• الجاذبية تجذب الأجسام نحو الأرض.\nتدريب: اذكر مثالين لقوة دفع وقوة شد.",
"حالات المادة":"للمادة ثلاث حالات رئيسية:\n• صلبة: شكل وحجم ثابتان.\n• سائلة: حجم ثابت وشكل حسب الوعاء.\n• غازية: شكل وحجم متغيران.\n• التسخين يحوّل الصلب لسائل ثم لغاز.\nتدريب: ماذا يحدث للثلج عند تسخينه؟"},
"تاريخ":{"حضارة مصر القديمة":"قامت الحضارة المصرية على ضفاف النيل منذ آلاف السنين.\n• بنى المصريون الأهرامات والمعابد.\n• اخترعوا الكتابة الهيروغليفية.\n• اشتهروا بالطب والفلك والهندسة.\nتدريب: اذكر ثلاثة إنجازات للمصريين القدماء.",
"ثورة 1919":"قامت ثورة 1919 ضد الاحتلال البريطاني.\n• قادها سعد زغلول وحزب الوفد.\n• شارك فيها كل فئات الشعب.\n• أدت لاستقلال مصر جزئيًا عام 1922.\nتدريب: ما أسباب قيام ثورة 1919؟"},
"برمجة":{"المتغيرات":"المتغير مكان في الذاكرة نخزن فيه قيمة باسم.\n• في جافاسكريبت: let age = 20;\n• في بايثون: age = 20\n• يمكن تغيير قيمته أثناء تشغيل البرنامج.\nتدريب: عرّف متغيرًا لاسمك واطبعه.",
"الحلقات":"الحلقة تكرر تنفيذ كود عدة مرات.\n• for: عندما نعرف عدد التكرارات.\n• while: عندما يعتمد التكرار على شرط.\n• مثال بايثون: for i in range(5): print(i)\nتدريب: اطبع الأعداد من 1 إلى 10 بحلقة."}
};
const $=id=>document.getElementById(id);
const subs=Object.keys(BANK);
["s-sub","l-sub","q-sub","f-sub"].forEach(id=>{$(id).innerHTML=subs.map(s=>`<option>${esc(s)}</option>`).join("")});
function fillTopics(){$("l-topic").innerHTML=Object.keys(LESSONS[$("l-sub").value]).map(t=>`<option>${esc(t)}</option>`).join("")}
$("l-sub").onchange=fillTopics;fillTopics();
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
 document.querySelectorAll("#tabs button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
 document.querySelectorAll("main section").forEach(s=>s.classList.remove("on"));$(b.dataset.t).classList.add("on");
});
async function ai(prompt){
 const key=localStorage.getItem("mzakeraty_key");if(!key)return null;
 const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",
  headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
  body:JSON.stringify({model:"gpt-4o-mini",messages:[
   {role:"system",content:"أنت مدرس عربي صبور. اشرح خطوة بخطوة ببساطة وبأمثلة، واختم بسؤال تدريبي صغير."},
   {role:"user",content:prompt}]})});
 if(!r.ok)throw new Error("API "+r.status);
 const d=await r.json();const c=d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content;
 if(!c)throw new Error('رد غير متوقع من API');return c;
}
// Safe arithmetic parser (+ - * / ** parentheses) — no eval/Function, works under CSP
function calcExpr(src){
 const toks=src.match(/\d+(?:\.\d+)?|\*\*|[-+*/()]/g);if(!toks)return null;
 let i=0;const peek=()=>toks[i];
 function parseExpr(){let v=parseTerm();while(peek()==="+"||peek()==="-"){const op=toks[i++];const r=parseTerm();v=op==="+"?v+r:v-r}return v}
 function parseTerm(){let v=parseFactor();while(peek()==="*"||peek()==="/"){const op=toks[i++];const r=parseFactor();v=op==="*"?v*r:v/r}return v}
 function parseFactor(){let v=parseUnary();if(peek()==="**"){i++;v=Math.pow(v,parseFactor())}return v}
 function parseUnary(){if(peek()==="-"){i++;return -parseUnary()}if(peek()==="+"){i++;return parseUnary()}return parseAtom()}
 function parseAtom(){const t=toks[i++];if(t==="("){const v=parseExpr();if(toks[i++]!==")")throw 0;return v}
  const n=Number(t);if(t===undefined||isNaN(n))throw 0;return n}
 try{const v=parseExpr();return i===toks.length?v:null}catch(e){return null}
}
function mathSolve(q){
 const pct=q.match(/(\d+(?:\.\d+)?)\s*%\s*من\s*(\d+(?:\.\d+)?)/);
 if(pct){const p=+pct[1],n=+pct[2];return `خطوة 1: النسبة المئوية تعني ${p} من كل 100.\nخطوة 2: نحسب ${n} × ${p} ÷ 100.\nخطوة 3: الناتج = ${n*p/100}.\nإذن ${p}% من ${n} تساوي ${n*p/100}.`}
 const expr=q.replace(/[^\d+\-*/(). ]/g,"").trim();
 if(/^[\d+\-*/(). ]+$/.test(expr)&&/\d\s*[-+*/]\s*\d/.test(expr)){
  const v=calcExpr(expr);
  if(typeof v==="number"&&isFinite(v))return `خطوة 1: نرتب العمليات: الأقواس أولًا، ثم الضرب والقسمة، ثم الجمع والطرح.\nخطوة 2: نحسب ${expr}.\nالناتج = ${Math.round(v*10000)/10000}.`
 }
 const eq=q.match(/س\s*([+\-])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/);
 if(eq){const a=+eq[2],b=+eq[3],x=eq[1]==="+"?b-a:b+a;
  return `خطوة 1: ننقل ${a} للطرف الآخر مع تغيير الإشارة.\nخطوة 2: س = ${eq[1]==="+"?b+" - "+a:b+" + "+a}.\nخطوة 3: س = ${x}.\nتحقق بالتعويض في المعادلة الأصلية.`}
 return null;
}
async function solve(){
 const q=$("s-q").value.trim(),sub=$("s-sub").value,lvl=$("s-lvl").value,out=$("s-out");
 if(!q){out.textContent="اكتب السؤال الأول.";return}
 out.textContent="جاري الحل...";
 try{const a=await ai(`المادة: ${sub}، المستوى: ${lvl}. حل السؤال التالي خطوة بخطوة: ${q}`);
  if(a){out.textContent=a+"\n\n(تم الحل بمفتاح OpenAI الخاص بك)";return}}catch(e){out.textContent="تعذر استخدام المفتاح ("+e.message+")، هنحل بالقوالب المدمجة:\n\n"}
 const m=sub==="رياضيات"?mathSolve(q):null;
 if(m){out.textContent+=m;return}
 const bank=BANK[sub].find(x=>q.includes(x[0].replace(/[؟?]/g,"").slice(0,12)));
 if(bank){out.textContent+=`الإجابة الصحيحة: ${bank[1][bank[2]]}\nالشرح: ${bank[3]}`;return}
 const topics=Object.keys(LESSONS[sub]).join("، ");
 out.textContent+=`ده قالب حل لمادة ${sub} (${lvl}):\nخطوة 1: اقرأ السؤال وحدد المطلوب بالضبط.\nخطوة 2: افتكر القاعدة أو الدرس المرتبط به (${topics}).\nخطوة 3: طبّق القاعدة على معطيات السؤال واحدة واحدة.\nخطوة 4: راجع إجابتك وتأكد إنها منطقية.\n\nملحوظة بصراحة: الحل التفصيلي لأي سؤال حر محتاج ذكاء اصطناعي حقيقي؛ حط مفتاح OpenAI بتاعك في الإعدادات وهنحل أي سؤال فورًا. وفي الرياضيات جرّب صيغ زي «15% من 200» أو معادلة «س+5=12» أو عملية حسابية.`;
}
async function lesson(){
 const sub=$("l-sub").value,topic=$("l-topic").value,out=$("l-out");
 out.textContent="جاري الشرح...";
 try{const a=await ai(`اشرح درس «${topic}» في مادة ${sub} بأمثلة وتدريب في النهاية.`);
  if(a){out.textContent=a+"\n\n(تم الشرح بمفتاح OpenAI الخاص بك)";return}}catch(e){}
 out.textContent=topic+"\n\n"+LESSONS[sub][topic];
}
let quizQs=[];
function shuffle(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
function startQuiz(){
 const sub=$("q-sub").value,n=+$("q-n").value;
 quizQs=shuffle([...BANK[sub]]).slice(0,Math.min(n,BANK[sub].length));
 $("q-box").innerHTML=quizQs.map((x,i)=>`<div class="q"><b>${i+1}. ${esc(x[0])}</b>`+
  x[1].map((o,j)=>`<label><input type="radio" name="qq${i}" value="${j}"> ${esc(o)}</label>`).join("")+
  `<div id="qr${i}"></div></div>`).join("");
 $("q-grade").classList.remove("hidden");$("q-out").textContent="";
}
function grade(){
 let score=0;
 quizQs.forEach((x,i)=>{
  const sel=document.querySelector(`input[name=qq${i}]:checked`);
  const good=sel&&+sel.value===x[2];if(good)score++;
  $("qr"+i).innerHTML=good?`<span class="ok">صح ✓</span> ${esc(x[3])}`
   :`<span class="no">غلط ✗</span> الإجابة الصحيحة: ${esc(x[1][x[2]])}. ${esc(x[3])}`;
 });
 $("q-out").textContent=`نتيجتك: ${score} من ${quizQs.length} (${Math.round(score/quizQs.length*100)}%). `+
  (score===quizQs.length?"ممتاز! جرّب مادة تانية.":score>=quizQs.length/2?"كويس، راجع الغلطات وجرّب تاني.":"راجع الدرس من قسم شرح درس وبعدين عيد الاختبار.");
}
let flashIdx=0,flashBack=false;
function showFlash(){
 const sub=$("f-sub").value,x=BANK[sub][flashIdx%BANK[sub].length];
 $("f-card").textContent=flashBack?("الإجابة: "+x[1][x[2]]+"\n"+x[3]):x[0];
}
function flip(){flashBack=!flashBack;showFlash()}
$("f-card").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
function nextFlash(){flashIdx++;flashBack=false;showFlash()}
$("f-sub").onchange=()=>{flashIdx=0;flashBack=false;showFlash()};showFlash();
function plan(){
 const days=+$("p-days").value,hours=+$("p-hours").value;
 const list=$("p-subs").value.split(/[،,]/).map(s=>s.trim()).filter(Boolean);
 if(!list.length){$("p-out").innerHTML='<div class="out">اكتب المواد الأول.</div>';return}
 const names=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];
 const sessions=Math.max(2,Math.round(hours/1.5));
 let html="<table><tr><th>اليوم</th><th>الجلسات</th></tr>";
 for(let d=0;d<days;d++){
  const cells=[];
  for(let s=0;s<sessions;s++)cells.push(esc(list[(d*sessions+s)%list.length]));
  html+=`<tr><td>${names[d]}</td><td>${cells.join(" ← ")}</td></tr>`;
 }
 html+="</table><div class='out'>قاعدة كل جلسة: أول 10 دقائق تسميع من غير ما تبص، ثم درس جديد، وآخر نص ساعة حل أسئلة. اكتب غلطاتك في كراسة أخطاء وراجعها آخر الأسبوع. خذ راحة 10 دقائق بين كل جلسة والتانية.</div>";
 $("p-out").innerHTML=html;
}
function saveKey(){
 const k=$("api-key").value.trim();
 if(!k){$("k-out").textContent="حط المفتاح الأول.";return}
 if(k.length<20||/\s/.test(k)){$("k-out").textContent="ده مش شكله مفتاح OpenAI صحيح (قصير أو فيه مسافات). انسخه كامل من حسابك وحطه تاني.";return}
 localStorage.setItem("mzakeraty_key",k);$("api-key").value="";
 $("k-out").textContent="اتحفظ المفتاح في متصفحك بس. دلوقتي حل السؤال وشرح الدرس هيستخدموا GPT الحقيقي.";
}
function clearKey(){localStorage.removeItem("mzakeraty_key");$("k-out").textContent="اتمسح المفتاح. رجعنا للقوالب وبنك الأسئلة المدمج."}
if(localStorage.getItem("mzakeraty_key"))$("k-out").textContent="فيه مفتاح محفوظ في متصفحك، الحل والشرح بيستخدموا GPT.";
// Event bindings (no inline handlers — strict CSP)
document.querySelector('[data-action="solve"]').addEventListener("click",solve);
document.querySelector('[data-action="lesson"]').addEventListener("click",lesson);
document.querySelector('[data-action="startQuiz"]').addEventListener("click",startQuiz);
document.querySelector('[data-action="grade"]').addEventListener("click",grade);
$("f-card").addEventListener("click",flip);
document.querySelector('[data-action="nextFlash"]').addEventListener("click",nextFlash);
document.querySelector('[data-action="plan"]').addEventListener("click",plan);
document.querySelector('[data-action="saveKey"]').addEventListener("click",saveKey);
document.querySelector('[data-action="clearKey"]').addEventListener("click",clearKey);

