/* ayi studio • Winter study | Cards for the existing .hb AI widget. */
(() => {
'use strict';
const source = document.currentScript;
const cfg = {"series":"ayi studio · 灵感收藏卡","version":6,"cardSize":[750,1050],"cardBack":"back.webp","pack":{"size":[624,1074],"sealed":"pack.webp","top":"pack-tear.webp","body":"pack-body.webp","tearLineY":0.0733},"cards":[{"no":"01","id":"winter","name":"Winter Cottage","en":"Winter Cottage","rank":"SR","rarity":"holo","fullArtImage":"01-winter.webp","foilMask":"art-mask.png","backImage":"back.webp"},{"no":"02","id":"mail","name":"Paw Post","en":"Paw Post","rank":"SR","rarity":"holo","fullArtImage":"02-mail.webp","foilMask":"art-mask.png","backImage":"back.webp"},{"no":"03","id":"roam","name":"Paper Trails","en":"Paper Trails","rank":"SSR","rarity":"ultra","fullArtImage":"03-roam.webp","foilMask":"art-mask.png","backImage":"back.webp"},{"no":"04","id":"girl","name":"Little Explorer","en":"Little Explorer","rank":"R","rarity":"rare","fullArtImage":"04-girl.webp","foilMask":"art-mask.png","backImage":"back.webp"},{"no":"05","id":"cloud","name":"Cloud Studio","en":"Cloud Studio","rank":"R","rarity":"rare","fullArtImage":"05-cloud.webp","foilMask":"art-mask.png","backImage":"back.webp"},{"no":"06","id":"westie-hug","name":"One More Hug","en":"One More Hug","rank":"UR","rarity":"secret","backImage":"06-westie-hug-before.webp","fullArtImage":"06-westie-hug-after.webp","autoFlip":false,"backFoilMask":"06-starlight.png","foilMask":"06-filigree.png","photoMask":"06-window.png"},{"no":"07","id":"westie-dream","name":"Daydream","en":"Daydream","rank":"UR","rarity":"secret","backImage":"07-westie-dream-before.webp","fullArtImage":"07-westie-dream-after.webp","autoFlip":false,"backFoilMask":"07-starlight.png","foilMask":"07-filigree.png","photoMask":"07-window.png"},{"no":"08","id":"westie-snap","name":"Say Cheese","en":"Say Cheese","rank":"UR","rarity":"secret","backImage":"08-westie-snap-before.webp","fullArtImage":"08-westie-snap-after.webp","autoFlip":false,"backFoilMask":"08-starlight.png","foilMask":"08-filigree.png","photoMask":"08-window.png"}],"totalCards":8,"firstPacks":["UR",null,"UR","UR"],"secretChance":0.09,"completeByPack":6};
const styles = ":host{display:block;min-width:0;width:100%;isolation:isolate;container:ayicard / inline-size;position:relative;line-height:1.4;font-family:\"PingFang SC\",\"Microsoft Yahei\",sans-serif;color:#403c34;text-align:left;letter-spacing:normal;white-space:normal;text-transform:none;-webkit-tap-highlight-color:transparent}\n*,*::before,*::after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton{appearance:none;border:0;background:none;padding:0;color:inherit;font:inherit;cursor:pointer;line-height:1.2;touch-action:manipulation}\nbutton:focus-visible{outline:3px solid #ad5935;outline-offset:4px}\nbutton:disabled{cursor:default}\nimg,svg{display:block;user-select:none;-webkit-user-drag:none}\nimg{width:100%;height:auto;pointer-events:none}\np,h2{padding:0;margin:0}\nmain{width:100%;background:linear-gradient(145deg,#fffbf0 0%,#f8f3e6 65%,#f3ead8);border-radius:7.4cqw;position:relative;overflow:hidden;box-shadow:inset 0 0 0 max(1px,.38cqw) #66643018;aspect-ratio:584/782}\nheader,footer,.book,.primary,.zoombar,.bar,.sound,.label{display:flex;align-items:center}\nheader{position:absolute;inset:7.35cqw 7.2cqw auto;gap:3.2cqw}\n.label{width:11.65cqw;height:11.65cqw;border-radius:3.5cqw;justify-content:center;background:#fffdf3cf}\n.label svg{width:6.35cqw;height:6.35cqw}\nh2{font:800 6.55cqw/1.3 \"Songti SC\",\"STSong\",\"Noto Serif CJK SC\",\"Source Han Serif SC\",serif;color:#334764;white-space:nowrap}\nem{font:700 6.25cqw/.98 \"Ayi Hand\",\"Kaiti SC\",cursive;color:#93463e;white-space:nowrap;transform:translate(-.65cqw,.45cqw) rotate(-2deg)}\n.sound,.icon{width:9.2cqw;height:9.2cqw;border-radius:50%;background:#fffdf586;display:grid;place-items:center;margin-left:auto}\n.sound svg,.icon svg{width:4.7cqw}\n.sub{position:absolute;top:22.9cqw;left:7.4cqw;right:4cqw;color:#565546;line-height:1.54;font-size:4.36cqw}\n.stage{position:absolute;inset:30.8cqw 0 20cqw;isolation:isolate;perspective:160cqw;user-select:none;-webkit-user-select:none}\nfooter{position:absolute;bottom:7.35cqw;left:7.3cqw;right:7.3cqw;justify-content:space-between;font-size:4.25cqw;line-height:1}\n.primary,.book{gap:1.75cqw;font-weight:600;white-space:nowrap;transition:transform .2s,background .2s}\n.primary{min-height:11.65cqw;padding:0 4.7cqw;background:#405877;color:#fffdf5;border-radius:99px;justify-content:center}\n.primary svg{width:5.3cqw}\n.book{padding:2cqw 0;font-variant-numeric:tabular-nums}\n.book span{font-weight:500}\n.book svg{width:5.8cqw;color:#78482e}\n@media(hover:hover){.primary:hover{background:#2f4561;transform:translateY(-.6cqw)}.book:hover{color:#985437}.icon:hover,.sound:hover{background:#fffdf8}}\n.primary:active,.book:active{transform:scale(.96)}\n.packstage,.fan{position:absolute;inset:0}\n.packstage{background:radial-gradient(ellipse closest-side at 50% 48%,#fffbef 0%,#f9e9c36b 70%,transparent 100%)}\n.shadow{position:absolute;left:25%;bottom:2.1%;width:50%;height:4.6%;background:radial-gradient(ellipse closest-side,#8a773e45,#80744526 63%,transparent);filter:blur(1px);transition:opacity .28s}\n.pack{position:absolute;top:4.2%;width:40.1%;left:30.55%;aspect-ratio:624/1074;perspective:125cqw;animation:float 4.2s ease-in-out infinite;touch-action:pan-y;border-radius:2cqw;cursor:pointer}\n@keyframes float{0%,100%{translate:0 0}50%{translate:0 -1.3cqw}}\n.pack .tilt{transform:rotateZ(-5.6deg) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));position:absolute;inset:0;transition:transform .17s ease-out}\n.pack:hover .tilt{transform:rotateZ(-3deg) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.02)}\n.pouch,.seal,.shine{position:absolute;inset:0;pointer-events:none;transform-origin:50% 8%}\n.pouch{filter:drop-shadow(0 1.4cqw 1.6cqw #59491315)}\n.seal{transform-origin:var(--edge,95%) 8%;transform:translateY(var(--dragY,0%)) rotate(var(--curl,0deg));transition:transform .32s cubic-bezier(.24,1.54,.4,1);z-index:1}\n.drag .seal{transition:none}\n.grip{position:absolute;left:-3%;top:-3%;width:106%;height:21%;z-index:3;cursor:grab;touch-action:none}\n.drag .grip{cursor:grabbing}\n.drag .pack,.pack:hover{animation-play-state:paused}\n.drag .tilt{transition-duration:.07s}\n.shine{background:linear-gradient(108deg,transparent 27%,#ffffff80 43%,#fffdf5be 47%,#f5d4ff61 50%,transparent 63%);background-size:320% 100%;mask:var(--pack) center/contain no-repeat;animation:sheen 5.8s 1s ease-in-out infinite;opacity:0}\n@keyframes sheen{0%{background-position:100% 0;opacity:0}10%{opacity:.68}32%{background-position:0% 0;opacity:0}100%{opacity:0}}\n.hint{position:absolute;left:9cqw;top:4cqw;color:#9e5235;font:400 4.2cqw/1.15 \"Ayi Tear\",var(--f-hand-cn, cursive);transform:rotate(-10deg);pointer-events:none}\n.hint svg{width:14.2cqw;position:absolute;left:3cqw;top:5.4cqw;transform:rotate(10deg)}\n.glimmer{position:absolute;width:var(--w);top:var(--y);left:var(--x);animation:glint 2.85s ease-in-out infinite alternate;animation-delay:var(--delay);pointer-events:none;filter:drop-shadow(0 .6cqw .9cqw #f1b5323a)}\n@keyframes glint{0%{scale:.68;opacity:.59}80%,100%{scale:1.04;opacity:1}}\n.opening .packstage{pointer-events:none}\n.opening .seal{transition:none}\n.opening .hint,.opening .shadow,.opening .shine,.opening .glimmer{opacity:0;animation:none}\n.opening .pack{animation:none}\n.opening .pouch{animation:drop .55s .15s cubic-bezier(.6,0,.8,.4) both}\n@keyframes drop{0%{transform:scale(1.025)}32%{transform:translateY(2%) scale(.98,1.02)}100%{transform:translateY(78%) rotate(18deg) scale(.75);opacity:0}}\n.burst-layer{position:absolute;display:block;inset:0;width:100%;height:100%;z-index:9;pointer-events:none}\n.fan{background:radial-gradient(ellipse closest-side at 50% 46%,#f9d99894,#f6dfb86b 72%,transparent)}\n.cardslot{position:absolute;top:20%;left:33.75%;width:32.5%;aspect-ratio:5/7;--rot:0deg;--shift:0cqw;--up:0cqw;transform:translate(var(--shift),var(--up)) rotate(var(--rot));animation:deal .84s cubic-bezier(.22,.68,.32,1) both,driftCard 3.8s ease-in-out infinite;animation-delay:0s,.84s}\n.cardslot:nth-child(1){--shift:-29cqw;--rot:-11deg;--up:6.2cqw}\n.cardslot:nth-child(2){width:38.25%;left:30.875%;z-index:3;animation-delay:.045s,1.24s}\n.cardslot:nth-child(3){--shift:29cqw;--rot:11deg;--up:6.2cqw;animation-delay:.09s,1.56s}\n@keyframes driftCard{0%,100%{translate:0 0}50%{translate:0 -2.4%}}@keyframes deal{0%{transform:translate(0,12%) rotate(-5deg) scale(.65);opacity:0}10%{opacity:1}38%{transform:translate(calc(var(--shift)*.36),-15%) rotate(calc(var(--rot)*.65)) scale(.97);opacity:1}74%{transform:translate(calc(var(--shift)*1.025),calc(var(--up) - 1.4cqw)) rotate(calc(var(--rot)*1.04)) scale(1.018);opacity:1}100%{transform:translate(var(--shift),var(--up)) rotate(var(--rot));opacity:1}\n}\n.card{position:absolute;inset:0;width:100%;height:100%;perspective:145cqw;border-radius:7%/5%;transition:scale .2s,translate .2s;touch-action:manipulation}\n.card::before{content:\"\";position:absolute;inset:.8%;border-radius:7%/5%;box-shadow:0 2.3cqw 3.6cqw #593f252b,0 .65cqw .2cqw #8c58203d,0 0 2.65cqw var(--aura,transparent)}\n.card:focus-visible{translate:0 -2cqw}\n@media(hover:hover){.cardslot:hover,.cardslot:focus-within{z-index:6}.card:hover{scale:1.045;translate:0 -2.5cqw}}\n.spin,.rotor,.side,.zoomFace{display:block;position:absolute;inset:0;border-radius:7%/5%}\n.spin,.rotor{transform-style:preserve-3d}\n.spin{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .16s ease-out}\n.rotor{transition:transform .64s cubic-bezier(.28,.76,.3,1)}\n.card.up .rotor{transform:rotateY(180deg)}\n.side{backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.5px);background-size:cover;pointer-events:none}\n.side.front{transform:rotateY(180deg) translateZ(.5px)}\n.side::after,.zoomFace::after{content:\"\";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(116deg,transparent 33%,#a4ffff82 42%,#fff8cecd 47%,#f4a8fd70 51%,transparent 61%) var(--px,85%) var(--py,40%)/255% 220%;mask:var(--mask,linear-gradient(white,white)) center/100% 100% no-repeat;opacity:var(--glare,0);mix-blend-mode:screen;transition:opacity .23s;pointer-events:none}\n.note{position:absolute;top:87%;width:100%;color:#645d4f;font-size:3.7cqw;text-align:center;pointer-events:none}\n.modal{position:absolute;inset:0;z-index:10;background:#f4f9dcef;backdrop-filter:blur(14px);padding:6cqw;animation:appear .22s ease-out}\n@keyframes appear{from{opacity:0;translate:0 1cqw}to{opacity:1;translate:0 0}}\n.bar{gap:2cqw;margin-bottom:3.2cqw}\n.bar h2{font-size:5.6cqw}\n.badge{font-size:3.5cqw;color:#776757}\n.albums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.6cqw 3.3cqw}\n.mini{position:relative;aspect-ratio:5/7;overflow:hidden;border-radius:7%/5%;filter:drop-shadow(0 1cqw 1cqw #78634621)}\n.mini[disabled]{filter:grayscale(.74);opacity:.54}\n.mini[disabled] span{position:absolute;inset:0;display:grid;place-items:center;background:#f7f8e729;color:#fff;font:bold 5.6cqw Georgia;text-shadow:0 1px 5px #3c473b}\n.modal.album{padding:4cqw 8cqw 3cqw}\n.album .bar{margin-bottom:2cqw}\n.album .albums{gap:2.25cqw 3.6cqw}\n.zoom{width:71cqw;position:relative;margin:1.9cqw auto 3cqw;aspect-ratio:5/7;perspective:160cqw}\n.zoomFace{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .16s ease-out;box-shadow:0 2.5cqw 6cqw #54412d3b}\n.zoombar{justify-content:center;gap:4cqw;font-size:3.9cqw;color:#59482d}\n.zoombar button{font-weight:600;text-decoration:underline;text-underline-offset:.6cqw}\n:host([data-paused]) *{animation-play-state:paused!important}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.opening .pouch,.burst-layer{visibility:hidden}}\ndialog{width:min(94vw,660px);max-width:96vw;max-height:94dvh;padding:18px 20px 20px;color:#3e382e;background:#fcf9ec;border:1px solid #fff9;border-radius:26px;box-shadow:0 22px 80px #261c1440;margin:auto;overflow:auto}\ndialog::backdrop{background:#251f185e;backdrop-filter:blur(7px)}\ndialog[open]{animation:appear .2s ease-out}\ndialog .bar{gap:12px;margin-bottom:14px}\ndialog .bar h2{font-size:clamp(19px,4vw,25px);white-space:normal}\ndialog .badge{font-size:15px}\ndialog .icon{width:36px;height:36px;background:#eae6d7}\ndialog .icon svg{width:19px}\ndialog .albums{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\ndialog .mini{filter:drop-shadow(0 4px 4px #5642181c)}\ndialog .mini[disabled] span{font-size:20px}\n.zoom{width:min(100%,49vh,49dvh);margin:12px auto 16px;perspective:1000px}\n.zoomFace{box-shadow:0 8px 22px #44301935}\n.zoombar{gap:16px;font-size:16px}\n.zoombar button{padding:7px;text-underline-offset:4px}\n@media(max-width:470px){dialog{padding:14px}dialog .albums{gap:12px;grid-template-columns:repeat(3,minmax(0,1fr))}}\n:host([inline]){font-family:inherit}\n:host([inline]) main{position:relative;aspect-ratio:auto;height:clamp(242px,calc(334px - 24cqw),299px);border-radius:0;background:none;box-shadow:none;overflow:visible}\n:host([inline]) header,:host([inline]) .sub{display:none}\n:host([inline]) .stage{inset:0 0 45px;container-type:size;overflow:hidden;perspective:800px}\n:host([inline]) footer{inset:auto 0 0;font-size:13px}\n:host([inline]) .primary{min-height:34px;gap:6px;padding:0 15px}\n:host([inline]) .primary svg{width:17px}\n:host([inline]) .book{gap:6px;padding:7px 0}\n:host([inline]) .book svg{width:19px}\n:host([inline]) .packstage,:host([inline]) .fan{width:min(100cqw,140cqh);margin:auto;container-type:inline-size}\n:host([inline]) .packstage{width:min(100cqw,113cqh)}\n:host([inline]) .pack{top:4.3%;width:44.5%;left:28.5%}\n:host([inline]) .hint{left:6cqw;top:6cqw;font-size:clamp(11px,4.8cqw,14px)}\n:host([inline]) .hint svg{top:6.7cqw;left:3.8cqw}\n:host([inline]) .cardslot{top:9%;--up:5cqw}\n:host([inline]) .cardslot:nth-child(2){--up:0cqw}\n:host([inline]) .note{top:auto;bottom:0;font-size:12px}\n:host([inline]) .fan .glimmer{display:none}\n:host([inline]) .spin{transition:transform .15s ease-out}\n:host([inline]) .sound-small{height:33px;width:32px;border-radius:50%;display:grid;place-items:center;margin-left:auto;margin-right:11px;color:#6a6551}\n.sound-small{display:none}\n.sound-small svg{width:17px}\n:host([inline]) .sound-small:hover{background:#fff9}\n@media(prefers-reduced-motion:reduce){dialog[open]{animation:none}:host([inline]) .spin{transition:none}}\n:host([inline]) .packstage,:host([inline]) .fan{height:100%}\n:host([inline]) .note{line-height:1.15}\n:host([inline]) .cardslot:nth-child(2){top:6.4%}\n\n/* Original photo and printed frame reflect independently. The title remains matte. */\n.photo::before{\n content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;\n -webkit-mask:var(--window) center/100% 100% no-repeat;\n mask:var(--window) center/100% 100% no-repeat;\n background:\n   radial-gradient(ellipse 40% 32% at var(--mx,50%) var(--my,50%),#fffdf1b0 0%,#fffffb52 28%,transparent 79%),\n   linear-gradient(115deg,transparent 35%,#8ce0ff32 42%,#ffc3ee70 45%,#fffce8b0 48%,#fff 49.7%,#fffceaab 50.8%,#9aeeee79 54%,#cba6f740 57%,transparent 64%)\n      var(--band,50%) 50%/250% 140% no-repeat;\n opacity:var(--glare,0);\n transition:opacity .2s ease-out;\n}\n.photo::after{z-index:2}\n.card[data-rank=\"UR\"] .front::after,.zoomFace.photo::after{\n background:\n   radial-gradient(circle at var(--mx,50%) var(--my,50%),white 1%,#ffeba5 24%,transparent 62%),\n   conic-gradient(from 39deg at var(--mx,50%) var(--my,50%),#ffb5ea,#fff4bf,#a5efff,#eed2ff,#ffce56,#fff,#ffb5ea);\n opacity:calc(var(--glare,0)*1.7);mix-blend-mode:normal;\n}\n.mini.photo{isolation:isolate}\n.card.turning .spin{animation:lift-card 620ms cubic-bezier(.28,.75,.37,1)}\n.card.turning[data-rank=\"UR\"] .spin{animation-name:lift-ur}\n.cardslot:has(.turning){z-index:7}\n.cardslot:has(.turning[data-rank=\"UR\"]){z-index:8}\n.card[data-rank=\"UR\"]:not(.up)::before{animation:warmth 2.2s ease-in-out infinite}\n@keyframes lift-card{\n 0%,100%{scale:1;translate:0 0}\n 33%{scale:1.065;translate:0 -3.8%}\n}\n@keyframes lift-ur{\n 0%,100%{scale:1;translate:0 0}\n 30%{scale:1.115;translate:0 -4%}\n 68%{scale:1.035;translate:0 -1%}\n}\n@keyframes warmth{\n 0%,100%{box-shadow:0 2cqw 3cqw #7a472340,0 0 2.2cqw #ffc24499}\n 50%{box-shadow:0 2cqw 3cqw #7a472340,0 0 3.8cqw #ffc73d,0 0 1cqw .32cqw #ffed87}\n}\n@media(prefers-reduced-motion:reduce){.burst-layer{display:none}.photo::before{transition:none}}\n\n.mini[disabled] span{inset:0;margin:auto;background:#334761ec;color:#fff9ea;border:1px solid #fff6d9;border-radius:50%;width:34%;height:auto;aspect-ratio:1/1;place-self:center;text-shadow:none}.mini[disabled]{opacity:.68}\n/* v4 · One paper surface, with the controls beside the cards on a wide shelf. */\n:host([wide]){grid-column:1/-1;min-width:0;max-width:100%}\n:host([wide]) main{\n  background-color:#f4f5f0;\n  background-image:radial-gradient(ellipse at 65% 43%,#fffdf7eb 0%,#fffdf747 43%,transparent 69%),linear-gradient(125deg,#f3f5f2,#e9eff0);\n  box-shadow:inset 0 0 0 1px #77848926;\n}\n:host([wide]) .label{background:#ffffffc7;color:#45607a}\n:host([wide]) em{color:#966454}\n:host([wide]) .packstage,:host([wide]) .fan{background:none}\n.glimmer{filter:saturate(.5) drop-shadow(0 2px 4px #cdb8894d)}\n.preview{display:none}\n@keyframes warmth{\n  0%,100%{box-shadow:0 10px 20px #4539292a,0 0 12px #e1ca937a}\n  50%{box-shadow:0 10px 18px #684d3038,0 0 24px #e7cd92bb,0 0 6px 1px #fff7e1}\n}\n.photo::before{opacity:calc(var(--glare,0)*.64)}\n.card[data-rank=\"UR\"] .front::after,.zoomFace.photo::after{opacity:calc(var(--glare,0)*.83)}\n.card:not([data-rank=\"UR\"]) .front::after,.zoomFace:not(.photo)::after{\n  background:linear-gradient(114deg,transparent 32%,#ebf5fb55 44%,#fffdf1bd 49%,#f8e5dd54 53%,transparent 61%) var(--px,85%) var(--py,40%)/255% 220%\n}\n@container ayicard (min-width: 640px){\n :host([wide]) main{--pad:clamp(23px,3.6cqw,40px);height:clamp(322px,44cqw,468px);aspect-ratio:auto;border-radius:24px}\n :host([wide]) header{display:grid;grid-template-columns:36px 1fr;grid-template-rows:35px 1fr;gap:5px 10px;inset:var(--pad) auto auto var(--pad)}\n :host([wide]) .label{width:36px;height:36px;border-radius:10px}\n :host([wide]) .label svg{width:20px;height:20px}\n :host([wide]) header h2{font-size:clamp(21px,2.6cqw,26px);letter-spacing:.025em}\n :host([wide]) em{grid-column:2;font-size:clamp(18px,2.15cqw,22px);transform:rotate(-2deg);transform-origin:left top;font-weight:700;line-height:1.25}\n :host([wide]) .sound{display:none}\n :host([wide]) .sub{inset:calc(var(--pad) + 87px) 72% auto var(--pad);font-size:clamp(14px,1.7cqw,16px);line-height:1.85;color:#565953;text-wrap:pretty}\n :host([wide]) footer{inset:auto auto var(--pad) var(--pad);display:grid;grid-template-columns:max-content 32px;gap:clamp(16px,3cqw,34px) 10px;font-size:14px;align-items:center}\n :host([wide]) .primary{grid-column:1/-1;justify-self:start;min-width:132px;min-height:43px;gap:8px;padding:0 22px;box-shadow:0 4px 13px #4b5b6b21;letter-spacing:.035em}\n :host([wide]) .primary svg{width:18px}\n :host([wide]) .book{grid-area:2/1;gap:7px;padding:6px 0;color:#475877}\n :host([wide]) .book span{padding-left:2px;font-family:Georgia,serif;font-size:16px}\n :host([wide]) .book svg{width:20px;color:inherit}\n :host([wide]) .sound-small{grid-area:2/2;display:grid;place-items:center;color:#5c6776;width:32px;height:32px;border-radius:50%;background-color:#fff9}\n :host([wide]) .stage{inset:10px 1.8% 10px 28%;container-type:size;perspective:1180px}\n :host([wide]) .fan,:host([wide]) .packstage{width:min(100cqw,171cqh);height:100%;margin:auto;container-type:inline-size}\n :host([wide]) .pack{width:29%;left:35.5%;top:calc(50% - 24.96cqw);border-radius:12px}\n :host([wide]) .pouch{filter:drop-shadow(0 8px 9px #56412735)}\n :host([wide]) .shadow{width:55%;left:22.5%;bottom:3%;opacity:.68}\n :host([wide]) .hint{left:13%;top:4%;font-size:clamp(14px,2.85cqw,20px);color:#97614c;letter-spacing:.04em}\n :host([wide]) .hint svg{width:12.8cqw;top:3.7cqw;left:7cqw;stroke-width:2}\n :host([wide]) .preview{display:block;position:absolute;width:24%;top:calc(51% - 16.8cqw);left:17%;transform:rotate(-14deg);filter:drop-shadow(0 5px 7px #59483432);transition:opacity .16s,transform .25s;pointer-events:none}\n :host([wide]) .preview.right{left:59%;transform:rotate(13deg)}\n :host([wide]) .opening .preview{opacity:0;transform:scale(.8)}\n :host([wide]) .packstage .glimmer{width:calc(var(--w) * .62)}\n :host([wide]) .packstage .glimmer:nth-last-child(1){left:87%}\n :host([wide]) .packstage .glimmer:nth-last-child(3){left:10%}\n :host([wide]) .packstage .glimmer:nth-last-child(5){left:83%;top:16%}\n :host([wide]) .fan .glimmer{display:none}\n :host([wide]) .cardslot{width:29.1%;left:35.45%;top:calc(50% - 21.5cqw - 11px)}\n :host([wide]) .cardslot:nth-child(1){--shift:-32.4cqw;--rot:-3.2deg;--up:2cqw}\n :host([wide]) .cardslot:nth-child(2){width:30.8%;left:34.6%}\n :host([wide]) .cardslot:nth-child(3){--shift:32.4cqw;--rot:3.2deg;--up:2cqw}\n :host([wide]) .card::before{box-shadow:0 8px 14px #47371e25,0 2px 1px #91634023,0 0 14px var(--aura,transparent)}\n :host([wide]) .note{top:auto;bottom:2.2%;font-size:13px;line-height:1.4;color:#5c6367;letter-spacing:.06em}\n}\n@container ayicard (min-width: 440px) and (max-width: 639.99px){\n :host([wide]) main{border-radius:24px;height:calc(72cqw + 184px);aspect-ratio:auto}\n :host([wide]) header{inset:24px 26px auto;gap:12px}\n :host([wide]) header h2{font-size:22px}\n :host([wide]) em{font-size:21px}\n :host([wide]) .label,:host([wide]) .sound{width:36px;height:36px;border-radius:11px}\n :host([wide]) .sound svg,:host([wide]) .label svg{width:20px;height:20px}\n :host([wide]) .sub{inset:74px 26px auto;font-size:16px}\n :host([wide]) .stage{inset:107px 6% 77px;container-type:inline-size}\n :host([wide]) footer{inset:auto 26px 22px;font-size:15px}\n :host([wide]) .book{padding:7px 0}\n :host([wide]) .book svg,:host([wide]) .primary svg{width:19px}\n :host([wide]) .primary{min-height:40px;padding:0 19px}\n :host([wide]) .note{font-size:14px}\n}\n@media(prefers-reduced-motion:reduce){.preview{transition:none}}\n\n/* UR foil follows the painted gold and jewels. Photo paper has its own quieter light. */\n.card[data-rank=\"UR\"] .side::after,.zoomFace[data-rare]::after,.mini.photo::after{\n content:\"\";position:absolute;inset:0;pointer-events:none;border-radius:inherit;\n background:\n  radial-gradient(ellipse 22% 16% at var(--mx,50%) var(--my,50%),#fffde8 0%,#ffefa7a6 30%,transparent 95%),\n  linear-gradient(112deg,transparent 33%,#ffd89565 39%,#fff8cdf5 46%,#ffffff 49%,#fff3c2b3 52%,#cde5f459 56%,transparent 63%) var(--band,48%) 50%/250% 140% no-repeat;\n -webkit-mask:var(--mask) center/100% 100% no-repeat;\n mask:var(--mask) center/100% 100% no-repeat;\n opacity:calc(var(--glare,0) * 1.56);mix-blend-mode:screen;transition:opacity .26s\n}\n.side.front.photo::before,.zoomFace.photo::before,.mini.photo::before{\n background:\n  radial-gradient(ellipse 38% 21% at var(--mx,50%) var(--my,50%),#fffdefa6,transparent 90%),\n  linear-gradient(113deg,transparent 37%,#bce0ff3b 42%,#fff9e6bf 49%,#fffdfdfc 50%,#ffdeeb61 52%,transparent 60%) var(--band,50%) 50%/255% 160% no-repeat;\n opacity:calc(var(--glare,0)*.46);mix-blend-mode:screen\n}\n@media(prefers-reduced-motion:reduce){.card[data-rank=\"UR\"] .side::after,.zoomFace[data-rare]::after,.mini.photo::after{transition:none}}\n\n.book.complete svg{color:#99662e}\n.book.complete span{font-weight:700}\n.book.complete{color:#80502e}\n.badge.complete{color:#875434}\n.book.complete span::after{content:\"✦\";font-size:.84em;margin-left:.25em;color:#a67537}\n@media (prefers-reduced-motion:no-preference){.book.celebrate svg{animation:album-glow .95s ease-in-out 2}}\n@keyframes album-glow{0%,100%{scale:1}40%{scale:1.18;filter:drop-shadow(0 0 4px #ebb258)}}\n";
const embeddedFiles = null;
const demo = source.hasAttribute('data-demo');
const base = embeddedFiles ? null : new URL('assets/',source.src || location.href);
const file = (key, retryToken) => {
 if(embeddedFiles)return embeddedFiles[key];
 const url=new URL(key,base);url.searchParams.set('v','20261215-loadfix');
 if(retryToken)url.searchParams.set('_retry',retryToken);
 return url.href;
};
const imagePromises=new Map();
function preloadImage(key,retryToken){
 const src=file(key,retryToken);
 if(imagePromises.has(src))return imagePromises.get(src);
 const promise=new Promise((resolve,reject)=>{
  const image=new Image();let settled=false;
  const finish=error=>{
   if(settled)return;settled=true;clearTimeout(timer);
   if(error)reject(error);else resolve(src);
  };
  const timer=setTimeout(()=>finish(new Error('卡片图片加载超时')),12000);
  image.onload=()=>{
   if(typeof image.decode==='function')image.decode().then(()=>finish(),finish);
   else finish();
  };
  image.onerror=()=>finish(new Error('卡片图片加载失败'));
  image.decoding='async';image.src=src;
 });
 const cached=promise.catch(error=>{imagePromises.delete(src);throw error;});
 imagePromises.set(src,cached);
 return cached;
}
async function preloadImages(keys){
 let lastError;
 for(let attempt=0;attempt<2;attempt++){
  const retryToken=attempt?String(Date.now()):'';
  try{await Promise.all([...new Set(keys)].map(key=>preloadImage(key,retryToken)));return;}
  catch(error){lastError=error;}
 }
 throw lastError||new Error('卡片图片加载失败');
}
const cards = cfg.cards;
const STORE = demo ? 'ayi.card.demo.2' : 'ayi.card.collection.2';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pick = a => a[Math.floor(Math.random()*a.length)];
const clamp = (n,l=0,h=1) => Math.min(h,Math.max(l,n));
const svg = s => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>';
const magic = svg('<path d="M15 4V2m0 8V8m-4-2H9m12 0h-2m-1.5-3.5L16 4m-1.5 4.5L16 10M3 21l12-12"/>');
const spark = svg('<path stroke="none" fill="currentColor" d="M15 0Q16 8 24 9Q16 10 15 18Q14 10 6 9Q14 8 15 0ZM5 11Q6 16.5 11 17Q6 18 5 23Q4 18 0 17Q4 16.5 5 11Z"/>');
const book = svg('<path d="M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4Q17 2 12 5v15"/>');
const closeIcon=svg('<path d="M5 5l14 14M19 5 5 19"/>');
const soundIcon=on=>svg('<path d="M11 4L5 9H2v6h3l6 5z"/>'+(on?'<path d="M15 8q4 4 0 8M18 4q8 8 0 16"/>':'<path d="M16 9l6 6m0-6-6 6"/>'));
const stars=arr=>arr.map(([x,y,w],i)=>'<span class="glimmer" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--delay:-'+(i*.83)+'s"><svg viewBox="0 0 48 48"><path d="M24 0Q26 22 48 24Q26 26 24 48Q22 26 0 24Q22 22 24 0" fill="#e8ab34"/><path d="M24 6Q24 24 42 24Q24 24 24 42Q24 24 6 24Q24 24 24 6" fill="#fffce5"/></svg></span>').join('');
// Reopening Hobbies reuses this document's collection. A reload starts a fresh run.
const seen = new Set();
try {
  localStorage.removeItem(STORE);
  localStorage.removeItem(STORE + '.packs.v2');
} catch { /* Storage may be disabled. The collection lives in memory. */ }
const catalog=new Map(cards.map(c=>[c.id,c]));
const secrets=cards.filter(c=>c.rank==='UR');
function newRun(){
 const order=secrets.map(c=>c.id);
 for(let i=order.length-1;i>0;--i){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return {order,completed:0,pending:null};
}
const run = newRun();
// By pack 4 all URs have appeared. Pack 2 contains three unique regulars,
// so at most two regulars can still be missing, even if pack 6 rolls a UR.
// Keep every new card, UR and revealed card. Replace only duplicate regulars.
function fillRegularGaps(hand){
  if(run.completed+1<cfg.completeByPack||seen.size===cards.length)return hand;
  const missing=cards.filter(c=>c.rank!=='UR'&&!seen.has(c.id)&&!hand.some(d=>d.id===c.id));
  if(!missing.length)return hand;
  return hand.map(c=>{
    if(!missing.length||c.rank==='UR'||!seen.has(c.id))return c;
    return missing.shift();
  });
}
function deal(){
 if(run.pending)return run.pending.ids.map(id=>catalog.get(id));
 // The first four packs use one shuffled, non-repeating set of photo cards.
 const i=run.completed, schedule=cfg.firstPacks;
 let secret=null;
 if(i<schedule.length){
   if(schedule[i]==='UR'){
     const index=schedule.slice(0,i).filter(x=>x==='UR').length;
     secret=catalog.get(run.order[index]);
   }
 }else if(Math.random()<cfg.secretChance)secret=pick(secrets);
 const pool=cards.filter(c=>c.rarity!=='secret'), out=[];
 const weights={rare:5,holo:3,ultra:1};
 while(out.length<(secret?2:3)){
   let ticket=Math.random()*pool.reduce((n,c)=>n+weights[c.rarity],0);
   let i=pool.findIndex(c=>(ticket-=weights[c.rarity])<0);
   out.push(...pool.splice(i,1));
 }
 if(secret)out.splice(1,0,secret);
 const hand=fillRegularGaps(out);
 run.pending={ids:hand.map(c=>c.id),up:[]};
 return hand;
}
function reveal(c){
 if(!run.pending||run.pending.up.includes(c.id)||!run.pending.ids.includes(c.id))return false;
 const wasComplete=seen.size===cards.length;
 seen.add(c.id);
 run.pending.up.push(c.id);
 if(run.pending.up.length===run.pending.ids.length){
  run.completed++;run.pending=null;
 }
 return !wasComplete&&seen.size===cards.length;
}
let ctx=null, audible=true;
function sound(notes){
 if(!audible)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!ctx||ctx.state==='closed')ctx=new AC();
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  notes.forEach((freq,i)=>{
   const v=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.065;
   v.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.044,t+.012);
   g.gain.exponentialRampToValueAtTime(.0001,t+.29);
   v.connect(g).connect(ctx.destination);v.start(t);v.stop(t+.3);
  });
 }catch{audible=false}
}
// Independent, card-sized interpretation of PRISM's opening and reveal events.
// https://github.com/Lone3m-tech/prism-holo-pack  src/main.js
// Units relative to the pack keep the motion inside the AI tile.
function createBursts(stage,canvas){
 const g=canvas.getContext('2d'),coarse=matchMedia('(pointer:coarse)');
 const palette=['#dda89d','#e7c095','#ebd9ac','#a4bdaa','#9dbed2','#bcacc9','#e8c2cb','#ffffff'];
 const profiles={
   pack:{rings:['#a6cad5','#e8c2cb'],sparks:[42,24],time:.5,reach:1.48},
   UR:{rings:['#dcb2ae','#eed498','#aac8d6'],sparks:[58,34],time:.58,reach:1.27},
   SSR:{rings:['#dfc58e','#fffffd'],sparks:[40,24],time:.5,reach:1.08},
   SR:{rings:['#b5c9db'],sparks:[24,15],time:.42,reach:.85},
   R:{rings:['#ead2a8'],sparks:[15,10],time:.4,reach:.72}
 };
 const rand=(a,b)=>a+(b-a)*Math.random(),tau=Math.PI*2;
 let frame=0,groups=[],impact=null,w=0,h=0;
 function stop(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;groups=[];impact?.cancel();impact=null;
   if(g)g.clearRect(0,0,w,h);
 }
 function size(){
   const scale=Math.min(2,devicePixelRatio||1);
   w=canvas.clientWidth;h=canvas.clientHeight;
   if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
     canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
   }
   g.setTransform(scale,0,0,scale,0,0);
 }
 function play(target,rank){
   if(!g||motion.matches||!target.isConnected||!target.offsetWidth)return;
   size();
   const view=canvas.getBoundingClientRect(),rect=target.getBoundingClientRect();
   if(!view.width||!view.height)return;
   const opening=rank==='pack', profile=profiles[rank];
   const unit=(rect.width/view.width)*w, m=coarse.matches?1:0;
   const x=w*(rect.left+rect.width*.5-view.left)/view.width;
   const y=h*(rect.top+rect.height*(opening ? .135 : .48)-view.top)/view.height;
   const parts=[],jets=[];
   const colors=opening?palette:profile.rings.concat('#fff','#fff3bd');
   for(let i=0;i<profile.sparks[m];i++){
     const theta=rand(0,tau),speed=unit*rand(1.1,4.5);
     parts.push({x,y,dx:speed*Math.cos(theta),dy:speed*Math.sin(theta)-.24*unit,
       life:rand(.34,rank==='UR' ? .88 : .7),delay:rand(0,.045),radius:unit*rand(.012,.038),
       start:theta,spin:rand(-7,7),color:pick(colors),shape:i%3});
   }
   if(opening){
     // Immediate foil splash followed by a lighter delayed spray.
     const count=m?120:210;
     for(let i=0;i<count;i++){
       const side=rand(-1,1);
       parts.push({x:x+side*unit*.37,y:y+rand(0,.1)*unit,
         dx:unit*(side*rand(1.1,4.1)+rand(-.65,.65)),dy:unit*rand(-2.6,.45),
         radius:unit*rand(.012,.033),start:rand(0,tau),spin:rand(-10,10),
         delay:i<48?0:rand(.01,.22),life:rand(.85,1.46),shape:3+i%3,color:palette[i%palette.length]});
     }
     for(let i=0;i<32;i++){
       jets.push({angle:(i+rand(.1,.9))*tau/32,len:rand(.76,1.93),width:rand(.008,.047),color:palette[i%palette.length]});
     }
   }
   groups.push({time:performance.now(),unit,x,y,profile,parts,jets,end:opening?1.72:.96});
   if(opening||rank==='UR'||rank==='SSR'){
     impact?.cancel();
     const force=rank==='UR'?1:.58;
     impact=stage.animate([[0,0],[-2,1],[2.5,-2],[-1.6,1],[.8,.5],[-.3,-.2],[0,0]].map(([a,b])=>({
        transform:'translate3d('+a*force+'px,'+b*force+'px,0)'
     })),{duration:245,easing:'ease-out'});
   }
   if(!frame)frame=requestAnimationFrame(tick);
 }
 function tick(now){
   frame=0;
   if(motion.matches||!stage.isConnected||stage.getRootNode().host?.hasAttribute('data-paused')){stop();return}
   g.clearRect(0,0,w,h);
   groups=groups.filter(effect=>{
     const age=Math.max(0,(now-effect.time)/1000);
     if(age>effect.end)return false;
     draw(effect,age);return true;
   });
   if(groups.length)frame=requestAnimationFrame(tick);
 }
 function draw({unit,x,y,parts,jets,profile},age){
   g.save();g.translate(x,y);
   if(jets.length&&age<.43){
     const p=age/.43, outer=1-Math.pow(1-p,4);
     g.globalAlpha=.83*(1-p);
     for(const j of jets){
       g.save();g.rotate(j.angle);
       const far=unit*j.len*outer,near=unit*j.len*p*p;
       const beam=g.createLinearGradient(near,0,far+.1,0);
       beam.addColorStop(0,'#fffff3');beam.addColorStop(.52,j.color);beam.addColorStop(1,j.color+'00');
       g.fillStyle=beam;g.beginPath();g.moveTo(near,0);g.lineTo(far,-far*j.width);g.lineTo(far,far*j.width);g.fill();g.restore();
     }
   }
   if(age<.27){
     const p=age/.27,r=unit*(.21+.76*p);
     const flash=g.createRadialGradient(0,0,0,0,0,r);
     flash.addColorStop(0,'#fff');flash.addColorStop(.48,'#fff1accc');flash.addColorStop(1,'#fffbc000');
     g.fillStyle=flash;g.globalAlpha=.88*(1-p);g.fillRect(-r,-r,r*2,r*2);
   }
   profile.rings.forEach((color,i)=>{
     const p=(age-.055*i)/profile.time;
     if(p<0||p>=1)return;
     const r=unit*(.13+(profile.reach+.18*i-.13)*(1-(1-p)**3));
     g.globalAlpha=.97*(1-p)**1.3;g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=5;
     g.lineWidth=Math.max(.65,unit*(.029-i*.005)*(1-p));
     g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
   });
   g.restore();
   for(const part of parts){
     const t=age-part.delay,p=t/part.life;
     if(p<0||p>=1)continue;
     const foil=part.shape>=3,sp=part.start;
     // Closed-form drag plus drift. No simulation or rendering between bursts.
     const travel=foil?(1-Math.exp(-2.25*t))/2.25:t*(1-.29*p);
     const u=part.x+part.dx*travel+(foil?unit*.083*Math.sin(t*12+sp)*p:0);
     const v=part.y+part.dy*travel+unit*t*t*(foil?2.22:1.58);
     if(u<-16||u>w+16||v<-16||v>h+16)continue;
     const r=part.radius*(foil?1:1-p*.72);
     g.save();g.translate(u,v);g.rotate(sp+t*part.spin);
     g.globalAlpha=(foil ? .92 : 1)*clamp((1-p)*2.5);g.fillStyle=part.color;
     if(foil){
       g.scale(1,.12+.88*Math.abs(Math.cos(15*t+sp)));
       if(part.shape===3){g.beginPath();g.arc(0,0,r,0,tau);g.fill()}
       else g.fillRect(-r,-r*.65,r*(part.shape===4?2:3.2),r*1.3);
     }else if(part.shape===0){
       g.beginPath();g.moveTo(-r*2.7,0);g.lineTo(0,-r*.55);g.lineTo(r*1.7,0);g.lineTo(0,r*.55);g.fill();
     }else{
       g.beginPath();g.moveTo(0,-r*1.9);
       for(let k=0;k<4;k++){g.quadraticCurveTo(r*.18,-r*.18,r*1.9,0);g.rotate(Math.PI*.5)}
       g.fill();
     }
     g.restore();
   }
 }
 return {play,stop};
}

