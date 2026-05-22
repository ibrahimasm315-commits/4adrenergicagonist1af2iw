const funnyMessages = [
  "🔥 عاش يا دكتور المستقبل!", "😂 السؤال اتخض من الإجابة!", "💪 جامد يا أسطورة!", "🚀 طالع صاروخ!",
  "😎 إجابة من الآخر!", "🧠 المخ شغال Sympathetic!", "🎯 جبتها في الجون!", "👑 ملك الفارما!",
  "🤣 السؤال قال كفاية!", "⚡ إجابة أدرينالين!", "🥳 ممتاز يا نجم!", "🐐 GOAT رسمي!",
  "💯 فل الفل!", "🕺 العب يا فنان!", "🎉 كمل كده!", "😄 دماغك منورة!",
  "🔥 إجابة سخنة!", "😂 الدكتور هيصقفلك!", "💪 برافو يا بطل!", "🚀 عديت السؤال طيران!",
  "😎 ثقة جامدة!", "🧠 فارما برنس!", "🎯 في النص بالظبط!", "👑 قائد الكويز!",
  "🤣 السؤال استسلم!", "⚡ سريع وصحيح!", "🥳 حلو جدًا!", "🐐 أسطورة المادة!",
  "💯 عشرة على عشرة!", "🕺 كده تمام!", "🎉 ممتاز جدًا!", "😄 السؤال اتعلم منك!",
  "🔥 نار يا كبير!", "😂 حل عالمي!", "💪 استمر يا وحش!", "🚀 قربت تقفلها!",
  "😎 أنت جامد رسمي!", "🧠 تشغيل مخ احترافي!", "🎯 Perfect shot!", "👑 ملك الاختيارات!",
  "🤣 السؤال خد أجازة!", "⚡ أداء سريع!", "🥳 يا بخت اللجنة!", "🐐 أسطوري كالعادة!",
  "💯 إجابة مضمونة!", "🕺 العب غيرها!", "🎉 آخر حلاوة!", "😄 مخك عامل شغل!",
  "🔥 مستوى نار!", "😂 ده مش حل ده فن!", "💪 اجمد من كده مفيش!", "🚀 طيران يا نجم!",
  "😎 Confidence عالي!", "🧠 Receptors تحت السيطرة!", "🎯 لقطة عالمية!", "👑 نجم النجوم!",
  "🤣 السؤال بيقول كفاية!", "⚡ إجابة كهربائية!", "🥳 حلاوة يا باشا!", "🐐 قفلنا السؤال!",
  "💯 تمام يا معلم!", "🕺 كمل بنفس الروح!", "🎉 ممتاز يا كينج!", "😄 دماغك لابسة بالطو!",
  "🔥 فارما على أصولها!", "😂 السؤال اتعالج خلاص!", "💪 أداء محترم!", "🚀 إجابة في السريع!",
  "😎 ثابت يا بطل!", "🧠 فاهم مش حافظ!", "🎯 ضربة معلم!", "👑 كبير المقام!",
  "🤣 السؤال محتاج جرعة هدوء!", "⚡ حل صاروخي!", "🥳 برافو جدًا!", "🐐 نجم السكشن!",
  "💯 كده الفاينل يطمن!", "🕺 تمام التمام!", "🎉 نهاية عظيمة!"
];

