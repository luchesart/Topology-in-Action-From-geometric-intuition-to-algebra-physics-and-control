window.PATHS = [
  {
    "bg": "Лента, тор и ножица",
    "en": "A strip, a torus and scissors",
    "infoBG": "Проследете с пръст кой край с кой се съединява. Предскажете колко парчета ще получите, преди да режете.",
    "infoEN": "Trace which ends meet. Predict the number of pieces before you cut.",
    "steps": [
      {
        "sec": 3,
        "exp": null,
        "bg": "Залепете късите страни на лента с половин усукване. Колко обиколки на лентата изминавате, за да проследите целия ѝ ръб?",
        "en": "Join the short ends of a strip with a half-twist. How many trips around the strip trace its entire boundary?",
        "ansBG": "Две. При всяко преминаване през шева сменяте дългата страна на първоначалната лента. Затова двете дълги страни образуват една окръжност.",
        "ansEN": "Two. Each time you cross the seam, you switch to the other long side of the original strip. Together the two sides form a single circle."
      },
      {
        "sec": 281,
        "exp": 1,
        "bg": "Разрежете лентата на Мьобиус по средата. Сравнете 24 и 48 cm по новия ръб. Защо първата обиколка не стига?",
        "en": "Cut the Möbius band along the centre line. Compare 24 and 48 cm along the new edge. Why is one lap not enough?",
        "ansBG": "След 24 cm шевът отвежда маркера от другата страна на разреза. Едва след 48 cm маркерът се връща в началото. Получава се една дълга лента с две страни.",
        "ansEN": "After 24 cm the seam takes the marker to the other bank of the cut. Only after 48 cm does it return to the start. The result is one long, two-sided band."
      },
      {
        "sec": 10,
        "exp": null,
        "bg": "Разрежете мислено тора по един меридиан. Можете ли да стигнете от единия бряг на разреза до другия, без да пресичате разреза?",
        "en": "Imagine cutting a torus along one meridian. Can you reach the opposite bank without crossing the cut?",
        "ansBG": "Да, като заобиколите тора по дължина. Получавате една цилиндрична повърхност с две гранични окръжности, по една от всяка страна на разреза.",
        "ansEN": "Yes. Follow the tube the long way round. You get a single cylindrical surface with two boundary circles, one on each bank of the cut."
      },
      {
        "sec": 11,
        "exp": null,
        "bg": "На бутилката на Клайн сравнете кривите C и D от чертежа. И двата разреза ли дават цилиндър?",
        "en": "Compare curves C and D on the Klein bottle in the drawing. Do both cuts give a cylinder?",
        "ansBG": "Не. По C отваряте шева с обръщане и остава цилиндър. По D разделяте повърхността на две ленти на Мьобиус.",
        "ansEN": "No. Cutting along C opens the reversing seam and leaves a cylinder. Cutting along D separates the surface into two Möbius bands."
      },
      {
        "sec": 311,
        "exp": 24,
        "bg": "Две окръжности са свързани с мост. Сравнете свиването му в точка с изтриването му заедно с краищата. Колко цикъла оцеляват?",
        "en": "A bridge joins two circles. Compare collapsing it to a point with removing it, endpoints included. How many independent cycles survive?",
        "ansBG": "При свиване се получава осморка с два независими цикъла. При изтриване всяка окръжност губи по една точка. Остават два отворени интервала без цикли.",
        "ansEN": "Collapsing gives a figure eight with two independent cycles. Removing the bridge takes one point from each circle. Two open intervals remain, with no cycles."
      }
    ]
  },
  {
    "bg": "Точки и околности",
    "en": "Points and neighbourhoods",
    "infoBG": "Махнете една точка от интервал или диск. Понякога трябва да проследите примка, за да разберете какво се е променило.",
    "infoEN": "Remove a point from an interval or a disc. Sometimes you need to trace a loop to tell what changed.",
    "steps": [
      {
        "sec": 1,
        "exp": 13,
        "bg": "Изберете (0, 1] и увеличавайте N. Коя точка остава извън първите множества с индекси от 2 до N?",
        "en": "Select (0, 1] and increase N. Which point do the sets with indices from 2 to N still miss?",
        "ansBG": "Точката 1/N. Обединението на избраните множества е (1/N, 1], а то не съдържа левия си край. Всички множества заедно покриват интервала, но никое крайно подсемейство не го покрива.",
        "ansEN": "The point 1/N. The union of the selected sets is (1/N, 1], which excludes its left endpoint. The whole family covers the interval, but no finite subfamily does."
      },
      {
        "sec": 2,
        "exp": null,
        "bg": "Мравка живее върху сферата. Намира ли точка от ръб, ако стигне до очертанието на сферата на снимката?",
        "en": "An ant lives on a sphere. Has it found a boundary point when it reaches the outline in a photograph?",
        "ansBG": "Не. Около всяка точка на сферата мравката може да се движи в малък диск. Очертанието зависи от посоката на гледане.",
        "ansEN": "No. The ant can move in a small disc around every point on the sphere. The outline depends on the viewing direction."
      },
      {
        "sec": 302,
        "exp": 15,
        "bg": "Изберете диск и махнете първо центъра, после вместо него точка от ръба. Щом и двата пъти остава една част, как да различите случаите?",
        "en": "Choose a disc. Remove its centre, then remove a boundary point instead. Both results are connected. How can you tell them apart?",
        "ansBG": "Около липсващия център има примка, която не може да се свие. Когато липсва само точка от ръба, всички останали точки могат да се придвижат по отсечки до центъра.",
        "ansEN": "A loop around the missing centre cannot contract. When only a boundary point is missing, every remaining point can move along a straight segment to the centre."
      },
      {
        "sec": 303,
        "exp": 16,
        "bg": "Изберете разстояния 0, 1, 2 и 3 между центровете на две единични окръжности. На колко области делят равнината?",
        "en": "Set the distance between the centres of two unit circles to 0, 1, 2 and 3. How many regions do they cut the plane into?",
        "ansBG": "Получавате 2, 4, 3 и 3 области, като броите и външната. При разстояние 1 има обща вътрешна област и по една част, принадлежаща само на единия диск. При допиране общата вътрешна област изчезва.",
        "ansEN": "The counts are 2, 4, 3 and 3, including the exterior. At distance 1 there is an overlap and one region inside each disc alone. At tangency the overlap disappears."
      }
    ]
  },
  {
    "bg": "Примки и покрития",
    "en": "Loops and coverings",
    "infoBG": "Върнете се в началната точка и проверете какво помни пътят: брой обороти, ред на буквите или смяна на листа.",
    "infoEN": "Return to the starting point and see what the path remembers: a turn count, the order of letters or a change of sheet.",
    "steps": [
      {
        "sec": 27,
        "exp": null,
        "bg": "Часовниковата стрелка тръгва от 12, прави два оборота напред и един назад. Какво пропуска снимката в края?",
        "en": "A clock hand starts at 12, turns twice forwards and once backwards. What does the final photograph miss?",
        "ansBG": "Снимката показва отново 12, както при неподвижна стрелка. Ако броим по часовниковата стрелка със знак плюс, натрупаното завъртане е 2 − 1 = 1 оборот.",
        "ansEN": "The photograph shows 12 again, just as if the hand had never moved. Counting clockwise turns as positive, the net rotation is 2 − 1 = 1 turn."
      },
      {
        "sec": 282,
        "exp": 2,
        "bg": "При k = 2 и c = 0,5 сравнете радиуси 55%, 50% и 45% без деформация. При кой радиус губите правото да броите навивания?",
        "en": "With k = 2 and c = 0.5, compare radii of 55%, 50% and 45% without deformation. At which radius does winding become undefined?",
        "ansBG": "При 50% примката минава през нулата. При 55% тя обхожда нулата два пъти, а при 45% нулата остава отвън. Преходът не е хомотопия в пробитата равнина.",
        "ansEN": "At 50% the loop passes through the origin. At 55% it goes twice round the origin; at 45% the origin is outside. The transition is not a homotopy in the punctured plane."
      },
      {
        "sec": 139,
        "exp": 10,
        "bg": "Въведете abA, където A означава a⁻¹. Защо не може да съкратите първата и последната буква?",
        "en": "Enter abA, where A stands for a⁻¹. Why can you not cancel the first and last letters?",
        "ansBG": "Съкращават се само съседни взаимно обратни букви. Тук между тях стои b. При a = (12) и b = (23) думата дава (13), а само b дава (23).",
        "ansEN": "Only adjacent inverse letters cancel. Here b lies between them. With a = (12) and b = (23), the word gives (13), whereas b alone gives (23)."
      },
      {
        "sec": 48,
        "exp": null,
        "bg": "Тръгнете от квадратния корен 1 на числото 1. Къде стига коренът, ако го следите непрекъснато, докато числото обиколи единичната окръжност?",
        "en": "Start with the square root 1 of the number 1. Where does the root end up if you follow it continuously as the number makes one trip around the unit circle?",
        "ansBG": "При удвояване на ъгъла на корена получаваме ъгъла на числото. Затова коренът прави половин оборот и стига до −1. Един непрекъснат избор върху цялата окръжност би трябвало да се върне в 1.",
        "ansEN": "Doubling the angle of the root gives the angle of the number. The root therefore makes half a turn and ends at −1. A continuous choice on the entire circle would have to return to 1."
      },
      {
        "sec": 306,
        "exp": 19,
        "bg": "Задайте (123)(4). Тръгнете веднъж от лист 1 и веднъж от лист 4. След колко обиколки се връщате?",
        "en": "Choose (123)(4). Start on sheet 1, then on sheet 4. How many laps does it take to return in each case?",
        "ansBG": "От лист 1 преминавате през 2 и 3 и се връщате след три обиколки. Лист 4 се връща в себе си за една. Двата цикъла на пермутацията дават две компоненти на покритието.",
        "ansEN": "From sheet 1 you pass through 2 and 3 and return after three laps. Sheet 4 returns to itself in one. The two cycles of the permutation give two components of the covering."
      }
    ]
  },
  {
    "bg": "От ядро до хомология",
    "en": "From kernels to homology",
    "infoBG": "Първо намерете какво се изпраща в нула. После проверете кои цикли могат да се получат като граници.",
    "infoEN": "Find what maps to zero. Then ask which cycles occur as boundaries.",
    "steps": [
      {
        "sec": 20,
        "exp": null,
        "bg": "На циферблат с шест деления всяка стъпка мести стрелката с две деления. Кои цели числа пращат стрелката отново на нулата?",
        "en": "On a six-position dial, each step moves the hand two positions. Which integer step counts take the hand back to zero?",
        "ansBG": "Кратните на 3, защото 2n се дели на 6 точно когато n се дели на 3. Те образуват ядрото на хомоморфизма, а достижимите положения 0, 2 и 4 са неговият образ.",
        "ansEN": "Multiples of 3, because 6 divides 2n exactly when 3 divides n. These integers form the kernel of the homomorphism, and the reachable positions 0, 2 and 4 form its image."
      },
      {
        "sec": 283,
        "exp": 3,
        "bg": "Изберете „Равни колони“. В коя посока можете да се движите в равнината, без образът ви да помръдне?",
        "en": "Choose “Equal columns”. In which direction can you move in the plane without moving your image?",
        "ansBG": "Увеличете първата координата с толкова, с колкото намалявате втората. Векторът (1, −1) се изпраща в разликата на двете колони, тоест в нула. Ядрото е права.",
        "ansEN": "Increase the first coordinate by exactly as much as you decrease the second. The vector (1, −1) maps to the difference of the columns, which is zero. The kernel is a line."
      },
      {
        "sec": 50,
        "exp": null,
        "bg": "Проследете триъгълника A → B → C → A. Какво остава, ако съберете границите на трите насочени ръба?",
        "en": "Trace the triangle A → B → C → A. What remains when you add the boundaries of its three directed edges?",
        "ansBG": "Сборът (B − A) + (C − B) + (A − C) е нула, така че контурът е цикъл. В самостоятелната триъгълна рамка той не е граница. Добавете лицето и контурът става негова граница.",
        "ansEN": "The sum (B − A) + (C − B) + (A − C) is zero, so the outline is a cycle. In a triangular frame alone it is not a boundary. Add the face and the outline becomes its boundary."
      },
      {
        "sec": 287,
        "exp": 7,
        "bg": "Заредете примера с ABC. Оцветете v и после u + v. Защо два различни контура представят един клас?",
        "en": "Load the ABC example. Highlight v and then u + v. Why do the two different outlines represent the same class?",
        "ansBG": "Разликата е u, границата на запълненото лице ABC. В хомологията добавянето на граница не променя класа. По модул 2 общият диагонал се съкращава в сумата, но остава в комплекса.",
        "ansEN": "Their difference is u, the boundary of the filled face ABC. Adding a boundary does not change a homology class. Modulo 2 the shared diagonal cancels in the sum but remains in the complex."
      },
      {
        "sec": 192,
        "exp": 12,
        "bg": "При свободен избор на лица сравнете A и B. И в двата случая β₁ остава 1. Как разбирате дали е оцелял старият клас?",
        "en": "With faces chosen freely, compare A and B. In both cases β₁ stays at 1. How can you tell whether the old class survived?",
        "ansBG": "Проследете стария контур. При A той става граница, а другаде се появява нов цикъл, затова индуцираното изображение има ранг 0. При B старият клас остава и рангът е 1.",
        "ansEN": "Follow the original outline. In A it becomes a boundary while a new cycle appears elsewhere, so the induced map has rank 0. In B the original class survives and the rank is 1."
      },
      {
        "sec": 307,
        "exp": 20,
        "bg": "Поставете 1 върху лицето на проективната равнина. Над кои от ℤ, ℚ и 𝔽₂ може да се получи този запис чрез удвояване?",
        "en": "Put 1 on the face of the projective plane. Over which of ℤ, ℚ and 𝔽₂ can this entry be obtained by doubling?",
        "ansBG": "Само над ℚ, където 2 · ½ = 1. В ℤ удвоените числа са четни, а във 𝔽₂ удвояването винаги дава 0. Над ℤ класът на 1 в H² е ненулев, но удвоен става нула.",
        "ansEN": "Only over ℚ, where 2 · ½ = 1. Integer doubles are even, and in 𝔽₂ doubling always gives 0. Over ℤ the class of 1 in H² is nonzero but doubling it gives zero."
      }
    ]
  },
  {
    "bg": "От сечения към размерности",
    "en": "Slices and dimensions",
    "infoBG": "Сравнете сечението на тора с частта под него. После постройте по-сложни пространства от окръжности и точки.",
    "infoEN": "Compare a slice of the torus with the part below it. Then build new spaces out of circles and points.",
    "steps": [
      {
        "sec": 178,
        "exp": 11,
        "bg": "Задайте x = 0 и сравнете нивата h = 1 и h = 1,2. И двете проекции са интервали. Какво скрива проекцията?",
        "en": "Set x = 0 and compare heights h = 1 and h = 1.2. Both projections are intervals. What does the projection hide?",
        "ansBG": "При h = 1 над нулата има една точка, в която двата клона на осморката се срещат. При h = 1,2 над нулата има две различни точки. Проекцията забравя разстоянието между тях.",
        "ansEN": "At h = 1 there is one point above zero, where the branches of the figure eight meet. At h = 1.2 there are two distinct points above zero. The projection forgets their separation."
      },
      {
        "sec": 288,
        "exp": 8,
        "bg": "Сравнете потопената част на тора при h = −2 и h = 2. Достатъчно ли е да знаете, че водната линия е една окръжност?",
        "en": "Compare the submerged part of the torus at h = −2 and h = 2. Is knowing that the waterline is a single circle enough?",
        "ansBG": "Не. При ниското ниво под водата има диск. След двете седла под водата има тор с изрязан отворен диск, а ръбът му пак е една окръжност.",
        "ansEN": "No. At the lower level a disc is submerged. After both saddles the submerged surface is a torus with an open disc removed, still with a single boundary circle."
      },
      {
        "sec": 308,
        "exp": 21,
        "bg": "Изберете S¹ × S¹ и степен 2. Откъде идва двумерният клас на тора, ако всяка окръжност има само едномерна примка?",
        "en": "Choose S¹ × S¹ and degree 2. Where does the two-dimensional class of the torus come from if each circle has only a one-dimensional loop?",
        "ansBG": "Всяка обиколка на първата окръжност може да се премести по втората. Във формулата на Кюнет двойката степени (1, 1) дава 1 · 1 = 1, а приносите от (0, 2) и (2, 0) са нула.",
        "ansEN": "Sweep the first circle along the second. In the Künneth formula the pair of degrees (1, 1) contributes 1 · 1 = 1, while (0, 2) and (2, 0) contribute zero."
      },
      {
        "sec": 309,
        "exp": 22,
        "bg": "Изберете три точки. Колко независими цикъла има в суспензията им преди и след отъждествяването на двата върха?",
        "en": "Choose three points. How many independent cycles do you see in their suspension before and after identifying the two poles?",
        "ansBG": "Преди отъждествяването един път свързва върховете и другите два затварят по един цикъл с него. След отъждествяването всеки от трите пътя сам е примка. Броят на независимите цикли нараства от 2 на 3.",
        "ansEN": "Before identification one path joins the poles and each of the other two closes a cycle with it. After identification each path is a loop in its own right. The number of independent cycles rises from 2 to 3."
      }
    ]
  },
  {
    "bg": "Неизбежни съвпадения",
    "en": "Unavoidable coincidences",
    "infoBG": "Кога две показания трябва да съвпаднат? Кога едно непрекъснато движение оставя точка на мястото ѝ?",
    "infoEN": "When must two readings agree? When must a continuous map leave a point fixed?",
    "steps": [
      {
        "sec": 35,
        "exp": 14,
        "bg": "Сравнете двата полюса с две, после с три измерени координати. Кое измерване различава полюсите?",
        "en": "Compare the poles using two measured coordinates, then three. Which measurement tells the poles apart?",
        "ansBG": "При две координати разликата f(p) − f(−p) е (2x, 2y) и се нулира на полюсите. Третата координата добавя 2z към разликата. Теоремата на Борсук–Улам за S² гарантира съвпадение за две реални измервания, а за три такова обещание няма.",
        "ansEN": "With two coordinates the difference f(p) − f(−p) is (2x, 2y), which vanishes at the poles. The third coordinate adds 2z to the difference. For S² the Borsuk–Ulam theorem guarantees a match for two real measurements, but not for three."
      },
      {
        "sec": 35,
        "exp": null,
        "bg": "Ако можем непрекъснато да приберем целия диск върху ръба му, като запазим ръба неподвижен, какво става с навиването на граничната окръжност?",
        "en": "Suppose the whole disc retracts continuously onto its boundary while fixing the boundary. What would happen to the winding of the boundary circle?",
        "ansBG": "Свийте окръжността до центъра в диска и приложете предполагаемата ретракция на всеки етап. Бихте получили върху самата окръжност хомотопия от едно навиване до нула. Това е невъзможно.",
        "ansEN": "Contract the circle to the centre inside the disc and apply the proposed retraction at every stage. This would give a homotopy on the circle from one turn to zero. That is impossible."
      },
      {
        "sec": 304,
        "exp": 17,
        "bg": "При a = (0, 0) намалете λ от 50% до 0%. Защо лъчът на Брауер спира да определя изходна точка?",
        "en": "With a = (0, 0), decrease λ from 50% to 0%. Why does Brouwer’s ray cease to determine an exit point?",
        "ansBG": "При λ = ½ трябват две стъпки с вектор x − a до ръба. При λ = 0 е x = a = F(x), така че векторът е нулев. Лъчът няма посока точно в неподвижната точка.",
        "ansEN": "At λ = ½ it takes two steps of x − a to reach the boundary. At λ = 0 we have x = a = F(x), so the vector is zero. The ray loses its direction precisely at the fixed point."
      },
      {
        "sec": 305,
        "exp": 18,
        "bg": "Задайте степен 1 и сравнете отмествания 0 и 3/12. Може ли по числото на Лефшец да преброите неподвижните точки?",
        "en": "Set degree 1 and compare shifts 0 and 3/12. Can the Lefschetz number tell you how many fixed points there are?",
        "ansBG": "И в двата случая L = 1 − 1 = 0. Тъждественото изображение оставя всяка точка на мястото ѝ, а завъртането на четвърт оборот не оставя нито една. Теоремата гарантира неподвижна точка при L ≠ 0.",
        "ansEN": "Both give L = 1 − 1 = 0. The identity fixes every point, whereas a quarter turn fixes none. The theorem guarantees a fixed point when L ≠ 0."
      }
    ]
  },
  {
    "bg": "Хопф и квантовата фаза",
    "en": "Hopf fibres and quantum phase",
    "infoBG": "Завъртете две комплексни числа с общ ъгъл. Разгледайте окръжностите, които се получават, и вижте как се измерва разлика във фазите.",
    "infoEN": "Rotate two complex numbers through a common angle. Explore the resulting circles and see how a phase difference can be measured.",
    "steps": [
      {
        "sec": 79,
        "exp": null,
        "bg": "В разслоението на Хопф умножете и z, и w по едно и също комплексно число с модул 1. Какво виждате върху S²?",
        "en": "In the Hopf fibration, multiply both z and w by the same complex number of modulus 1. What do you see on S²?",
        "ansBG": "Общата фаза се съкращава в произведението на z с комплексно спрегнатото на w, а модулите не се променят. Затова образът е една неподвижна точка, докато двойката (z, w) описва окръжност върху S³.",
        "ansEN": "The common phase cancels in the product of z with the complex conjugate of w, and the moduli stay fixed. The image is a single stationary point as the pair (z, w) traces a circle in S³."
      },
      {
        "sec": 284,
        "exp": 4,
        "bg": "Сравнете изгледите 44°, 45° и 46° при втори ъгъл 0°. Могат ли два различни слоя да се допрат?",
        "en": "Compare views at 44°, 45° and 46° with the second angle at 0°. Can two distinct fibres actually touch?",
        "ansBG": "Не. При 45° се допират проекциите. Ако самите слоеве имаха обща точка, изображението на Хопф би трябвало да я изпраща в две различни точки.",
        "ansEN": "No. At 45° the projections are tangent. If the fibres themselves shared a point, the Hopf map would have to send it to two different points."
      },
      {
        "sec": 310,
        "exp": 23,
        "bg": "Изберете 54°, 22°, а после 89°, 0°. Защо при четири пресичания се получава същото число на зацепване, както при две?",
        "en": "Choose 54°, 22°, then 89°, 0°. Why do four crossings give the same linking number as two?",
        "ansBG": "Събираме знаците на пресичанията между различните окръжности и делим на две. Първо получаваме (1 + 1)/2 = 1, а после (1 + 1 − 1 + 1)/2 = 1. Две от пресичанията се компенсират.",
        "ansEN": "Add the signs of the crossings between the two circles and divide by two. First we get (1 + 1)/2 = 1, then (1 + 1 − 1 + 1)/2 = 1. Two crossings cancel each other."
      },
      {
        "sec": 285,
        "exp": 5,
        "bg": "Завършете един оборот при θ = 60°. Каква фаза β трябва да добавите, за да получите вероятност 1?",
        "en": "Complete one turn at θ = 60°. Which phase β should you add to get probability 1?",
        "ansBG": "Геометричната фаза е −90°. Добавете β = 90°, за да стане сумата нула. Тогава косинусът е 1 и двете амплитуди се усилват взаимно.",
        "ansEN": "The geometric phase is −90°. Add β = 90° to bring the sum to zero. The cosine is then 1 and the two amplitudes reinforce each other."
      }
    ]
  },
  {
    "bg": "Навиване и устойчивост",
    "en": "Winding and stability",
    "infoBG": "Сравнете непрекъснатото движение с отделни снимки. Използвайте навиването, за да откриете кога корен достига границата на устойчивостта.",
    "infoEN": "Compare continuous motion with a few snapshots. Use winding to detect when a root reaches the stability boundary.",
    "steps": [
      {
        "sec": 245,
        "exp": null,
        "bg": "Прокарайте молив веднъж обратно на часовниковата стрелка по единичната окръжност. Колко пълни оборота прави посоката от b към молива при b = 0 и при b = 2?",
        "en": "Move a pencil once anticlockwise around the unit circle. How many full turns does the direction from b to the pencil make for b = 0 and b = 2?",
        "ansBG": "От центъра виждате един положителен оборот. От точката 2 на реалната ос моливът е винаги вляво от вас. Посоката се люлее, но навиването е 0.",
        "ansEN": "From the centre you see one positive turn. From the point 2 on the real axis the pencil stays to your left. The direction swings back and forth, with winding zero."
      },
      {
        "sec": 248,
        "exp": null,
        "bg": "Снимате при t = 0, π/2, π и 3π/2. Можете ли да различите равномерно движение с един оборот от такова с пет за време 2π, ако началото е едно и също?",
        "en": "Take snapshots at t = 0, π/2, π and 3π/2. Can you distinguish one uniform turn from five in time 2π if both start at the same point and turn the same way?",
        "ansBG": "Не, ако посоката е една и съща. До всяка снимка по-бързата стрелка е натрупала допълнителен ъгъл 4t, кратен на 2π. Всички снимки съвпадат.",
        "ansEN": "No. By each snapshot the faster hand has gained an extra angle of 4t, a multiple of 2π. All the photographs match."
      },
      {
        "sec": 108,
        "exp": 9,
        "bg": "Изберете V и r = 0,99. При 360 проби преместете първата с половин стъпка. После опитайте с 3600 проби. Променя ли се самият индекс?",
        "en": "Choose V and r = 0.99. With 360 samples, shift the first by half a step. Then try 3600 samples. Does the index itself change?",
        "ansBG": "Не, индексът е +3. При 360 проби свързването по най-късите дъги дава +1 или +2 според началото. При 3600 проби в този пример се улавят и трите оборота.",
        "ansEN": "No. The index is +3. With 360 samples the shortest-arc estimate gives +1 or +2 depending on the starting angle. In this example 3600 samples capture all three turns."
      },
      {
        "sec": 286,
        "exp": 6,
        "bg": "За z² − az + ½ изберете последователно a = √2, 1,49 и 1,5. Кога системата губи асимптотичната си устойчивост?",
        "en": "For z² − az + ½, try a = √2, 1.49 and 1.5 in turn. When does the system lose asymptotic stability?",
        "ansBG": "При a = √2 двойният корен 1/√2 е вътре в единичния диск. При 1,49 и двата корена още са вътре. При 1,5 полиномът е (z − 1)(z − ½) и коренът 1 вече е на границата.",
        "ansEN": "At a = √2 the double root 1/√2 lies inside the unit disc. At 1.49 both roots are still inside. At 1.5 the polynomial is (z − 1)(z − ½), so the root 1 is on the boundary."
      }
    ]
  }
];
