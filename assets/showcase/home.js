(()=>{
'use strict';
const app={"id":"nightround","name":"Nightround","frames":["1.webp","2.webp","3.webp","4.webp"],"platforms":["iPhone"],"studio":"https://sunimori.com/","appStore":"https://apps.apple.com/app/id6819734702","folder":"/assets/shots/","localized":true,"shots":["de","en","es","fr","it","ja","ko","pt-BR","ru","zh-Hans","zh-Hant"]};
const labels={"en":{"label":"English","short":"EN","language":"Language","skip":"Skip to content","appStore":"Download on the App Store","support":"Support","privacy":"Privacy","sitePrivacy":"Website privacy","top":"Back to top","scroll":"Scroll to explore","play":"Resume animation","pause":"Pause animation","close":"Close","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hans":{"label":"简体中文","short":"简中","language":"语言","skip":"跳至正文","appStore":"在 App Store 下载","support":"支持","privacy":"隐私","sitePrivacy":"网站隐私","top":"回到顶部","scroll":"向下滚动探索","play":"继续动画","pause":"暂停动画","close":"关闭","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hant":{"label":"繁體中文","short":"繁中","language":"語言","skip":"跳至正文","appStore":"在 App Store 下載","support":"支援","privacy":"隱私","sitePrivacy":"網站隱私權","top":"回到頂端","scroll":"向下捲動探索","play":"繼續動畫","pause":"暫停動畫","close":"關閉","words":{"Overview":"概覽","Features":"學習體驗","Gameplay":"遊戲玩法","Watch trailer":"實機短片","App preview":"介面預覽","Screenshots":"實機畫面","Try the basics":"可試用","Free download":"免費下載","Next image":"下一張","Previous image":"上一張","Sunlight through leaves":"從樹葉間灑下的陽光","The surface of the water":"水面","Fresh green leaves":"初夏的綠葉","Explore":"探索"}},"ja":{"label":"日本語","short":"JA","language":"言語","skip":"本文へ移動","appStore":"App Store でダウンロード","support":"サポート","privacy":"プライバシー","sitePrivacy":"ウェブサイトのプライバシー","top":"ページ上部へ","scroll":"スクロールして探索","play":"アニメーションを再開","pause":"アニメーションを一時停止","close":"閉じる","words":{"Overview":"概要","Features":"特長","Gameplay":"遊び方","Watch trailer":"動画を見る","App preview":"プレビュー","Screenshots":"画面を見る","Try the basics":"お試し","Free download":"無料ダウンロード","Next image":"次の画像","Previous image":"前の画像","Sunlight through leaves":"木の葉の間から差す光","The surface of the water":"水の表面","Fresh green leaves":"新緑の葉","Explore":"体験する"}},"ko":{"label":"한국어","short":"KO","language":"언어","skip":"본문으로 이동","appStore":"App Store에서 다운로드","support":"지원","privacy":"개인정보","sitePrivacy":"웹사이트 개인정보 처리방침","top":"맨 위로","scroll":"스크롤하여 둘러보기","play":"애니메이션 재개","pause":"애니메이션 일시 정지","close":"닫기","words":{"Overview":"개요","Features":"기능","Gameplay":"게임 방법","Watch trailer":"영상 보기","App preview":"앱 미리보기","Screenshots":"스크린샷","Try the basics":"체험하기","Free download":"무료 다운로드","Next image":"다음 이미지","Previous image":"이전 이미지","Sunlight through leaves":"나뭇잎 사이로 비치는 햇살","The surface of the water":"수면","Fresh green leaves":"푸른 잎","Explore":"체험하기"}},"es":{"label":"Español","short":"ES","language":"Idioma","skip":"Ir al contenido","appStore":"Descárgalo en el App Store","support":"Ayuda","privacy":"Privacidad","sitePrivacy":"Privacidad del sitio web","top":"Volver arriba","scroll":"Desplázate para explorar","play":"Reanudar animación","pause":"Pausar animación","close":"Cerrar","words":{"Overview":"Inicio","Features":"Funciones","Gameplay":"Cómo jugar","Watch trailer":"Ver vídeo","App preview":"Vista previa","Screenshots":"Capturas","Try the basics":"Pruébala","Free download":"Descarga gratuita","Next image":"Siguiente imagen","Previous image":"Imagen anterior","Sunlight through leaves":"Luz entre las hojas","The surface of the water":"Superficie del agua","Fresh green leaves":"Hojas verdes","Explore":"Explorar"}},"fr":{"label":"Français","short":"FR","language":"Langue","skip":"Aller au contenu","appStore":"Télécharger dans l’App Store","support":"Assistance","privacy":"Confidentialité","sitePrivacy":"Confidentialité du site","top":"Retour en haut","scroll":"Défilez pour explorer","play":"Reprendre l’animation","pause":"Mettre l’animation en pause","close":"Fermer","words":{"Overview":"Aperçu","Features":"Fonctions","Gameplay":"Comment jouer","Watch trailer":"Voir la vidéo","App preview":"Aperçu","Screenshots":"Captures","Try the basics":"Essai","Free download":"Gratuit","Next image":"Image suivante","Previous image":"Image précédente","Sunlight through leaves":"Soleil entre les feuilles","The surface of the water":"Surface de l’eau","Fresh green leaves":"Feuilles vertes","Explore":"Découvrir"}},"de":{"label":"Deutsch","short":"DE","language":"Sprache","skip":"Zum Inhalt","appStore":"Laden im App Store","support":"Hilfe","privacy":"Datenschutz","sitePrivacy":"Website-Datenschutz","top":"Nach oben","scroll":"Zum Erkunden scrollen","play":"Animation fortsetzen","pause":"Animation anhalten","close":"Schließen","words":{"Overview":"Übersicht","Features":"Funktionen","Gameplay":"Spielweise","Watch trailer":"Trailer ansehen","App preview":"Vorschau","Screenshots":"Screenshots","Try the basics":"Ausprobieren","Free download":"Kostenlos","Next image":"Nächstes Bild","Previous image":"Vorheriges Bild","Sunlight through leaves":"Licht zwischen Blättern","The surface of the water":"Wasseroberfläche","Fresh green leaves":"Frische Blätter","Explore":"Entdecken"}},"pt-BR":{"label":"Português (Brasil)","short":"PT","language":"Idioma","skip":"Ir para o conteúdo","appStore":"Baixar na App Store","support":"Suporte","privacy":"Privacidade","sitePrivacy":"Privacidade do site","top":"Voltar ao topo","scroll":"Role para explorar","play":"Retomar animação","pause":"Pausar animação","close":"Fechar","words":{"Overview":"Início","Features":"Recursos","Gameplay":"Como jogar","Watch trailer":"Ver vídeo","App preview":"Prévia","Screenshots":"Capturas","Try the basics":"Experimente","Free download":"Download grátis","Next image":"Próxima imagem","Previous image":"Imagem anterior","Sunlight through leaves":"Sol entre as folhas","The surface of the water":"Superfície da água","Fresh green leaves":"Folhas verdes","Explore":"Explorar"}},"it":{"label":"Italiano","short":"IT","language":"Lingua","skip":"Vai al contenuto","appStore":"Scarica su App Store","support":"Assistenza","privacy":"Privacy","sitePrivacy":"Privacy del sito","top":"Torna in alto","scroll":"Scorri per esplorare","play":"Riprendi l’animazione","pause":"Metti in pausa l’animazione","close":"Chiudi","words":{"Overview":"Panoramica","Features":"Funzioni","Gameplay":"Come si gioca","Watch trailer":"Guarda il video","App preview":"Anteprima","Screenshots":"Schermate","Try the basics":"Prova","Free download":"Download gratuito","Next image":"Immagine successiva","Previous image":"Immagine precedente","Sunlight through leaves":"Sole tra le foglie","The surface of the water":"Superficie dell’acqua","Fresh green leaves":"Foglie verdi","Explore":"Esplora"}},"ru":{"label":"Русский","short":"RU","language":"Язык","skip":"Перейти к содержимому","appStore":"Загрузите в App Store","support":"Поддержка","privacy":"Конфиденциальность","sitePrivacy":"Конфиденциальность сайта","top":"Наверх","scroll":"Прокрутите вниз","play":"Возобновить анимацию","pause":"Приостановить анимацию","close":"Закрыть","words":{"Overview":"Обзор","Features":"Возможности","Gameplay":"Как играть","Watch trailer":"Смотреть ролик","App preview":"Обзор","Screenshots":"Скриншоты","Try the basics":"Попробовать","Free download":"Бесплатно","Next image":"Следующее фото","Previous image":"Предыдущее фото","Sunlight through leaves":"Свет сквозь листву","The surface of the water":"Поверхность воды","Fresh green leaves":"Свежая листва","Explore":"Открыть"}},"ar":{"label":"العربية","short":"AR","language":"اللغة","skip":"الانتقال إلى المحتوى","appStore":"تنزيل من App Store","support":"الدعم","privacy":"الخصوصية","sitePrivacy":"خصوصية الموقع","top":"العودة إلى الأعلى","scroll":"مرّر للاستكشاف","play":"استئناف الحركة","pause":"إيقاف الحركة مؤقتًا","close":"إغلاق","words":{"Overview":"نظرة عامة","Features":"المزايا","Gameplay":"طريقة اللعب","Watch trailer":"شاهد الفيديو","App preview":"معاينة","Screenshots":"لقطات الشاشة","Try the basics":"جرّب الأساسيات","Free download":"تنزيل مجاني","Next image":"الصورة التالية","Previous image":"الصورة السابقة","Sunlight through leaves":"ضوء الشمس بين الأوراق","The surface of the water":"سطح الماء","Fresh green leaves":"أوراق خضراء","Explore":"استكشف"}}};
const stories={"en":["Squad strategy · Roguelike","Carry a lantern through three long nights.\nYour company fights only where the light falls.","Raise the light","Stand still to plant the flag and widen the light.","Where the lantern leads","Play through the first night and its boss for free. One purchase unlocks nights two and three. No ads or subscriptions.",[["March or hold","Move and your company follows. Stop to plant the flag. Everyone has a name, and the fallen stay fallen."],["One card out of three","Choose a card from the three on offer to shape the company you lead."],["A fork in the road","Train your company, trade what you have and pick a route before nightfall."],["Start with embers","Embers unlock new choices for the next journey while keeping starting stats the same."]]],"zh-Hans":["巡夜 · 小队策略","举灯执旗，带队穿过三个长夜。\n灯光照到哪里，队伍就在哪里迎战。","举起灯旗","停下脚步，旗帜立起，灯圈随之扩大。","灯火所及，便是阵地","第一夜和首领可免费体验。一次购买解锁第二、第三夜。无广告、无订阅。",[["行军与驻守","移动时整队跟随，停下时立旗结阵。每位队员都有名字，倒下便不会回来。"],["三张牌，一个选择","从三张卡牌里挑一张，让这支队伍长成你想要的样子。"],["天亮再出发","训练队员、交易物品，为下一个夜晚选一条路。"],["从余烬再出发","余烬会让下一趟旅程多几种选择，队员的数值保持不变。"]]],"zh-Hant":["提燈小隊策略","舉燈執旗，帶兵走過三個長夜","探索","舉燈帶隊，穿過長夜","舉燈帶隊，穿過長夜","第一夜連同首領免費體驗。一次非消耗型App內購買解鎖第二、第三夜及其首領。沒有訂閱，沒有消耗型商品，也沒有廣告。",[["燈照到哪裡，兵就打到哪裡","一根拇指控制移動。鬆手站定一秒，旗就插下，陣形鎖住，燈舉高。但守得太久，影子就會聚來。"],["三張牌裡挑一張","收集燈油，從三張牌中選一張：招兵、升階、換陣形、學旗號、拿遺物。"],["黎明整訓、交易、選下一條路","穿過由種子生成的荒原、墓園、沼澤和舊城垣，迎戰18種敵人、精英與三位首領。"],["餘燼解鎖新選擇，不加數值","直向操作、自動存檔、左手配置、用形狀區分的色弱標記、VoiceOver標籤。"]]],"ja":["灯りで導く部隊ストラテジー","灯りと旗で部隊を導く三夜","体験する","灯りを掲げ、仲間と闇を進む","灯りを掲げ、仲間と闇を進む","最初の夜はボスまで無料。一度のアプリ内購入で第二夜、第三夜とそれぞれのボスを解放します。定期購入や消耗型アイテムの販売、広告はありません。",[["兵士は灯りの中で戦う","親指一本で移動。立ち止まると旗を立て、陣形を固定して灯りを掲げます。長く留まれば影が集まります。"],["三枚のカードから一枚を選ぶ","灯油を集め、三枚のカードから一枚を選択。募集、昇格、陣形変更、旗の合図、遺物で部隊を組み上げます。"],["夜明けに訓練・取引・次の道を選ぶ","シード生成の荒野、墓地、沼地、古い城壁を進み、18種の敵、精鋭、三体のボスに挑みます。"],["残り火で解放するのは新たな選択肢","縦画面、自動保存、左手用配置、色の見分けを助ける形状マーク、VoiceOverラベルに対応。"]]],"ko":["등불 아래 분대 전략","등불 아래 군대를 이끌다","체험하기","어둠 속에서 분대를 이끄세요","어둠 속에서 분대를 이끄세요","첫 번째 밤은 보스까지 무료입니다. 일회성 앱 내 구입으로 두 번째와 세 번째 밤 및 보스를 해금합니다. 구독, 소모성 상품, 광고는 없습니다.",[["병사들은 등불 빛 안에서 싸웁니다","엄지 하나로 이동하세요. 멈춰 서면 깃발을 꽂고 진형을 고정합니다. 오래 머물면 그림자가 몰려옵니다."],["카드 세 장 중 하나를 고르세요","등유를 모아 카드 세 장 중 하나를 고르세요. 모집, 승급, 진형 변경, 신호, 유물로 부대를 꾸립니다."],["새벽: 훈련, 거래, 다음 길 선택","시드로 생성되는 황야, 묘지, 늪, 오래된 성벽에서 적 18종, 정예, 보스 세 명과 맞서세요."],["잔불은 능력치가 아닌 선택지를 해금","세로 화면, 자동 저장, 왼손 배치, 색 구분을 돕는 모양 표식, VoiceOver 레이블을 지원합니다."]]],"es":["Estrategia de escuadrón a la luz del farol","Un ejército a la luz del farol","Explorar","Guía a tu escuadrón por la oscuridad","Guía a tu escuadrón por la oscuridad","La primera noche, incluido su jefe, es gratis. Una única compra integrada desbloquea las noches segunda y tercera y sus jefes. Sin suscripción, sin compras consumibles y sin anuncios.",[["Tus soldados luchan a la luz del farol","Muévete con un pulgar. Quédate quieto para plantar el estandarte y fijar la formación, pero no te quedes demasiado: las sombras se acumulan."],["Elige una de tres cartas","Recoge aceite y elige una de tres cartas: recluta, asciende veteranos, cambia de formación, aprende señales o consigue reliquias."],["Al amanecer: entrena, comercia, elige camino","Páramos, cementerios, pantanos y viejas murallas en mapas generados, con 18 tipos de enemigos, élites y tres jefes."],["Las ascuas abren opciones, no atributos","Controles verticales, guardado automático, modo zurdo, marcas con formas para daltónicos y etiquetas VoiceOver."]]],"fr":["Stratégie d’escouade à la lanterne","Une armée dans la nuit","Découvrir","Guidez votre escouade dans les ténèbres","Guidez votre escouade dans les ténèbres","La première nuit et son boss sont gratuits. Un achat intégré unique débloque les deuxième et troisième nuits et leurs boss. Sans abonnement, sans achats consommables, sans publicité.",[["Vos soldats combattent dans la lumière","Déplacez-vous d'un seul pouce. Arrêtez-vous pour planter l'étendard et fixer la formation, mais ne restez pas trop : les ombres se rassemblent."],["Choisissez une carte parmi trois","Ramassez de l'huile et choisissez une carte parmi trois : recruter, promouvoir, changer de formation, apprendre des signaux ou obtenir des reliques."],["À l'aube : entraîner, commercer, choisir","Landes, cimetières, marais et anciens remparts sur des cartes générées, face à 18 types d'ennemis, des élites et trois boss."],["Les braises ouvrent des choix, pas des stats","Format portrait, sauvegardes automatiques, disposition pour gauchers, repères de forme pour daltoniens et libellés VoiceOver."]]],"de":["Truppstrategie im Laternenlicht","Führe dein Heer bei Nacht","Entdecken","Führe deinen Trupp durch die Dunkelheit","Führe deinen Trupp durch die Dunkelheit","Die erste Nacht samt Boss ist kostenlos. Ein einmaliger In-App-Kauf schaltet die zweite und dritte Nacht samt Bossen frei. Kein Abo, keine Verbrauchskäufe, keine Werbung.",[["Soldaten kämpfen im Licht der Lampe","Steuere mit einem Daumen. Bleib stehen, um die Standarte zu setzen und die Formation zu fixieren – doch wer zu lange bleibt, zieht die Schatten an."],["Wähle eine von drei Karten","Sammle Lampenöl und wähle eine von drei Karten: Soldaten anwerben, Veteranen befördern, Formation wechseln, Signale lernen, Relikte erhalten."],["Bei Tagesanbruch: trainieren, handeln, Weg wählen","Heide, Friedhöfe, Sümpfe und alte Festungswälle auf generierten Karten – mit 18 Gegnertypen, Elitegegnern und drei Bossen."],["Glut schaltet Neues frei, keine Werte","Hochformat, automatische Spielstände, Linkshändermodus, Formmarkierungen für Farbenblinde und VoiceOver-Beschriftungen."]]],"pt-BR":["Estratégia de esquadrão à luz da lanterna","Lidere um exército à luz","Explorar","Lidere seu esquadrão pela escuridão","Lidere seu esquadrão pela escuridão","A primeira noite, incluindo o chefe, é grátis. Uma única compra dentro do app libera a segunda e a terceira noite e seus chefes. Sem assinatura, sem compras consumíveis e sem anúncios.",[["Seus soldados lutam dentro da luz","Mova-se com um polegar. Pare para fincar o estandarte e fixar a formação, mas não fique tempo demais: as sombras se juntam."],["Escolha uma entre três cartas","Recolha óleo e escolha uma entre três cartas: recrute, promova veteranos, mude de formação, aprenda sinais ou obtenha relíquias."],["Ao amanhecer: treine, negocie, escolha","Charnecas, cemitérios, pântanos e antigas muralhas em mapas gerados, contra 18 tipos de inimigos, elites e três chefes."],["Brasas liberam opções, não atributos","Tela vertical, salvamento automático, disposição para canhotos, marcas com formas para daltônicos e rótulos do VoiceOver."]]],"it":["Strategia di squadra al lume della lanterna","Guida un esercito nella notte","Esplora","Guida la tua squadra nell’oscurità","Guida la tua squadra nell’oscurità","La prima notte, boss compreso, è gratuita. Un unico acquisto in-app sblocca la seconda e la terza notte con i rispettivi boss. Nessun abbonamento, nessun acquisto consumabile, nessuna pubblicità.",[["I soldati combattono nella luce","Muoviti con un pollice. Fermati per piantare lo stendardo e bloccare la formazione, ma non restare troppo: le ombre si radunano."],["Scegli una carta fra tre","Raccogli olio e scegli una carta fra tre: recluta, promuovi veterani, cambia formazione, impara segnali o ottieni reliquie."],["All'alba: addestra, commercia, scegli","Brughiere, cimiteri, paludi e antichi bastioni su mappe generate, contro 18 tipi di nemici, élite e tre boss."],["Le braci sbloccano scelte, non statistiche","Formato verticale, salvataggi automatici, disposizione per mancini, simboli per daltonici ed etichette VoiceOver."]]],"ru":["Тактика отряда при свете фонаря","Веди отряд сквозь ночь","Открыть","Проведите отряд сквозь тьму","Проведите отряд сквозь тьму","Первая ночь вместе с боссом бесплатна. Одна встроенная покупка открывает вторую и третью ночи и их боссов. Без подписки, расходуемых покупок и рекламы.",[["Солдаты сражаются в свете фонаря","Управляй одним пальцем. Остановись, чтобы установить знамя и закрепить строй, но не задерживайся: тени собираются вокруг."],["Выбери одну из трёх карт","Собирай масло и выбирай одну из трёх карт: нанимай солдат, повышай ветеранов, меняй строй, изучай сигналы, получай реликвии."],["На рассвете: учи, торгуй, выбирай путь","Пустоши, кладбища, болота и старые укрепления на генерируемых картах: 18 видов врагов, элита и три босса."],["Угли открывают выбор, а не статы","Вертикальный экран, автосохранение, режим для левшей, метки формы для дальтоников и подписи VoiceOver."]]],"ar":["استراتيجية فرقة على ضوء الفانوس","قُد جيشًا على ضوء المصباح","استكشف","قُد فرقتك عبر الظلام","قُد فرقتك عبر الظلام","الليلة الأولى مجانية، بما فيها زعيمها. وتفتح عملية شراء واحدة غير استهلاكية داخل التطبيق الليلتين الثانية والثالثة وزعيميهما. لا اشتراك، ولا مشتريات استهلاكية، ولا إعلانات.",[["يقاتل جنودك داخل ضوء المصباح","تحرّك بإبهام واحد، وتوقّف لتغرس الراية وتثبّت التشكيل وترفع المصباح. لكن إن طال توقفك، تجمّعت الظلال."],["اختر بطاقة من بين ثلاث","اجمع زيت المصباح واختر بطاقة من بين ثلاث: جنّد مقاتلين جددًا، أو رقِّ قدامى المحاربين، أو غيّر التشكيل، أو تعلّم نداءات، أو احصل على آثار نادرة."],["عند الفجر: درّب، وتاجر، واختر الطريق","اعبر البراري والمقابر والمستنقعات والأسوار القديمة على خرائط مولّدة ببذور عشوائية، في مواجهة 18 نوعًا من الأعداء وأعداء النخبة وثلاثة زعماء."],["الجمرات تفتح خيارات جديدة، لا زيادات في القوة","تحكّم بإبهام واحد في الوضع العمودي، وحفظ تلقائي، وتخطيط لمستخدمي اليد اليسرى، وعلامات بالأشكال لمن يعانون عمى الألوان، وتسميات لـ VoiceOver."]]]};
const sprite="<svg class=\"symbols\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<symbol id=\"logo-lockup\" viewBox=\"0 1 247.5 40.5\"><g shape-rendering=\"geometricPrecision\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M18 20.5H0A18 18 0 0 1 18 2.5Z M19.5 22H37.5A18 18 0 0 1 19.5 40Z M0 31.75H18V40H0Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M19.5 2.5H37.5V10.75H19.5Z\"/><g transform=\"translate(48 0)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M16.7 16.15C14.88 14.78 12.35 14.04 9.38 14.04C4.1 14.04 0.33 16.98 0.33 21.55C0.33 25.89 3.19 28.1 8.62 29.59C12.19 30.57 13.09 31.46 13.09 32.95C13.09 34.63 11.55 35.67 9.14 35.67C7.5 35.67 6.03 35.08 4.8 34L1.9 38.35C3.72 39.72 6.25 40.46 9.22 40.46C14.5 40.46 18.27 37.52 18.27 32.95C18.27 28.61 15.41 26.4 9.98 24.91C6.41 23.93 5.51 23.04 5.51 21.55C5.51 19.87 7.05 18.83 9.46 18.83C11.1 18.83 12.57 19.42 13.8 20.5L16.7 16.15ZM24 14.5H29.2V29.55C29.2 33.28 31.23 35.56 34.63 35.56C38.34 35.56 40.8 32.83 40.8 28.96V14.5H46V40H40.95V37.02C39.27 39.2 36.7 40.46 33.52 40.46C27.7 40.46 24 36.58 24 30.12ZM52.5 40V14.5H57.55V17.48C59.23 15.3 61.8 14.04 64.98 14.04C70.8 14.04 74.5 17.92 74.5 24.38V40H69.3V24.95C69.3 21.22 67.27 18.94 63.87 18.94C60.16 18.94 57.7 21.67 57.7 25.54V40ZM81 14.5H86.2V40H81ZM93 40V14.5H98.2V15.47C99.57 14.73 101 14.4 102.6 14.4C105.48 14.4 107.93 15.54 109.6 17.43C111.27 15.54 113.72 14.4 116.6 14.4C121.9 14.4 126.2 18.7 126.2 24V40H121V24C121 21.57 119.03 19.6 116.6 19.6C114.17 19.6 112.2 21.57 112.2 24V40H107V24C107 21.57 105.03 19.6 102.6 19.6C100.17 19.6 98.2 21.57 98.2 24V40ZM163.5 40V14.5H168.7V15.75C170.37 14.68 172.39 14.1 174.5 14.1H176.4V19.3H174.5C171.3 19.3 168.7 21.9 168.7 25.1V40Z\"/><circle cx=\"144.8\" cy=\"27.25\" r=\"11.85\" stroke=\"currentColor\" stroke-width=\"2.8\" fill=\"none\"/><g transform=\"translate(144.8 27.25)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M-11.43 -2.91C-10.9 -6.91 -7.7 -10.24 -3.63 -11.08L-2.12 -8.88L-4.59 -6.23L-4.23 -4.44L-6.88 -3.11L-7.79 -1.07L-5.77 0.83L-4.18 0.48L-1.62 3.31L-2.35 5.78L-4.19 6.97L-4.07 8.76Q-6.49 8.35 -6.17 5.16L-8.04 3.12L-7.79 1.6L-10.19 -0.39ZM3.98 -10.87Q9.64 -9.13 11.49 -3.29L11.69 0.98L8.72 0.38L7.82 2.99L6.47 4.17L5.94 6.41L3.65 8.49L2.56 7.12L2.42 3.09L0.13 1.65L-0.61 -0.8L0.9 -3.76L4 -3.65L5.58 -2.6L7.02 -3.65L5.39 -4.85L2.27 -5.04L1.57 -6.41L4.64 -8.48Z\"/></g><circle cx=\"83.6\" cy=\"6.25\" r=\"3.75\" stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M185.3 40V23.6H190.5V40Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M187.9 1.55L194.62 11.5H191.15L197.96 20.9H177.84L184.65 11.5H181.18Z\"/></g></g></symbol>\n<symbol id=\"logo-mark\" viewBox=\"8 8 48 48\"><path stroke=\"none\" fill=\"currentColor\" d=\"M31 31H8A23 23 0 0 1 31 8Z\"/><path stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\" d=\"M33 8H56V18.6H33Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M33 33H56A23 23 0 0 1 33 56Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M8 45.4H31V56H8Z\"/></symbol>\n\n  <symbol id=\"apple\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M17.4 12.8c0-2.1 1.7-3.5 2.5-4-1.4-2-3.5-2.4-4.2-2.4-1.8-.2-3.3 1-4.2 1-.8 0-2.2-.9-3.6-.9-2.4 0-4.7 1.6-5.5 4-1.6 4.8 2 12 4.8 12 1.3 0 2.1-1 4.1-1 2 0 2.6 1 4.2 1 2.4 0 4.4-4 5-5.5-1.4-.6-3.1-2-3.1-4.2ZM15.9 1c-2.4.2-4.8 2.7-4.5 5.1 2.6.2 4.8-2.3 4.5-5.1Z\"/></symbol>\n<symbol id=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></symbol>\n<symbol id=\"down\" viewBox=\"0 0 24 24\"><path d=\"M12 3v18m-7-7 7 7 7-7\"/></symbol>\n<symbol id=\"out\" viewBox=\"0 0 24 24\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol>\n<symbol id=\"close\" viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></symbol>\n<symbol id=\"globe\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.5\" ry=\"10\"/><path d=\"M2 12h20\"/></symbol>\n<symbol id=\"pause\" viewBox=\"0 0 24 24\"><path stroke-width=\"3.5\" d=\"M8 6v12M16 6v12\"/></symbol>\n<symbol id=\"play\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5 19.5 12 7 19.5Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/></symbol>\n<symbol id=\"media\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m3 16 5.6-5.5 5.6 5.5 3-3 3.8 3.5\"/><circle cx=\"15.5\" cy=\"9\" r=\"1\"/></symbol>\n<symbol id=\"expand\" viewBox=\"0 0 24 24\"><path d=\"M9 4H4v5M4 15v5h5m6 0h5v-5m0-6V4h-5\"/></symbol>\n<symbol id=\"spark\" viewBox=\"0 0 24 24\"><path d=\"M10 4Q10.5 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4Z\" fill=\"currentColor\"/><path d=\"M19 2v6m-3-3h6\"/></symbol>\n</svg>";
const $=s=>document.querySelector(s);
const codes=Object.keys(labels);
const key=(app.id==='countdrop'?'sunimori':app.id)+'.language';
const normalize=value=>{
  const v=value?.toLowerCase().replace('_','-')||'';
  if(v.startsWith('zh'))return /hant|tw|hk|mo/.test(v)?'zh-Hant':'zh-Hans';
  if(v.startsWith('pt'))return 'pt-BR';
  return codes.find(k=>k===v.split('-')[0]);
};
const url=new URL(location.href);
let saved;
if(!app.localized)try{saved=localStorage.getItem(key)}catch{}
const locale=app.localized?document.documentElement.lang:normalize(url.searchParams.get('lang'))||normalize(saved)||'en';
const ui=labels[locale],copy=stories[locale];
const tr=(zh,en)=>locale==='zh-Hans'?zh:ui.words[en]||en;
const rootURL=()=>app.studio+'?lang='+locale;
const route=code=>code==='en'?'/':'/'+code+'/';
const other=path=>app.localized?route(locale)+path:'/'+path+'?lang='+locale;
const shotLink=i=>app.folder+(app.localized?(app.shots.includes(locale)?locale:'en')+'/':'')+app.frames[i];
const brand=()=>`<a class="brand" aria-label="Sunimori" href="${rootURL()}">${icon('logo-lockup')}</a>`;
const page=document.createElement('main'),dialog=document.createElement('dialog');
page.id='main';dialog.id='dialog';
let chapter=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,mode='',cycle=0,timer,turn;
function languageMenu(){
  return `<div class="picker" dir="ltr"><button class="lang" aria-label="${ui.language}" aria-expanded="false" aria-controls="locales">${icon('globe')}${ui.short} ▾</button>
  <div id="locales" hidden>${codes.map(code=>`<a lang="${code}" dir="auto" href="${app.localized?route(code):'?lang='+code}" aria-current="${code===locale}">${labels[code].label}</a>`).join('')}</div></div>`;
}
function bindMenu(){
  const trigger=$('.lang'),menu=$('#locales'),links=[...menu.children];
  function open(show,focus=false){
    menu.hidden=!show;trigger.setAttribute('aria-expanded',show);
    if(focus)(show?links[codes.indexOf(locale)]:trigger).focus();
  }
  trigger.onclick=()=>open(menu.hidden,true);
  document.addEventListener('click',e=>{if(!e.target.closest('.picker'))open(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.picker'))open(false)});
  menu.onkeydown=e=>{
    if(e.key==='Escape')return open(false,true);
    const index=links.indexOf(e.target);
    const target={ArrowDown:index+1,ArrowUp:index-1,ArrowLeft:index-6,ArrowRight:index+6,Home:0,End:11}[e.key];
    if(target!==undefined){e.preventDefault();links[(target+12)%12].focus()}
  };
  if(!app.localized)for(const item of links)item.onclick=()=>{try{localStorage.setItem(key,item.lang)}catch{}};
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const num=n=>String(n).padStart(2,'0');
function link(href,content,cls=''){return `<a class="${cls}" target="_blank" rel="noopener" href="${href}">${content}</a>`}
function button(act,content,label,cls=''){
  return `<button type="button" data-act="${act}" class="${cls}" aria-label="${label}" title="${label}">${content}</button>`
}
function store(){
  return link(app.appStore,icon('apple')+'<span>'+ui.appStore+'</span>','download')
}
function scene(id){
  const lumi= `<div class="garden">
     <img class="egg" src="/assets/egg.webp" alt="">
     <img class="friend" src="/assets/pet-xingpao.webp" alt="">
     <img class="pet" src="/assets/pet-bobo.webp" alt="">
     <img class="berry one" src="/assets/tile-0.webp" alt="">
     <img class="berry two" src="/assets/tile-0.webp" alt="">
    </div>`;
  const gold=`<svg class="seams" viewBox="0 0 768 432" preserveAspectRatio="none"><g>
    <path pathLength="1" d="M455 153l6 17 2 12 12 20 13 19 10 9 3 8-1 15-3 5 1 8-7 8 4 15 6 6"/>
    <path pathLength="1" d="M501 237l13-8 3 2 11-4 7-5 9 3 14-11 8-2 6-7 10-3 7 2 6-10 12-1 5-3 11 2 16-14 8-18"/>
  </g></svg>`;
  return `<div class="scene">
    <div class="painting" aria-hidden="true"><img class="cover" src="/assets/showcase/cover.webp" fetchpriority="high" alt="">
      ${id==='lumipom'?lumi:id==='kintsugi'?gold:''}
      <div class="glow"></div><div class="wave"></div>
    </div><div class="shading"></div><canvas aria-hidden="true"></canvas>
    ${id==='kotobaia'?'<button data-act="effect" class="word"></button>':''}
    <div class="action">
      ${button('effect','<i></i><span>'+copy[2]+'</span>',copy[2],'trigger')}
      <div class="response" aria-live="polite"></div>
    </div>
  </div>`;
}
function render(id){

  const language=id==='kotobaia',movie=id==='countdrop';
  const inside=language?tr('学习体验','Features'):tr('游戏玩法','Gameplay');
  const title=tr('实机画面','Screenshots');
  const header=`<header class="wrap">
    ${brand()}
    <nav class="links">
      <a href="#intro" class="here">${tr('概览','Overview')}</a>
      <a href="#inside">${inside}</a>
      ${link(other('support/'),ui.support+icon('out'))}
    </nav>
    <div class="utilities">${languageMenu()}</div>
  </header>`;
  document.body.dataset.id=id;
  document.body.classList.toggle('light',language||id==='lumipom');

  page.innerHTML=`<section id="intro" class="hero" aria-label="${app.name}">
    ${scene(id)}${header}
    <div class="lead wrap"><div class="copy">
      <p class="kicker"><i></i>${copy[0]}</p>
      <h1>${app.name.replace('&','<em>&amp;</em>')}</h1>
      <p class="pitch">${copy[1]}</p>
      <div class="ctas">${store()}${button(movie?'movie':'gallery',icon(movie?'play':'media')+tr(movie?'实机短片':language?'界面预览':'实机画面',movie?'Watch trailer':language?'App preview':'Screenshots'),movie?tr('实机短片','Watch trailer'):title,'secondary')}</div>
      <div class="availability">${app.platforms.join(' &nbsp; · &nbsp; ')}<span></span>${language?tr('可试用','Try the basics'):tr('免费下载','Free download')}</div>
    </div></div>
    <div class="base wrap">
      <a class="scroll" href="#inside">${icon('down')}${ui.scroll}</a>

      <div class="tools">${button('pause','','','round motion')}</div>
    </div>
  </section>
  <section id="inside" class="inside wrap">
    <div class="features">
      <p class="kicker"><i></i>${inside}</p>
      <h2>${copy[4]}</h2>
      <div class="chapters">${copy[6].map(([label,info],i)=>`<div class="part">
        <button data-chapter="${i}" aria-controls="part-${i}"><small>${num(i+1)}</small>${label}${icon('arrow')}</button>
        <p id="part-${i}">${info}</p>
        </div>`).join('')}</div>
    </div>
    <div class="captures"><div class="device-area" data-swipe>
      <div class="orbit"></div>
      <button data-act="gallery" class="device" aria-label="${title}"><img alt="" loading="lazy"></button>
    </div>
    <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
  </section>
  <section class="release"><div class="wrap">
    <img loading="lazy" src="/assets/showcase/icon.webp" alt="">
    <div><h2>${app.name}</h2><p>${copy[5]}</p></div>
    ${store()}
  </div></section>
  <footer class="wrap">${brand()}
   <div>${link(other('support/'),ui.support)}${link(other('privacy/'),ui.privacy)}
   ${language?link(other('terms/'),ui.terms)+link(other('website-privacy/'),ui.sitePrivacy):''}
   ${link(rootURL(),'Sunimori'+icon('out'))}</div>
   <a href="#intro">${ui.top}${icon('down','flip')}</a></footer>`;
  if(language)word();
  setChapter(0);
  effects();
  updateControls();
}
function updateControls(){
  const set=(s,name)=>{const b=$(s);b.title=name;b.setAttribute('aria-label',name)};
  document.body.classList.toggle('paused',paused);

  $('.motion').innerHTML=icon(paused?'play':'pause');
  set('.motion',paused?ui.play:ui.pause);
}
function stepper(right=false){
  return button(right?'forward':'back',icon('arrow',right?'':'flip'),right?tr('下一张','Next image'):tr('上一张','Previous image'),'round')
}
function setChapter(n){
  const len=app.frames.length;
  chapter=(n+len)%len;
  const [name,info]=copy[6][chapter];
  for(const [i,el] of [...document.querySelectorAll('.part')].entries()){
    el.querySelector('button').setAttribute('aria-expanded',i===chapter);
    el.querySelector('p').hidden=i!==chapter;
  }
  for(const el of document.querySelectorAll('.device img, .large-shot')){
    el.src=shotLink(chapter);el.alt=app.name+' · '+name;
    if(!paused)el.animate([{opacity:.25,transform:'scale(.975)'},{opacity:1,transform:'none'}],{duration:300});
  }
  for(const el of document.querySelectorAll('.step-num'))el.textContent=num(chapter+1)+'  /  '+num(len);
  if(mode==='gallery'){
    $('.caption h2').textContent=name;$('.caption p').textContent=info;
  }
}
function show(kind){
  mode=kind;
  const label=app.name;
  let content='';
  if(kind==='gallery'){
    content=`<div class="lightbox" data-swipe>
      <img class="large-shot" alt="">
      <div class="caption" aria-live="polite"><h2></h2><p></p>
      <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
    </div>`;
  }else{
    content=`<video controls playsinline autoplay muted src="/assets/video/countdrop-preview.mp4"></video>`
  }
  dialog.className=kind;
  dialog.setAttribute('aria-label',label);
  dialog.innerHTML=`<div class="modal-inner"><div class="modal-top"><strong>${label}</strong>

     ${button('close',icon('close'),ui.close,'round')}</div>${content}</div>`;
  if(kind==='gallery')setChapter(chapter);
  dialog.showModal();
  dialog.querySelector('[data-act="close"]').focus({preventScroll:true});
}
function dismiss(){
  if(dialog.open)dialog.close();
  dialog.replaceChildren();mode='';
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
const actions={
  close:dismiss,gallery:()=>show('gallery'),movie:()=>show('movie'),
  back:()=>setChapter(chapter-1),forward:()=>setChapter(chapter+1),
  pause(){paused=!paused;updateControls()},
  effect:activate
};
document.addEventListener('click',e=>{
  const target=e.target.closest('button');if(!target)return;
  const {act,chapter:n}=target.dataset;
  if(act)actions[act]();

  else if(n!==undefined)setChapter(Number(n));
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  if(mode!=='gallery'&&!e.target.closest('.inside'))return;
  e.preventDefault();
  const d=e.key==='ArrowLeft'?-1:1;
  setChapter(chapter+d);
});
let touch;
document.addEventListener('touchstart',e=>{
  const box=e.target.closest('[data-swipe]');
  touch=box&&e.touches.length===1?{box,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
    const dir=dx<0?1:-1;
    setChapter(chapter+dir);
  }
  touch=null;
},{passive:true});
reduced.addEventListener('change',e=>{paused=e.matches;updateControls()});

function word(){
  const words=[['木漏れ日','こもれび','从树叶间洒下的阳光','Sunlight through leaves'],['水面','みなも','水面','The surface of the water'],['青葉','あおば','初夏的绿叶','Fresh green leaves']];
  const [jp,kana,zh,en]=words[cycle%words.length];
  $('.word').innerHTML='<span lang="ja">'+jp+'</span><small>'+kana+'</small><i></i>'+tr(zh,en);
  $('.word').title=copy[2];
}
function activate(){
  const hero=$('.hero'),id=app.id,notice=$('.response');
  clearTimeout(timer);hero.classList.remove('engaged');void hero.offsetWidth;
  ++cycle;
  if(id==='kotobaia')word();
  if(id==='lumipom'){
    const name=['bobo','bobo-evolved','mimi','chacha'][cycle%4];
    $('.pet').src='/assets/pet-'+name+'.webp';
  }
  notice.textContent=copy[3];
  if(id==='knellpack'){
    notice.innerHTML=Array.from({length:6},(_,i)=>'<b>'+(i+1)+'</b>').join('');
    notice.setAttribute('aria-label',copy[3]);
  }
  hero.classList.add('engaged');
  if(!paused)turn();
  timer=setTimeout(()=>hero.classList.remove('engaged'),id==='knellpack'?3400:4300);
}
// One frame loop per active scene. The text and the source illustration stay sharp.
function effects(){
  const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),plane=$('.painting');
  const id=app.id,wind=id==='nightround';
  const ink=getComputedStyle(hero).getPropertyValue('--fleck').trim();
  let w,h,raf,active=true,prev=0,t=0,x=0,y=0,tx=0,ty=0;
  const dots=Array.from({length:wind?98:63},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
  const burst=[];
  function size(){
    const r=Math.min(devicePixelRatio||1,1.8);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
  }
  function pointer(e){
    if(e.pointerType!=='mouse'||paused)return;
    tx=e.clientX/hero.clientWidth-.5;ty=e.clientY/hero.clientHeight-.5;
  }
  function run(){
    if(active&&!paused&&!document.hidden&&!dialog.open&&!raf)raf=requestAnimationFrame(draw);
  }
  function draw(time){
    raf=null;
    if(!active||paused||document.hidden||dialog.open)return;
    const dt=Math.max(0,Math.min(.05,(time-prev)/1000));prev=time;t+=dt;
    const a=1-Math.exp(-dt*4);
    x+=(tx-x)*a;y+=(ty-y)*a;
    plane.style.transform='translate3d('+(-14*x)+'px,'+(-10*y)+'px,0)';
    const spotlight=id==='lamplatch'&&hero.classList.contains('engaged');
    if(spotlight){
      hero.style.setProperty('--lx',(x+.5)*100+'%');
      hero.style.setProperty('--ly',(y+.5)*100+'%');
    }
    ctx.clearRect(0,0,w,h);ctx.fillStyle=ink;
    for(const [u,v,r,p] of dots){
      const rx=(u+(wind ? .044 : .005)*t*(.4+r))%1;
      const rx2=(rx*w+Math.sin(t*.48+p)*14)-x*22*r;
      const ry=h*((v-t*.017*(r+.22))%1+1)%h+Math.sin(p+t*.68)*10;
      const q=(.36+.3*Math.sin(p+t*(.8+r)))*(.42+r*.58);
      ctx.globalAlpha=q*(rx<.4 ? .26 : 1);
      ctx.beginPath();ctx.ellipse(rx2,ry,(wind?3.5:1.5)*r+.45,r+.35,-.27,0,Math.PI*2);ctx.fill();
      if(r>.78){ctx.globalAlpha*=.12;ctx.beginPath();ctx.arc(rx2,ry,5*r,0,Math.PI*2);ctx.fill()}
    }
    for(let i=burst.length-1;i>=0;i--){
      const b=burst[i];b.life-=dt*.82;
      if(b.life<=0){burst.splice(i,1);continue}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=110*dt;
      ctx.globalAlpha=b.life;ctx.fillStyle=b.color;
      ctx.beginPath();ctx.arc(b.x,b.y,b.sz*b.life,0,Math.PI*2);ctx.fill();
    }
    run();
  }
  turn=()=>{
    const node=$('.glow').getBoundingClientRect(),c=canvas.getBoundingClientRect();
    const origin=[node.x+node.width/2-c.x,node.y+node.height/2-c.y];
    for(let i=0;i<68;i++){
      const a=Math.random()*Math.PI*2,v=30+Math.random()*Math.min(w,h)*.42;
      burst.push({x:origin[0],y:origin[1],vx:v*Math.cos(a),vy:v*Math.sin(a)-60,life:.48+Math.random()*.62,sz:Math.random()*3+.6,color:id==='countdrop'?['#ffcf42','#ff65db','#83ffff'][i%3]:ink})
    }
  };
  const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;run()});
  io.observe(hero);
  const resize=new ResizeObserver(()=>{size();run()});resize.observe(canvas);
  const observe=new MutationObserver(run);
  observe.observe(document.body,{attributeFilter:['class']});
  observe.observe(dialog,{attributeFilter:['open']});
  hero.addEventListener('pointermove',pointer);
  document.addEventListener('visibilitychange',run);
  size();run();
  return ()=>{active=false;cancelAnimationFrame(raf);io.disconnect();observe.disconnect();resize.disconnect();
    hero.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',run)};
}


const sheet=$('link[data-showcase]');
function mount(){
  if(!sheet.sheet)return;
  const oldStyles=[...document.querySelectorAll('link[rel=stylesheet]')].filter(el=>el!==sheet);
  const previous=document.body;
  const fresh=document.createElement('body');
  fresh.className='solo';
  fresh.innerHTML=sprite+'<a class="jump" href="#inside">'+ui.skip+'</a>';
  fresh.append(page,dialog);
  const root=document.documentElement;
  root.lang=locale;root.dir=locale==='ar'?'rtl':'ltr';
  try{
    sheet.media='all';
    oldStyles.forEach(el=>el.disabled=true);
    previous.replaceWith(fresh);
    render(app.id);
    bindMenu();
    const theme=$('meta[name=theme-color]');
    if(theme)theme.content=getComputedStyle(fresh).getPropertyValue('--base').trim();
    if(ui.title)document.title=ui.title;
    if(ui.description&&$('meta[name=description]'))$('meta[name=description]').content=ui.description;
    if(['#play','#worlds','#modes','#experience','#craft','#world','#game','#features','#screens','#inside'].includes(location.hash))$('#inside').scrollIntoView({behavior:'instant'});
  }catch(error){
    fresh.replaceWith(previous);
    sheet.media='not all';
    oldStyles.forEach(el=>el.disabled=false);
    throw error;
  }
}
if(sheet.sheet)mount();else sheet.addEventListener('load',mount,{once:true});

})();