const questions = [
  {
    question: "1. Most postganglionic sympathetic fibers release:",
    arabic: "معظم الألياف السمبثاوية بعد العقدية تفرز:",
    options: ["Acetylcholine", "Histamine", "Norepinephrine", "Serotonin"],
    correct: 2,
    explanation: "لأن أغلب الألياف السمبثاوية بعد العقدية تفرز norepinephrine."
  },
  {
    question: "2. Adrenergic fibers release:",
    arabic: "الألياف الأدرينرجية تفرز:",
    options: ["Dopamine only", "Acetylcholine only", "Norepinephrine", "GABA"],
    correct: 2,
    explanation: "لأن adrenergic fibers تستخدم norepinephrine كناقل عصبي أساسي."
  },
  {
    question: "3. Adrenal medulla releases:",
    arabic: "نخاع الغدة الكظرية يفرز:",
    options: ["Acetylcholine only", "Epinephrine and norepinephrine", "Dopamine only", "Histamine only"],
    correct: 1,
    explanation: "لأن adrenal medulla يفرز epinephrine و norepinephrine."
  },
  {
    question: "4. Adrenergic receptors are divided into:",
    arabic: "تنقسم مستقبلات الأدرينرجك إلى:",
    options: ["Muscarinic and nicotinic", "α and β receptors", "CNS and PNS", "M1 and M2 only"],
    correct: 1,
    explanation: "لأن مستقبلات الأدرينرجك الأساسية هي alpha و beta."
  },
  {
    question: "5. α1 receptor stimulation causes:",
    arabic: "تنبيه مستقبلات ألفا 1 يسبب:",
    options: ["Bronchodilation", "Vasoconstriction", "Decreased blood pressure", "Increased GIT motility"],
    correct: 1,
    explanation: "لأن α1 يسبب انقباض الأوعية الدموية vasoconstriction."
  },
  {
    question: "6. α1 receptors cause contraction of:",
    arabic: "مستقبلات ألفا 1 تسبب انقباض:",
    options: ["Bronchioles", "Dilator pupillae muscle", "Detrusor muscle", "Uterus"],
    correct: 1,
    explanation: "لأن α1 يسبب انقباض عضلة dilator pupillae مما يؤدي إلى اتساع الحدقة."
  },
  {
    question: "7. α2 receptors are mainly located on:",
    arabic: "توجد مستقبلات ألفا 2 غالبًا على:",
    options: ["Skeletal muscles", "Presynaptic nerve endings", "Liver cells only", "Bone marrow"],
    correct: 1,
    explanation: "لأن α2 غالبًا تكون presynaptic وتعمل كـ feedback receptor."
  },
  {
    question: "8. Stimulation of α2 receptors causes:",
    arabic: "تنبيه مستقبلات ألفا 2 يسبب:",
    options: ["Increased NE release", "Feedback inhibition of NE release", "Bronchodilation", "Increased insulin secretion"],
    correct: 1,
    explanation: "لأن α2 تقلل إفراز norepinephrine عن طريق feedback inhibition."
  },
  {
    question: "9. β1 receptor stimulation in the heart causes:",
    arabic: "تنبيه مستقبلات بيتا 1 في القلب يسبب:",
    options: ["Bradycardia", "Decreased contractility", "Increased heart rate", "Vasoconstriction"],
    correct: 2,
    explanation: "لأن β1 تزيد معدل ضربات القلب وقوة الانقباض."
  },
  {
    question: "10. β1 receptors in the kidney increase:",
    arabic: "مستقبلات بيتا 1 في الكلى تزيد:",
    options: ["Insulin secretion", "Renin release", "Gastric secretion", "Salivation"],
    correct: 1,
    explanation: "لأن β1 في الكلى تزيد إفراز الرينين."
  },
  {
    question: "11. β2 receptor stimulation causes:",
    arabic: "تنبيه مستقبلات بيتا 2 يسبب:",
    options: ["Bronchoconstriction", "Bronchodilation", "Miosis", "Vasoconstriction"],
    correct: 1,
    explanation: "لأن β2 ترخي العضلات الملساء في الشعب الهوائية فتسبب bronchodilation."
  },
  {
    question: "12. β2 receptors relax:",
    arabic: "مستقبلات بيتا 2 ترخي:",
    options: ["Urinary bladder sphincter", "Bronchial smooth muscle", "Dilator pupillae", "Cardiac muscle"],
    correct: 1,
    explanation: "لأن β2 تؤدي إلى ارتخاء bronchial smooth muscle."
  },
  {
    question: "13. β2 receptor stimulation causes:",
    arabic: "تنبيه مستقبلات بيتا 2 يسبب:",
    options: ["Vasoconstriction in skeletal muscles", "Vasodilation in skeletal muscle vessels", "Decreased glucose level", "Bradycardia"],
    correct: 1,
    explanation: "لأن β2 تسبب vasodilation في أوعية العضلات الهيكلية."
  },
  {
    question: "14. Sympathetic stimulation causes:",
    arabic: "تنبيه الجهاز السمبثاوي يسبب:",
    options: ["Decreased blood pressure", "Pupil constriction", "Increased heart rate", "Increased GIT motility"],
    correct: 2,
    explanation: "لأن التنبيه السمبثاوي يزيد معدل ضربات القلب."
  },
  {
    question: "15. Which is a catecholamine?",
    arabic: "أي مما يلي يعتبر كاتيكولامين؟",
    options: ["Phenylephrine", "Ephedrine", "Epinephrine", "Amphetamine"],
    correct: 2,
    explanation: "لأن epinephrine من catecholamines."
  },
  {
    question: "16. Which is a non-catecholamine?",
    arabic: "أي مما يلي يعتبر غير كاتيكولامين؟",
    options: ["Dopamine", "Isoproterenol", "Ephedrine", "Norepinephrine"],
    correct: 2,
    explanation: "لأن ephedrine من non-catecholamines."
  },
  {
    question: "17. Direct-acting adrenergic agonists:",
    arabic: "ناهضات الأدرينرجك المباشرة:",
    options: ["Release catecholamines indirectly", "Act directly on α or β receptors", "Block adrenergic receptors", "Inhibit MAO only"],
    correct: 1,
    explanation: "لأن direct-acting agonists تعمل مباشرة على مستقبلات alpha أو beta."
  },
  {
    question: "18. Amphetamine acts mainly by:",
    arabic: "يعمل الأمفيتامين أساسًا عن طريق:",
    options: ["Direct receptor stimulation only", "Releasing catecholamines from nerve endings", "Blocking β receptors", "Inhibiting acetylcholine"],
    correct: 1,
    explanation: "لأن amphetamine يعمل غالبًا بطريقة غير مباشرة عن طريق زيادة إفراز catecholamines."
  },
  {
    question: "19. Ephedrine acts by:",
    arabic: "يعمل الإيفيدرين عن طريق:",
    options: ["Direct mechanism only", "Indirect mechanism only", "Dual mechanism", "Blocking NE release"],
    correct: 2,
    explanation: "لأن ephedrine له تأثير مزدوج مباشر وغير مباشر."
  },
  {
    question: "20. Epinephrine interacts with:",
    arabic: "يتفاعل الإبينفرين مع:",
    options: ["α receptors only", "β receptors only", "Both α and β receptors", "Dopamine receptors only"],
    correct: 2,
    explanation: "لأن epinephrine ينبه مستقبلات alpha و beta."
  },
  {
    question: "21. Epinephrine is ineffective orally because of:",
    arabic: "الإبينفرين غير فعال بالفم بسبب:",
    options: ["Poor lipid solubility", "Rapid liver metabolism", "Kidney excretion only", "Slow absorption from muscles"],
    correct: 1,
    explanation: "لأنه يتكسر سريعًا في الكبد عند تناوله بالفم."
  },
  {
    question: "22. Preferred route for epinephrine is:",
    arabic: "الطريق المفضل لإعطاء الإبينفرين هو:",
    options: ["Oral", "Rectal", "Intramuscular", "Topical only"],
    correct: 2,
    explanation: "لأن الحقن العضلي هو الطريق المفضل خصوصًا في حالات الحساسية الشديدة."
  },
  {
    question: "23. In emergencies, epinephrine is given:",
    arabic: "في الطوارئ يعطى الإبينفرين:",
    options: ["Subcutaneously only", "Intravenously", "Rectally", "Orally"],
    correct: 1,
    explanation: "لأن الحالات الطارئة قد تحتاج إعطاء وريدي لتأثير سريع."
  },
  {
    question: "24. Epinephrine is drug of choice in:",
    arabic: "الإبينفرين هو الدواء المفضل في:",
    options: ["Hypertension", "Anaphylactic shock", "Diabetes mellitus", "Bradycardia only"],
    correct: 1,
    explanation: "لأنه يعالج anaphylactic shock عن طريق رفع الضغط وتوسيع الشعب وتقليل الوذمة."
  },
  {
    question: "25. Epinephrine with local anesthetics:",
    arabic: "استخدام الإبينفرين مع المخدرات الموضعية:",
    options: ["Increases anesthetic absorption", "Delays anesthetic absorption", "Causes hypotension", "Causes paralysis"],
    correct: 1,
    explanation: "لأنه يسبب vasoconstriction فيؤخر امتصاص المخدر ويطيل مفعوله."
  },
  {
    question: "26. Epinephrine is used in:",
    arabic: "يستخدم الإبينفرين في:",
    options: ["Cardiac arrest", "Peptic ulcer", "Renal failure only", "Liver cirrhosis"],
    correct: 0,
    explanation: "لأنه يستخدم في cardiac arrest كدواء إنعاش مهم."
  },
  {
    question: "27. Dipivefrin is used in:",
    arabic: "يستخدم Dipivefrin في:",
    options: ["Closed-angle glaucoma", "Open-angle glaucoma", "Cataract", "Otitis media"],
    correct: 1,
    explanation: "لأنه يستخدم في علاج open-angle glaucoma."
  },
  {
    question: "28. Norepinephrine mainly stimulates:",
    arabic: "النورإبينفرين ينبه أساسًا:",
    options: ["β2 receptors", "α receptors", "Muscarinic receptors", "Dopamine receptors only"],
    correct: 1,
    explanation: "لأنه يعمل بقوة على alpha receptors."
  },
  {
    question: "29. Norepinephrine causes:",
    arabic: "يسبب النورإبينفرين:",
    options: ["Vasodilation", "Intense vasoconstriction", "Bronchodilation only", "Hypotension"],
    correct: 1,
    explanation: "لأن تنبيه alpha يؤدي إلى vasoconstriction شديد."
  },
  {
    question: "30. Therapeutic use of norepinephrine:",
    arabic: "الاستخدام العلاجي للنورإبينفرين هو:",
    options: ["Asthma", "Shock", "Parkinsonism", "Epilepsy"],
    correct: 1,
    explanation: "لأنه يستخدم في حالات shock لرفع ضغط الدم."
  },
  {
    question: "31. Dopamine is:",
    arabic: "الدوبامين هو:",
    options: ["Immediate precursor of norepinephrine", "Acetylcholine metabolite", "Histamine derivative", "MAO inhibitor"],
    correct: 0,
    explanation: "لأن dopamine هو precursor مباشر لتكوين norepinephrine."
  },
  {
    question: "32. Low-dose dopamine stimulates:",
    arabic: "الجرعة المنخفضة من الدوبامين تنبه:",
    options: ["β1 receptors", "α1 receptors only", "Muscarinic receptors", "β2 receptors only"],
    correct: 0,
    explanation: "حسب السؤال، الجرعة المنخفضة تنبه β1 receptors."
  },
  {
    question: "33. High-dose dopamine causes:",
    arabic: "الجرعة العالية من الدوبامين تسبب:",
    options: ["Vasodilation only", "Vasoconstriction via α1 receptors", "Bradycardia", "Bronchospasm only"],
    correct: 1,
    explanation: "لأن الجرعات العالية تنبه α1 فتسبب vasoconstriction."
  },
  {
    question: "34. Dopamine is used in:",
    arabic: "يستخدم الدوبامين في:",
    options: ["Severe CHF", "Hyperthyroidism", "Glaucoma only", "Constipation"],
    correct: 0,
    explanation: "لأنه يستخدم في severe congestive heart failure وبعض حالات الصدمة."
  },
  {
    question: "35. Adverse effect of dopamine:",
    arabic: "من الآثار الجانبية للدوبامين:",
    options: ["Sedation", "Arrhythmias", "Dry mouth only", "Constipation only"],
    correct: 1,
    explanation: "لأن dopamine قد يسبب اضطرابات في ضربات القلب."
  },
  {
    question: "36. Isoproterenol stimulates:",
    arabic: "ينبه Isoproterenol:",
    options: ["α1 only", "β1 and β2 receptors", "α2 only", "Dopamine receptors only"],
    correct: 1,
    explanation: "لأنه nonselective beta agonist ينبه β1 و β2."
  },
  {
    question: "37. Isoproterenol may be used in:",
    arabic: "قد يستخدم Isoproterenol في:",
    options: ["Bradycardia", "Hypertension", "Peptic ulcer", "Urinary retention"],
    correct: 0,
    explanation: "لأنه يزيد معدل ضربات القلب لذلك قد يستخدم في bradycardia."
  },
  {
    question: "38. Dobutamine is a:",
    arabic: "Dobutamine هو:",
    options: ["β2 agonist", "β1 agonist", "α1 agonist", "Muscarinic agonist"],
    correct: 1,
    explanation: "لأنه selective β1 agonist."
  },
  {
    question: "39. Dobutamine increases:",
    arabic: "يزيد Dobutamine:",
    options: ["Cardiac output", "Gastric secretion", "Bronchial constriction", "Insulin release"],
    correct: 0,
    explanation: "لأنه ينبه β1 في القلب فيزيد قوة الانقباض و cardiac output."
  },
  {
    question: "40. Dobutamine should be used cautiously in:",
    arabic: "يجب استخدام Dobutamine بحذر في:",
    options: ["Asthma", "Atrial fibrillation", "Hypotension", "Diabetes only"],
    correct: 1,
    explanation: "لأنه قد يزيد اضطرابات النبض، لذلك يستخدم بحذر في atrial fibrillation."
  },
  {
    question: "41. Albuterol is:",
    arabic: "Albuterol هو:",
    options: ["Long-acting β1 agonist", "Short-acting β2 agonist", "α blocker", "Nonselective β blocker"],
    correct: 1,
    explanation: "لأنه short-acting β2 agonist."
  },
  {
    question: "42. Main use of albuterol:",
    arabic: "الاستخدام الأساسي لـ Albuterol:",
    options: ["Hypertension", "Bronchodilation in asthma", "Heart block", "Renal failure"],
    correct: 1,
    explanation: "لأنه يوسع الشعب الهوائية ويستخدم في الربو."
  },
  {
    question: "43. Adverse effect of β2 agonists:",
    arabic: "من الآثار الجانبية لمنبهات بيتا 2:",
    options: ["Bradycardia", "Tremor", "Constipation", "Sedation only"],
    correct: 1,
    explanation: "لأن β2 agonists قد تسبب tremor ورعشة."
  },
  {
    question: "44. Salmeterol is:",
    arabic: "Salmeterol هو:",
    options: ["Short-acting bronchodilator", "Long-acting β2 agonist", "α agonist", "β blocker"],
    correct: 1,
    explanation: "لأنه long-acting β2 agonist."
  },
  {
    question: "45. Salmeterol duration of bronchodilation is about:",
    arabic: "مدة توسع الشعب الهوائية بواسطة Salmeterol حوالي:",
    options: ["30 minutes", "2 hours", "12 hours", "24 hours"],
    correct: 2,
    explanation: "لأن تأثير salmeterol يستمر حوالي 12 ساعة."
  },
  {
    question: "46. Oxymetazoline is mainly used as:",
    arabic: "يستخدم Oxymetazoline أساسًا كـ:",
    options: ["Antihypertensive", "Nasal decongestant", "Bronchodilator", "Antidepressant"],
    correct: 1,
    explanation: "لأنه يستخدم كمزيل لاحتقان الأنف."
  },
  {
    question: "47. Continued use of oxymetazoline may cause:",
    arabic: "الاستخدام المستمر لـ Oxymetazoline قد يسبب:",
    options: ["Improved smell", "Nasal mucosal atrophy", "Hypertension only", "Bradycardia"],
    correct: 1,
    explanation: "لأن الاستخدام الطويل قد يسبب تلف أو ضمور في الغشاء المخاطي للأنف."
  },
  {
    question: "48. Phenylephrine is:",
    arabic: "Phenylephrine هو:",
    options: ["Selective β1 agonist", "Selective α1 agonist", "β2 agonist", "α2 blocker"],
    correct: 1,
    explanation: "لأنه selective α1 agonist."
  },
  {
    question: "49. Phenylephrine causes:",
    arabic: "يسبب Phenylephrine:",
    options: ["Reflex tachycardia", "Reflex bradycardia", "Bronchodilation", "Hypoglycemia"],
    correct: 1,
    explanation: "لأنه يرفع الضغط عن طريق vasoconstriction مما قد يسبب reflex bradycardia."
  },
  {
    question: "50. Phenylephrine is used as:",
    arabic: "يستخدم Phenylephrine كـ:",
    options: ["Mydriatic agent", "Diuretic", "Anticoagulant", "Sedative"],
    correct: 0,
    explanation: "لأنه يسبب اتساع الحدقة mydriasis."
  },
  {
    question: "51. Clonidine is:",
    arabic: "Clonidine هو:",
    options: ["α1 agonist", "α2 agonist", "β blocker", "Muscarinic blocker"],
    correct: 1,
    explanation: "لأنه α2 agonist يعمل مركزيًا."
  },
  {
    question: "52. Clonidine lowers BP by:",
    arabic: "يخفض Clonidine ضغط الدم عن طريق:",
    options: ["Peripheral vasoconstriction", "Decreasing sympathetic outflow from CNS", "Increasing cardiac output", "Increasing renin release"],
    correct: 1,
    explanation: "لأنه يقلل خروج الإشارات السمبثاوية من الجهاز العصبي المركزي."
  },
  {
    question: "53. Abrupt withdrawal of clonidine may cause:",
    arabic: "الإيقاف المفاجئ لـ Clonidine قد يسبب:",
    options: ["Hypotension", "Rebound hypertension", "Bradycardia", "Asthma"],
    correct: 1,
    explanation: "لأن التوقف المفاجئ قد يؤدي إلى rebound hypertension."
  },
  {
    question: "54. Methyldopa is metabolized into:",
    arabic: "يتحول Methyldopa في الجسم إلى:",
    options: ["Dopamine", "α-methyl norepinephrine", "Acetylcholine", "Histamine"],
    correct: 1,
    explanation: "لأنه يتحول إلى α-methyl norepinephrine."
  },
  {
    question: "55. Methyldopa acts mainly in:",
    arabic: "يعمل Methyldopa أساسًا في:",
    options: ["Kidney", "CNS", "Liver only", "Bronchioles only"],
    correct: 1,
    explanation: "لأنه يعمل مركزيًا داخل الجهاز العصبي المركزي."
  },
  {
    question: "56. Methyldopa is especially useful in:",
    arabic: "يعتبر Methyldopa مفيدًا خاصة في:",
    options: ["Pregnancy-induced hypertension", "Asthma", "Hyperthyroidism", "Bradycardia"],
    correct: 0,
    explanation: "لأنه من الأدوية المستخدمة في ارتفاع ضغط الدم أثناء الحمل."
  },
  {
    question: "57. Which drug is selective β2 agonist?",
    arabic: "أي دواء يعتبر منبهًا انتقائيًا لمستقبلات بيتا 2؟",
    options: ["Propranolol", "Terbutaline", "Phenylephrine", "Clonidine"],
    correct: 1,
    explanation: "لأن Terbutaline من selective β2 agonists."
  },
  {
    question: "58. Which drug is selective β1 agonist?",
    arabic: "أي دواء يعتبر منبهًا انتقائيًا لمستقبلات بيتا 1؟",
    options: ["Dobutamine", "Albuterol", "Phenylephrine", "Oxymetazoline"],
    correct: 0,
    explanation: "لأن Dobutamine selective β1 agonist."
  },
  {
    question: "59. Which drug is nonselective β agonist?",
    arabic: "أي دواء يعتبر منبهًا غير انتقائي لمستقبلات بيتا؟",
    options: ["Isoproterenol", "Methyldopa", "Clonidine", "Phenylephrine"],
    correct: 0,
    explanation: "لأن Isoproterenol ينبه β1 و β2."
  },
  {
    question: "60. Which adrenergic agonist is used for nocturnal asthma?",
    arabic: "أي منبه أدرينرجي يستخدم في الربو الليلي؟",
    options: ["Dopamine", "Salmeterol", "Epinephrine", "Norepinephrine"],
    correct: 1,
    explanation: "لأن Salmeterol طويل المفعول ويستخدم للسيطرة على أعراض الربو الليلي."
  },
  {
    question: "61. Most sympathetic postganglionic fibers release norepinephrine.",
    arabic: "معظم الألياف السمبثاوية بعد العقدية تفرز نورإبينفرين.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، أغلب الألياف السمبثاوية بعد العقدية تفرز norepinephrine."
  },
  {
    question: "62. α1 receptor stimulation causes vasoconstriction.",
    arabic: "تنبيه مستقبلات ألفا 1 يسبب انقباض الأوعية.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، α1 يسبب vasoconstriction."
  },
  {
    question: "63. β2 receptor stimulation causes bronchoconstriction.",
    arabic: "تنبيه مستقبلات بيتا 2 يسبب ضيق الشعب الهوائية.",
    options: ["True", "False"],
    correct: 1,
    explanation: "خطأ، β2 يسبب bronchodilation وليس bronchoconstriction."
  },
  {
    question: "64. β1 receptor stimulation increases heart rate.",
    arabic: "تنبيه مستقبلات بيتا 1 يزيد معدل ضربات القلب.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، β1 يزيد heart rate و contractility."
  },
  {
    question: "65. α2 receptors are mainly presynaptic.",
    arabic: "مستقبلات ألفا 2 غالبًا قبل تشابكية.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، α2 غالبًا توجد على presynaptic nerve endings."
  },
  {
    question: "66. Epinephrine acts on both α and β receptors.",
    arabic: "الإبينفرين يعمل على مستقبلات ألفا وبيتا معًا.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، epinephrine ينبه both α and β receptors."
  },
  {
    question: "67. Epinephrine is effective orally.",
    arabic: "الإبينفرين فعال عند تناوله بالفم.",
    options: ["True", "False"],
    correct: 1,
    explanation: "خطأ، epinephrine غير فعال فمويًا بسبب rapid liver metabolism."
  },
  {
    question: "68. Norepinephrine mainly causes vasodilation.",
    arabic: "النورإبينفرين يسبب غالبًا توسع الأوعية.",
    options: ["True", "False"],
    correct: 1,
    explanation: "خطأ، norepinephrine يسبب vasoconstriction شديد."
  },
  {
    question: "69. Dopamine can stimulate both α and β receptors.",
    arabic: "يمكن للدوبامين تنبيه مستقبلات ألفا وبيتا.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، dopamine يمكن أن ينبه مستقبلات β و α حسب الجرعة."
  },
  {
    question: "70. Isoproterenol stimulates β1 and β2 receptors.",
    arabic: "Isoproterenol ينبه مستقبلات بيتا 1 وبيتا 2.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، isoproterenol nonselective β agonist."
  },
  {
    question: "71. Dobutamine is a selective β1 agonist.",
    arabic: "Dobutamine منبه انتقائي لمستقبلات بيتا 1.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، dobutamine selective β1 agonist."
  },
  {
    question: "72. Albuterol is used as a bronchodilator.",
    arabic: "يستخدم Albuterol كموسع للشعب الهوائية.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، albuterol β2 agonist ويستخدم في asthma."
  },
  {
    question: "73. Salmeterol is a short-acting bronchodilator.",
    arabic: "Salmeterol موسع شعب قصير المفعول.",
    options: ["True", "False"],
    correct: 1,
    explanation: "خطأ، salmeterol long-acting β2 agonist."
  },
  {
    question: "74. Oxymetazoline is used as a nasal decongestant.",
    arabic: "يستخدم Oxymetazoline كمزيل لاحتقان الأنف.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، oxymetazoline nasal decongestant."
  },
  {
    question: "75. Phenylephrine is a selective α1 agonist.",
    arabic: "Phenylephrine منبه انتقائي لمستقبلات ألفا 1.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، phenylephrine selective α1 agonist."
  },
  {
    question: "76. Clonidine is used in hypertension.",
    arabic: "يستخدم Clonidine في علاج ارتفاع ضغط الدم.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، clonidine α2 agonist يخفض الضغط مركزيًا."
  },
  {
    question: "77. Abrupt withdrawal of clonidine may cause rebound hypertension.",
    arabic: "الإيقاف المفاجئ لـ Clonidine قد يسبب ارتفاع ضغط ارتدادي.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، لذلك لا يجب إيقافه فجأة."
  },
  {
    question: "78. Methyldopa is useful during pregnancy-induced hypertension.",
    arabic: "Methyldopa مفيد في ارتفاع ضغط الدم المصاحب للحمل.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، methyldopa يستخدم في pregnancy-induced hypertension."
  },
  {
    question: "79. β2 agonists may cause tremors and anxiety.",
    arabic: "قد تسبب منبهات بيتا 2 رعشة وقلق.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، tremor و anxiety من آثار β2 agonists الجانبية."
  },
  {
    question: "80. Continued use of oxymetazoline may damage nasal mucosa.",
    arabic: "الاستخدام المستمر لـ Oxymetazoline قد يضر الغشاء المخاطي للأنف.",
    options: ["True", "False"],
    correct: 0,
    explanation: "صحيح، الاستخدام الطويل قد يسبب nasal mucosal damage أو atrophy."
  }
];