function tilt(ev,element,limit=12){
 if(ev.pointerType==='touch')return;
 const b=element.getBoundingClientRect(),x=clamp((ev.clientX-b.left)/b.width),y=clamp((ev.clientY-b.top)/b.height);
 const style=element.style;
 if(!motion.matches){
  style.setProperty('--rx',((.5-y)*limit)+'deg');
  style.setProperty('--ry',((x-.5)*limit*1.4)+'deg');
 }
 style.setProperty('--mx',(x*100)+'%');
 style.setProperty('--my',(y*100)+'%');
 style.setProperty('--band',(50-(x-.5)*61-(y-.5)*32)+'%');
 style.setProperty('--px',((1-x)*100)+'%');
 style.setProperty('--py',((1-y)*100)+'%');
 style.setProperty('--glare','.53');
}
function untilt(node){
 node.style.removeProperty('--rx');node.style.removeProperty('--ry');
 node.style.removeProperty('--glare');
}
const fonts=[];
if(window.FontFace){
 const hint=new FontFace('Ayi Tear','url(data:font/ttf;base64,AAEAAAANAIAAAwBQR1NVQkR0THUAAAEMAAAAHk9TLzJVfwLgAAACFAAAAGBjbWFwXOUqBQAAAcgAAABMZ2FzcAAAABAAAADkAAAACGdseWbk+LQkAAAElAAAAnhoZWFkHB0+KgAAAZAAAAA2aGhlYQdSB3IAAAFsAAAAJGhtdHgOGgDpAAAA+AAAABRsb2NhAeICTAAAAOwAAAAMbWF4cAAfALsAAAEsAAAAIG5hbWUqrUmCAAACdAAAAiBwb3N0/58AMgAAAUwAAAAgcHJlcGgGjIUAAADcAAAAB7gB/4WwBI0AAAEAAf//AA8AAAAkAKYA7AE8ATwCWABuA5gAIAOYADMDmAAoAPoAAAABAAAACgAcABwAAURGTFQACAAEAAAAAP//AAAAAAAAAAEAAAAFAJMAEQAmAAUAAQAAAAAAAAAAAAAAAAADAAEAAwAAAAAAAP+cADIAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAADcP+IAAAESP/J/7UEFgPoAAAAAAAAAAAAAAAAAAAABQABAAAAAgBCQxHJAF8PPPUAAwPoAAAAANOEGlkAAAAA5aHfs//J/2gEFgORAAAABgACAAAAAAAAAAAAAgAAAAMAAAAUAAMAAQAAABQABAA4AAAACgAIAAIAAgAgZJWP2ZHM//8AAAAgZJWP2ZHM////5JtscCluNwABAAAAAAAAAAAAAAAEA5EBkAAFAAACigJYAAAASwKKAlgAAAFeADIBMwAAAAAAAAAAAAAAAAAAAAMIAQAAAAAAEgAAAABaWUVDAMAAIJHMA3D/iAAAA5EAmAAEAAEAAAAAAgACvAAAACAAAQAAAAgAZgADAAEECQAAALoBAAADAAEECQABABgA6AADAAEECQACAA4A2gADAAEECQADADwAngADAAEECQAEACgAdgADAAEECQAFABoAXAADAAEECQAGACYANgADAAEECQAOADYAAABoAHQAdABwAHMAOgAvAC8AbwBwAGUAbgBmAG8AbgB0AGwAaQBjAGUAbgBzAGUALgBvAHIAZwBaAEMATwBPAEwASwB1AGEAaQBMAGUALQBSAGUAZwB1AGwAYQByAFYAZQByAHMAaQBvAG4AIAAyAC4AMAAwADEAWgBDAE8ATwBMACAASwB1AGEAaQBMAGUAIABSAGUAZwB1AGwAYQByADIALgAwADAAMQA7AFoAWQBFAEMAOwBaAEMATwBPAEwASwB1AGEAaQBMAGUALQBSAGUAZwB1AGwAYQByAFIAZQBnAHUAbABhAHIAWgBDAE8ATwBMACAASwB1AGEAaQBMAGUAQwBvAHAAeQByAGkAZwBoAHQAIAAyADAAMQA4ACAAVABoAGUAIABaAEMATwBPAEwAIABLAHUAYQBpAEwAZQAgAFAAcgBvAGoAZQBjAHQAIABBAHUAdABoAG8AcgBzACAAKABoAHQAdABwAHMAOgAvAC8AZwBpAHQAaAB1AGIALgBjAG8AbQAvAGcAbwBvAGcAbABlAGYAbwBuAHQAcwAvAHoAYwBvAG8AbAAtAGsAdQBhAGkAbABlACkABQBuAIIB/gISAAMABgAJAAwADwAAJSERIQc3IQcRNxcRBwchJwH+/nABkMiC/vwegr6CoAEEgoIBkKqCHv78goIBBIKgggAABwAg/8sDdwMFABcAKQBAAEQASABMAFAAADc3JzcXAyM1MzUzFTM3FwczFSMDMwcnBzc3ETc3FwcVNxcHEwcDBxUHBwE3JzcXNxcHFzcXBxcHJzcXJwcnNycHJTM3IxU3NyMXFzcHFzcXB/pHMgIvARwbX0sCXwIjJQYeA6xj+jQlvBSXlwksDl8OFQE1/YxNAl0CLQs2Ax4tSQU4ZRIsAjQuYAREAWZHAUhFAUYBQQFCFzlcOAd6AV4BAWleTExfAV5e/pJeA6gK0AHiLihcH2sPXQT+PwIBugL8C9QChwlwA2gGXQesEVIo5C4UXQl2HFI11AgSQNgJMs4BPQngS0dKAAADADP/wgNlAw8AEwAXACUAACUnByc3JzcXNwUnNyc3FzcXBwcXASc3FwMXJRcFJycHJxMnNxcXAvjEmEiaZD1if/6hCLkpVTn5CTm5x/2soTehRIQB+xH98CR6HFqBjyO3HHGsvjy/WUdXniBeEVUqdhdeBeeuAYV1THX9+mFWXFoHW1odAZY5V0g6AAQAKP/NA3ADAwAbAB8AJwArAAAlJxclFwUnJScnNxcnByc1Byc3NTcFFwMHBxcXATcnJwUXNzcjFzcXBTcnBwLR0QMBaQT8vAQBfQTiBdoE9DIZAxwwAlkwHCztBNr9/b4EugEfA8IT3wSoA/45xAPBfQtRC1wZXAtaDV4MWRAudQFfAZwvATL+tyoQZQwBYAdhAb09DexdB19YDUAHAA==)');
 fonts.push(hint.load().then(f=>document.fonts.add(f)));

 const font=new FontFace('Ayi Hand','url("'+file('ink.ttf')+'")',{weight:'700'});
 fonts.push(font.load().then(f=>document.fonts.add(f)));
}
const readyFonts=Promise.allSettled(fonts);
for(const key of [cfg.pack.top,cfg.pack.body,cfg.pack.sealed,cfg.cardBack,cards[1].fullArtImage,cards[4].fullArtImage]){
 preloadImage(key).catch(()=>{});
}
const tag='ayi-card-pack';
if(customElements.get(tag))return;
class Pack extends HTMLElement{
 connectedCallback(){
   if(this.stop)return;
   this.stop=new AbortController();
   const signal=this.stop.signal;
   const shadow=this.shadowRoot||this.attachShadow({mode:'open'});
   const $=s=>shadow.querySelector(s),self=this;
   const events=(target,event,fn,opts={})=>target.addEventListener(event,fn,{signal,...opts});
   const delays=new Set();
   function later(fn,ms){
    const t=setTimeout(()=>{delays.delete(t);if(self.isConnected&&!signal.aborted)fn()},motion.matches?0:ms);
    delays.add(t);
   }
   shadow.innerHTML=`<style>${styles}</style>
    <main style="visibility:hidden">
     <header><span class="label">${magic}</span><h2>AI 创作</h2><em>make with AI</em><button class="sound" type="button"></button></header>
     <p class="sub" aria-live="polite"></p>
     <div class="stage">
      <div class="packstage">
       <div class="shadow"></div>
       <img class="preview left" alt="" aria-hidden="true"><img class="preview right" alt="" aria-hidden="true">
       <button class="pack" type="button" aria-label="撕开卡包，抽三张卡">
        <span class="tilt"><img class="pouch" alt=""><img class="seal" alt=""><span class="shine"></span><span class="grip"></span></span>
       </button>
       <div class="hint">撕这里<svg viewBox="0 0 70 41" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><path d="M5 4Q11 33 61 30M51 20L63 30L52 38"/></svg></div>
       ${stars([[79,22,9],[76,34,4.8],[16,48,6],[10,67,8.4],[81,68,3.3]])}
      </div>
      <div class="fan" hidden></div>
      <canvas class="burst-layer" aria-hidden="true"></canvas>
     </div>
     <footer><button type="button" class="primary"></button><button type="button" class="sound-small"></button><button type="button" class="book">${book}图鉴 <span></span></button></footer>
    </main>
    <dialog aria-label="卡片图鉴"></dialog>`;
   const main=$('main'),pack=$('.pack'),seal=$('.seal'),grip=$('.grip'),stage=$('.stage'),fan=$('.fan'),wrap=$('.packstage'),btn=$('.primary'),modal=$('dialog');
   const intro=this.hasAttribute('inline')?(this.closest('section')?.querySelector(':scope > p')||$('.sub')):$('.sub');
   const previous=intro.textContent;
   const previousAria=intro.getAttribute('aria-live');
   intro.setAttribute('aria-live','polite');
   if(intro!==$('.sub'))$('.sub').hidden=true;
    const entryImages=[cfg.pack.sealed,cfg.pack.top,cfg.pack.body,cfg.cardBack];
   if(this.hasAttribute('wide')){
      entryImages.push(cards[1].fullArtImage,cards[4].fullArtImage);
     $('.preview.left').src=file(cards[1].fullArtImage);
     $('.preview.right').src=file(cards[4].fullArtImage);
   }
   $('.pouch').src=file(cfg.pack.body);seal.src=file(cfg.pack.top);
   pack.style.setProperty('--pack','url("'+file(cfg.pack.sealed)+'")');
    let phase='loading',drag=null,hand=[],uncovered=new Set(),blockClick=false,batch=false;
   const say=s=>intro.textContent=s;
   let justCompleted=false;
   const count=()=>{
     const total=cards.length,complete=seen.size===total;
     $('.book span').textContent=seen.size+'/'+total;
     $('.book').classList.toggle('complete',complete);
     $('.book').setAttribute('aria-label','图鉴，'+(complete?'已集齐全部 '+total+' 张':'已收集 '+seen.size+' 张，共 '+total+' 张'));
   };
   const action=text=>btn.innerHTML=spark+'<span>'+text+'</span>';
   const showSound=()=>shadow.querySelectorAll('.sound,.sound-small').forEach(b=>{
     b.innerHTML=soundIcon(audible);b.setAttribute('aria-label',audible?'关闭音效':'开启音效');b.setAttribute('aria-pressed',String(audible));
   });
    showSound();count();say('正在准备卡包…');action('正在准备');btn.disabled=true;pack.disabled=true;
    async function prepareEntryAssets(){
     phase='loading';btn.disabled=true;pack.disabled=true;action('正在准备');say('正在准备卡包…');
     try{
      await Promise.all([readyFonts,preloadImages(entryImages),
       Promise.allSettled([
        document.fonts.load('400 16px "ZCOOL KuaiLe"',main.textContent),
        document.fonts.load('800 18px "Noto Serif SC"','AI 创作')
       ])]);
      main.style.visibility='';
     }
     catch(error){
      if(!self.isConnected)return;
      console.warn('[ayi-card-pack] 卡包素材加载失败',error);
      main.style.visibility='';phase='asset-error';btn.disabled=false;pack.disabled=true;action('重试加载');say('卡包素材暂时没有加载成功，点击重试。');
      return;
     }
     if(!self.isConnected||signal.aborted)return;
     phase='sealed';warmHand();btn.disabled=false;pack.disabled=false;action('拆一包');say('拆一包，看看我的 AI 作品。');
    }
   shadow.querySelectorAll('.sound,.sound-small').forEach(b=>events(b,'click',()=>{audible=!audible;sound([622,932]);showSound()}));
   const fx=createBursts(stage,$('.burst-layer'));
   function photoGlare(node,c,isPhoto){
    node.classList.toggle('photo',isPhoto);
    if(isPhoto)node.style.setProperty('--window','url("'+file(c.photoMask || c.backFoilMask)+'")');
    else node.style.removeProperty('--window');
   }
   function highlight(node,limit){
    node.onpointerenter=node.onpointermove=e=>tilt(e,node,limit);
    node.onpointercancel=node.onpointerleave=()=>untilt(node);
   }
   function makeStarFoil(node,key){
    if(key)node.style.setProperty('--mask','url("'+file(key)+'")');
   }
   function flip(el,c){
    if(phase!=='spread'||modal.open)return;
    if(uncovered.has(c.id)){if(!el.classList.contains('turning'))zoom(c,false);return}
    uncovered.add(c.id);el.classList.add('up','turning');
    if(reveal(c)){
      justCompleted=true;
      $('.book').classList.add('celebrate');
      say('恭喜，8 张卡片全部集齐！');
    }
    count();
    el.setAttribute('aria-label',c.en+'，查看大图');
    sound(c.rank==='UR'?[587,740,880,1175]:[523,784]);
    if(!justCompleted&&c.rank==='UR')say('隐藏款 · '+c.en);
    later(()=>{
      if(!el.isConnected||modal.open)return;
      fx.play(el,c.rank);
    },145);
    if(uncovered.size===3){
      batch=false;btn.disabled=true;
      action('再拆一包');$('.note').textContent='点击卡片放大查看';
      if(justCompleted)$('.note').textContent='打开图鉴，看看整套收藏';
      else if(!hand.some(d=>d.rank==='UR'))say('三张都翻开了，喜欢哪一张？');
      later(()=>{btn.disabled=false},655);
    }else{action('全部翻开');$('.note').textContent='已翻开 '+uncovered.size+' / 3'}
    later(()=>el.classList.remove('turning'),640);
   }
   function place(c,i){
    const slot=document.createElement('div');slot.className='cardslot';
    const el=document.createElement('button');el.type='button';el.className='card';el.setAttribute('aria-label',c.rank==='UR'?'翻开西高地隐藏卡':'翻开第 '+(i+1)+' 张卡');
    const aura={R:'#b1957320',SR:'#9dbacf39',SSR:'#e5c98859',UR:'#e8d6ac70'};
    el.style.setProperty('--aura',aura[c.rank]);el.dataset.rank=c.rank;
    el.innerHTML='<span class="spin"><span class="rotor"><span class="side back"><img alt=""></span><span class="side front"><img alt=""></span></span></span>';
    for(const [cls,path,mask] of [['back',c.backImage,c.backFoilMask],['front',c.fullArtImage,c.foilMask]]){
      const side=el.querySelector('.'+cls);if(cls==='back')side.style.backgroundImage='url("'+file(cfg.cardBack)+'")',side.style.backgroundSize='cover';
      side.querySelector('img').src=file(path);makeStarFoil(side,mask);
    }
    if(c.rank==='UR')photoGlare(el.querySelector('.front'),c,true);
    if(uncovered.has(c.id)){
      el.classList.add('up');
      el.setAttribute('aria-label',c.en+'，查看大图');
    }
    el.onclick=()=>{if(!batch)flip(el,c)};
    highlight(el,17);
    slot.append(el);fan.append(slot);
   }
   const handAssets=()=>hand.flatMap(c=>[c.backImage,c.fullArtImage]);
   function warmHand(){
    if(!hand.length)hand=deal();
    for(const key of new Set(handAssets()))preloadImage(key).catch(()=>{});
   }
   async function prepareHand(viaKeyboard=false){
    if(phase!=='sealed'&&phase!=='card-error')return;
    const retry=phase==='card-error';
    warmHand();
    btn.disabled=true;pack.disabled=true;$('.book').disabled=true;
    phase='preloading';
    const flight=new Promise(resolve=>later(resolve,retry||motion.matches?0:1030));
    if(!retry){
     count();sound([330,440,659]);
     phase='opening';uncovered=new Set(run.pending.up);main.classList.add('opening');$('.book').disabled=true;
     say(uncovered.size?'接着翻完上一包吧。':'拆开啦！');
    const left=pack.style.getPropertyValue('--edge')==='5%';
    if(motion.matches)rustle(6);
    else if(art.naturalWidth&&g)finishFoil();
    else if(!motion.matches)seal.animate([{transform:getComputedStyle(seal).transform,opacity:1},{transform:'translate('+ (left?-80:80)+'%,-17%) rotate('+(left?-32:32)+'deg)',opacity:0}],{duration:440,easing:'ease-out',fill:'forwards'});
    fx.play(pack,'pack');fan.replaceChildren();hand.forEach(place);
    fan.insertAdjacentHTML('beforeend',stars([[12,15,4],[84,14,4.5],[47,2,6],[20,81,3],[80,80,3]])+'<p class="note" aria-live="polite">点击卡背，翻开看看</p>');
    if(uncovered.size)$('.note').textContent='已翻开 '+uncovered.size+' / 3';
     later(()=>{fan.hidden=false},motion.matches?0:65);
     later(()=>{wrap.hidden=true;main.classList.remove('opening')},760);
     later(()=>{
      if(phase==='opening'){
       action('正在准备');
       $('.note').textContent='正在准备卡面…';
      }
     },1100);
    }
    try{
     await Promise.all([flight,preloadImages(handAssets())]);
    }catch(error){
     await flight;
     if(signal.aborted)return;
     phase='card-error';btn.disabled=false;$('.book').disabled=false;
     action('重试卡面');say('卡面暂时没有加载成功，点击重试。');return;
    }
    if(signal.aborted)return;
    if(retry)fan.querySelectorAll('.card img').forEach(img=>{if(!img.naturalWidth)img.src=img.src});
    if(!uncovered.size)$('.note').textContent='点击卡背，翻开看看';
    phase='spread';btn.disabled=false;$('.book').disabled=false;action('全部翻开');
    say(uncovered.size?'接着翻完上一包吧。':'拆开啦，选一张翻翻看。');
    if(viaKeyboard&&!modal.open&&document.activeElement===document.body)fan.querySelector('.card')?.focus({preventScroll:true});
   }
   // The sealed artwork supplies both sides of the same moving cut.
   const foil=document.createElement('canvas'),g=foil.getContext('2d'),art=new Image();
   art.src=file(cfg.pack.sealed);
   foil.width=936;foil.height=620;
   foil.style.cssText='position:absolute;left:-25%;top:-28%;width:150%;height:auto;pointer-events:none;z-index:2';
   foil.hidden=true;seal.after(foil);
   const rim=1074*cfg.pack.tearLineY, N=96, step=624/N;
   const teeth=Array.from({length:N+1},(_,i)=>(i%2?1:-1)*(1+Math.random()*3));
   let progress=0,side=1,frame=0,off=0,high=0,lastNoise=0;
   function rustle(n){
    if(!audible||!ctx||n<=0)return;
    try{
     const t=ctx.currentTime;
     if(t-lastNoise<.025&&n<5)return;
     lastNoise=t;
     const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.075),ctx.sampleRate),a=b.getChannelData(0);
     let prev=0;
     for(let i=0;i<a.length;i++){
      const x=Math.random()*2-1;
      a[i]=(x-prev)*Math.exp(-4*i/a.length)*(.15+.85*Math.pow(Math.cos(i*.008),8));prev=x;
     }
     const src=ctx.createBufferSource(),gain=ctx.createGain();
     src.buffer=b;gain.gain.value=Math.min(.19,.065+n*.014);
     src.connect(gain).connect(ctx.destination);src.start();
    }catch{}
   }
   const foilGradient=g?.createLinearGradient(0,0,0,rim);
     ['#6c7183','#f3faff','#aeb9ce','#fff7ea','#828a99'].forEach((c,i)=>foilGradient?.addColorStop(i/4,c));
   let lastSpark=-1;
   function sparks(k){
    if(motion.matches||k<lastSpark+3)return;
    lastSpark=k;
    for(let i=0;i<2;i++){
     const star=document.createElement('i'),size=7+Math.random()*9;
     const x=(side>0?k:N-k)*100/N;
     star.style.cssText='position:absolute;z-index:5;pointer-events:none;left:'+x+'%;top:7%;width:'+size+'px;height:'+size+'px;background:'+pick(['#f6b23f','#fff5bb','#ea9572','#7bcadd'])+';clip-path:polygon(50% 0,62% 37%,100% 50%,62% 63%,50% 100%,38% 63%,0 50%,38% 37%)';
     seal.after(star);
     const dx=(Math.random()-.5)*72,dy=(i===0?-1:1)*(12+Math.random()*29);
     star.animate([{opacity:1,transform:'scale(.55)'},{opacity:1,offset:.32,transform:'translate('+dx*.55+'px,'+dy*.72+'px) scale(1.25) rotate(45deg)'},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.12) rotate(130deg)'}],{duration:330+Math.random()*220,easing:'ease-out'}).onfinish=()=>star.remove();
    }
   }
   function paint(p){
    progress=p;
    const k=Math.round(N*p);
    if(k>high){sparks(k);rustle(k-high);high=k}
    if(!art.naturalWidth||!g||motion.matches)return;
    foil.hidden=false;seal.style.visibility='hidden';$('.shine').style.visibility='hidden';
    const x=i=>side===1?i*step:624-i*step;
    const y=i=>rim+teeth[i]+off*Math.sin(Math.PI*i/N);
    // The canvas draws the entire seam. Clip the static pouch only once.
    if(!$('.pouch').style.clipPath)$('.pouch').style.clipPath='inset(10% 0 0)';
    g.setTransform(1,0,0,1,156,301);g.clearRect(-156,-301,936,620);
    // Draw stationary lower edge, then hinged strips from the attached end.
    g.save();g.beginPath();g.moveTo(x(0),125);
    for(let i=0;i<=N;i++)g.lineTo(x(i),y(i)-.6);
    g.lineTo(x(N),125);g.clip();g.drawImage(art,0,0,624,125,0,0,624,125);g.restore();
    let X=x(N),Y=rim;
    for(let j=11;j>=0;j--){
     const bend=clamp((p-(j+.5)/12)*3.1);
     const angle=side*bend*(.38+.12*off/10);
     const scale=1-.62*bend*bend;
     const start=j*8,end=start+8;
     g.save();g.translate(X,Y);g.transform(scale*Math.cos(angle),scale*Math.sin(angle),0,1,0,0);g.translate(-x(end),-rim);
     g.beginPath();g.moveTo(x(start)-side,0);
     for(let i=start;i<=end;i++)g.lineTo(x(i),y(i));
     g.lineTo(x(end)+side,0);g.closePath();g.clip();
     g.drawImage(art,0,0,624,125,0,0,624,125);
     const grad=foilGradient;
     g.globalAlpha=bend*.95;g.fillStyle=grad;g.fillRect(0,0,624,120);g.restore();
     X-=side*52*scale*Math.cos(angle);Y-=side*52*scale*Math.sin(angle);
    }
   }
   function clearFoil(){
    cancelAnimationFrame(frame);foil.hidden=true;foil.style.opacity='';
    seal.style.visibility='';$('.shine').style.visibility='';$('.pouch').style.clipPath='';
    progress=high=off=0;side=1;lastSpark=-1;
   }
   function finishFoil(){
    cancelAnimationFrame(frame);
    const begin=performance.now(),from=Math.max(progress,drag?.p||0);
    function tick(now){
     const t=clamp((now-begin)/410);
     paint(from+(1-from)*Math.min(1,t*1.45));
     foil.style.opacity=1-clamp((t-.65)/.35);
     if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(begin);
   }
   function tear(){
    if(phase!=='sealed'||modal.open)return;
    prepareHand(!!shadow.activeElement?.matches(':focus-visible'));
   }
   function reset(){
    fx.stop();justCompleted=false;$('.book').classList.remove('celebrate');phase='sealed';wrap.hidden=false;fan.hidden=true;fan.replaceChildren();hand=[];uncovered.clear();
    seal.getAnimations().forEach(a=>a.cancel());pack.style.removeProperty('--edge');
    pack.disabled=false;release();warmHand();untilt(pack);action('拆一包');say('拆一包，看看我的 AI 作品。');
   }
   function release(){
    clearFoil();
    drag=null;main.classList.remove('drag');pack.style.removeProperty('--dragY');pack.style.removeProperty('--curl');
   }
   events(grip,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||phase!=='sealed')return;
    sound([]);drag={x:e.clientX,y:e.clientY,w:pack.getBoundingClientRect().width,p:0,id:e.pointerId};grip.setPointerCapture(e.pointerId);main.classList.add('drag');
   });
   events(grip,'pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const delta=e.clientX-drag.x;drag.p=clamp(Math.abs(delta)/(drag.w*.68));
    side=delta<0?-1:1;off=clamp((e.clientY-drag.y)*624/drag.w,-12,18);
    if(drag.p>=1){
     pack.style.setProperty('--edge',delta<0?'5%':'95%');
     tear();drag=null;main.classList.remove('drag');return;
    }
    cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(drag)paint(drag.p)});
    pack.style.setProperty('--edge',delta<0?'5%':'95%');
    pack.style.setProperty('--curl',(delta<0?-1:1)*drag.p*19+'deg');
    pack.style.setProperty('--dragY',-drag.p*2+'%');
   });
   events(grip,'pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const p=drag.p;
    if(p>.055){blockClick=true;later(()=>blockClick=false,280)}
    if(p>=.83){tear();drag=null;main.classList.remove('drag')}else release();
   });
   events(grip,'pointercancel',()=>{if(drag)release()});
   events(grip,'lostpointercapture',()=>{if(drag)release()});
   events(pack,'pointermove',e=>{if(!drag)tilt(e,pack,13)});
   events(pack,'pointerleave',()=>untilt(pack));
   events(pack,'click',e=>{if(!blockClick||e.detail===0)tear()});
   events(btn,'click',()=>{
      if(phase==='asset-error'){prepareEntryAssets();return}
      if(phase==='card-error'){prepareHand();return}
     if(phase==='sealed'){tear();return}
     if(phase!=='spread')return;
     if(uncovered.size===3){reset();return}
     if(batch)return;
     const buttons=fan.querySelectorAll('.card'),order=['R','SR','SSR','UR'];
     const rest=hand.map((c,i)=>({c,button:buttons[i]})).filter(({c})=>!uncovered.has(c.id));
     rest.sort((a,b)=>order.indexOf(a.c.rank)-order.indexOf(b.c.rank));
     batch=true;btn.disabled=true;$('.book').disabled=true;
     rest.forEach(({c,button},i)=>later(()=>{
       flip(button,c);
       if(i===rest.length-1)$('.book').disabled=false;
     },i*155));
   });
    // Prepare the audio device before the first drag. Resume on user input.
    if(audible&&!ctx){
     try{
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='running')ctx.suspend().catch(()=>{});
     }catch{} // User gesture may be required. sound() retries there.
    }
    prepareEntryAssets();
   function openModal(title,caption){
     modal.innerHTML='<div class="bar"><h2>'+title+'</h2><span class="badge">'+caption+'</span><button type="button" class="icon" aria-label="关闭">'+closeIcon+'</button></div>';
     modal.setAttribute('aria-label',title);
     $('.icon').onclick=()=>modal.close();
     if(!modal.open)modal.showModal();self.setAttribute('data-viewing','');
     $('.icon').focus({preventScroll:true});
   }
   function album(){
    openModal('灵感图鉴',(seen.size===cards.length?'已集齐 · ':'')+seen.size+' / '+cards.length);
    $('.badge').classList.toggle('complete',seen.size===cards.length);
    const grid=document.createElement('div');grid.className='albums';
    for(let c of cards){
      const own=seen.has(c.id),b=document.createElement('button');b.type='button';b.disabled=!own;b.className='mini';
      b.setAttribute('aria-label',own?c.en:'尚未收集 '+c.no);b.innerHTML='<img alt="">'+(own||c.rank==='UR'?'':'<span>'+c.no+'</span>');
      b.querySelector('img').src=file(own?c.fullArtImage:c.backImage);
      if(own){
        b.onclick=()=>zoom(c,true);
        if(c.rank==='UR'){photoGlare(b,c,true);makeStarFoil(b,c.foilMask);highlight(b,0)}
      }
      grid.append(b);
    }
    modal.append(grid);
   }
   function zoom(c,fromAlbum){
     openModal(c.en,c.rank+' · '+c.no);
     modal.insertAdjacentHTML('beforeend','<div class="zoom"><div class="zoomFace"><img alt=""></div></div><div class="zoombar"></div>');
     const z=$('.zoom'),face=$('.zoomFace'),pic=face.firstChild,tools=$('.zoombar');
     function display(showPhoto){
      pic.src=file(showPhoto?c.fullArtImage:c.backImage);pic.alt=c.en+(c.rank==='UR'?(showPhoto?'合照':'西高地插画'):'');
      photoGlare(face,c,c.rank==='UR'&&showPhoto);
      makeStarFoil(face,showPhoto?c.foilMask:c.backFoilMask);
     }
     face.toggleAttribute('data-rare',c.rank==='UR');display(true);highlight(z,14);
     if(c.rank==='UR'){
      let photo=true;const change=document.createElement('button');change.type='button';change.textContent='看西高地插画';
      change.onclick=()=>{photo=!photo;display(photo);change.textContent=photo?'看西高地插画':'看合照'};
      tools.append(change);
     }
     const done=document.createElement('button');done.type='button';done.textContent=fromAlbum?'返回图鉴':'返回卡包';done.onclick=fromAlbum?album:()=>modal.close();tools.append(done);
   }
   events($('.book'),'click',album);events(modal,'close',()=>self.removeAttribute('data-viewing'));
   events(modal,'click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
   events(window,'keydown',e=>{
    if(modal.open&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();modal.close()}
   },{capture:true});
   for(const event of ['click','pointerdown','pointerup','dblclick','keydown','keyup'])events(shadow,event,e=>{
    if(e.key!=='Escape'||modal.open)e.stopPropagation();
   });
   const visible=new IntersectionObserver(entries=>{for(const e of entries){
    self.toggleAttribute('data-paused',!e.isIntersecting);
    if(!e.isIntersecting){fx.stop();if(modal.open)modal.close()}
   }});
   visible.observe(this);
   signal.addEventListener('abort',()=>{
    ctx?.suspend().catch(()=>{});cancelAnimationFrame(frame);visible.disconnect();self.removeAttribute('data-viewing');fx.stop();delays.forEach(clearTimeout);if(modal.open)modal.close();
    intro.textContent=previous;
    if(previousAria===null)intro.removeAttribute('aria-live');else intro.setAttribute('aria-live',previousAria);
    this.restoreOriginal?.();
   });
   this.hideOriginal?.();
 }
 disconnectedCallback(){this.stop?.abort();this.stop=null}
}
customElements.define(tag,Pack);
})();