function renderQuestions() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "question-card";

    card.innerHTML = `
      <div class="question-title">${q.question}</div>
      <div class="options">
        ${q.options.map((option, optionIndex) => `
          <button class="option-btn" onclick="checkAnswer(${index}, ${optionIndex}, this)">
            ${String.fromCharCode(65 + optionIndex)}) ${option}
          </button>
        `).join("")}
      </div>
      <div id="feedback-${index}" class="feedback" style="display:none;"></div>
    `;

    container.appendChild(card);
  });
}

function checkAnswer(questionIndex, selectedIndex, clickedButton) {
  const q = questions[questionIndex];
  const buttons = clickedButton.parentElement.querySelectorAll(".option-btn");
  const feedback = document.getElementById(`feedback-${questionIndex}`);

  buttons.forEach(btn => btn.disabled = true);
  buttons[q.correct].classList.add("correct");

  if (selectedIndex !== q.correct) {
    clickedButton.classList.add("wrong");
  }

  feedback.style.display = "block";
  feedback.innerHTML = `
    <div class="translation">📘 الترجمة: ${q.arabic}</div>
    <div class="fun">${funnyMessages[questionIndex % funnyMessages.length]}</div>
    ${
      selectedIndex !== q.correct
        ? `<div class="explanation">❌ التفسير: ${q.explanation}</div>`
        : ""
    }
  `;
}

document.getElementById("shuffleBtn").addEventListener("click", () => {
  questions.sort(() => Math.random() - 0.5);
  renderQuestions();
});

renderQuestions();