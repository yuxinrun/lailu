# 《来路》AI 插画提示词包

> 说明：当前站点使用的是原创纸刻风矢量静物插画（占位版本）。Qoder 图像生成接口返回 403（账户额度/套餐限制），暂时无法生成真实 AI 位图。本文件保存了全部替换用提示词，额度恢复后按此清单生成，即可逐张替换。

## 替换方法

1. 生成图片，保存为 `raw-images/generated/<name>.png`（例如 `story-01.png`、`chapter-1.png`、`hero-home.png`、`character-father.png`）。
2. 运行 `npm run images`，自动转为 WebP 并写入 `public/images/`。
3. 运行 `npm run build` 并预览检查。

图片管线优先使用 PNG，因此新增 PNG 会覆盖同名 SVG 占位图，不需要改代码。

## 统一风格

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style,
soft golden natural light, richly detailed lived-in environment, gentle expressive faces,
restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood,
no text, no letters, no watermark.
```

参考风格：`joye-k2s1` 的暖水彩绘本插画（真实的 AI 生成位图）。不复制其人物与场景，只借鉴媒介、光线与质感。
输出统一为 4:3（故事卡）或对应比例；文件命名与存放位置见每节末尾。

## 人物外观锁定

- **于鑫**：三十出头，中国男性，短发，细框眼镜，清瘦，深色外套；童年圆脸平头；少年清瘦。
- **父亲于长宝**：五十多岁，短寸头，皮肤偏黑，深色旧夹克，裤腿常卷起，右小腿有烫伤疤（多数画面不露）。
- **母亲刘国琴**：五十多岁，低马尾夹杂灰发，深色外套，系围裙，手背有皲裂。
- **大奶奶杨兰云**：八十岁上下，灰白发髻，蓝布围裙，温和。
- **曹沛沛**：三十出头，及肩黑发，浅色开衫/连衣裙，笑眼。
- **佳宜**：六岁，黑色齐肩发，黄色星星发卡，鹅黄色背带裙/棉袄，圆脸。
- **欧阳希**：五十多岁，短发，眼镜，衬衫，常端一只玻璃茶杯。
- **李恒君**：六十岁上下，蓝色工装，手背粗糙，站在机床旁。
- **爷爷于士亮**：七十多岁，旧解放帽，深色旧棉袄，心软、爱逗孩子的小卖部老人。
- **奶奶**：五十多岁，灰白头发，蓝头巾，信耶稣、会纳鞋底、唱赞美诗。


## 首页大图 · hero

文件名：`raw-images/generated/hero-home.png` → `public/images/hero/hero.webp`（1792×1024）

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark. A wide 16:9 panorama at dawn: a dirt road begins in a small northern Jiangsu village in the 1990s (red-brick houses, a smoking brick kiln, a canal with reeds, poplars, power lines), winds through rice fields, and reaches a faint modern city skyline on the right horizon. A young man with a suitcase walks away down the road, small in the landscape; magpies cross the pale morning sky. Cinematic, quiet, restrained.
```


## 七部封面

尺寸 1536×1024。每张提示词前缀使用“统一风格”段落，随后追加下列场景描述。

### 第 1 部 · 小沈庄的孩子
```
A young Chinese couple in their early twenties outside a half-built red-brick house in a northern Jiangsu village, 1998, hot summer; the father on a wooden ladder laying bricks, trousers rolled up, the mother in an apron passing two bricks up with both hands; a brick kiln smoking behind them, a four-year-old boy playing with loose bricks, a red enamel basin in the yard, golden afternoon light, warm watercolor, gentle faces, lived-in rural details, no text.
```

### 第 2 部 · 教室与小吃部
```
Dawn at a small township breakfast shop in northern Jiangsu, 2003: steam rising from a pan of tofu pudding and fried pancakes, the mother in an apron at the stove, the father carrying a tray of bowls, a schoolboy in a corner doing homework under a warm bare bulb, bicycles passing on the blue early-morning street, oil-stained walls, stacked bowls, warm watercolor, gentle faces, no text.
```

### 第 3 部 · 眼镜后的青春
```
An evening study classroom in a Chinese high school around 2011: rows of students bent over desks, stacks of exam papers, a thin teenage boy with thin-rimmed glasses looking up toward the dark blue window, white fluorescent lights, chalk dust in the air, quiet pressure, warm watercolor with cool light, gentle faces, no text.
```

### 第 4 部 · 在迷路中寻找方向
```
Night in a Kunshan industrial district around 2017: a young Chinese man in a work jacket pulling a suitcase under a streetlight, factory buildings and a pale moon behind, cold blue shadows and one warm lamp, a bus stop and power lines, quiet loneliness, warm watercolor, gentle faces, no text.
```

### 第 5 部 · 北上的列车
```
Winter night in Beijing, 2018: a six-story red-brick old residential building, one window glowing with the light of a computer screen, a bicycle and a breakfast cart below, bare trees and thin snow, a young man's silhouette at the window, warm interior against cold blue night, warm watercolor, quiet and restrained, no text.
```

### 第 6 部 · 从外包工位到正式员工
```
Autumn dusk at a Suzhou industrial park in 2022: a young Chinese man in a dark jacket holding a white employee badge, phone at his ear, osmanthus trees dropping tiny pale blossoms, streams of commuters walking home, warm streetlights coming on, glass office buildings behind, warm watercolor, gentle faces, quietly hopeful, no text.
```

### 第 7 部 · 家门口的婚礼
```
A winter village wedding in northern Jiangsu, 2019: a red canopy set up at the gate of a two-story house, round tables with steam rising, red couplets on the door, confetti and firecracker paper on the ground, the bride and groom in the crowd, parents busy serving guests, warm winter light, warm watercolor, gentle faces, no text.
```


## 十位人物肖像

尺寸 900×1200，半身，暖水彩，背景保留其标志性环境元素，面部温和具体但不追求照片写实。

### 于鑫
```
A half-body portrait of a Chinese man in his early thirties, short black hair, thin-rimmed glasses, calm eyes, dark jacket, standing before a night desk with a glowing laptop and city lights beyond the window, warm watercolor and gouache with fine pencil linework, gentle expressive face, restrained earthy palette, quiet memoir mood, no text.
```

### 父亲 于长宝
```
A half-body portrait of a Chinese father in his fifties, short crew cut, weathered sun-darkened face, deep quiet eyes, dark old jacket, standing before a red-brick wall with a straw hat, trowel, enamel mug and work gloves on a wooden stool beside him, warm watercolor, gentle expressive face, restrained earthy palette, no text.
```

### 母亲 刘国琴
```
A half-body portrait of a Chinese mother in her fifties, low ponytail with strands of gray, kind tired eyes, dark sweater and apron, standing beside a bamboo steamer with rising steam, a tin money box and dumplings on a wooden board, warm watercolor, gentle expressive face, no text.
```

### 大奶奶 杨兰云
```
A half-body portrait of a Chinese grandmother in her eighties, gray hair in a bun, blue cotton apron, deeply lined gentle face, standing in a rural courtyard beside a large red enamel wash basin, a few wrapped candies in her apron pocket, date tree behind, warm watercolor, soft afternoon light, no text.
```

### 曹沛沛
```
A half-body portrait of a Chinese woman in her early thirties, shoulder-length black hair, light cardigan, smiling eyes, two cups of tea and a sprig of osmanthus on the table beside her, warm home interior, warm watercolor, gentle expressive face, quiet happiness, no text.
```

### 佳宜
```
A half-body portrait of a six-year-old Chinese girl, shoulder-length black hair with a small yellow star hairpin, round face, bright eyes, yellow pinafore over a white shirt, holding a picture book, soft morning light, warm watercolor, gentle expressive face, no text.
```

### 欧阳希
```
A half-body portrait of a Chinese man in his fifties, short hair, glasses, calm slow-speaking expression, light shirt, holding a glass tea cup with green tea, a pencil and notebook on the desk, office window with soft daylight behind, warm watercolor, gentle expressive face, no text.
```

### 李恒君
```
A half-body portrait of a Chinese machinist in his sixties, short graying hair, weathered hands, blue work uniform, standing beside a CNC machine, calipers and worn work gloves on the bench, cool workshop light with one warm lamp, warm watercolor, gentle expressive face, no text.
```

### 爷爷 于士亮
```
A half-body portrait of a Chinese grandfather in his seventies, wearing an old liberation cap and a dark padded jacket, kind mischievous eyes, standing behind the glass counter of a tiny village shop, a jar of wrapped fruit candies and an abacus beside him, warm afternoon light, warm watercolor, gentle expressive face, no text.
```

### 奶奶
```
A half-body portrait of a Chinese grandmother in her late fifties, gray-streaked hair under a blue headscarf, gentle tired eyes, sitting by a kang bed with a shoe sole and needle in her hands, a small hymn book beside her, soft window light, warm watercolor, gentle expressive face, no text.
```


## 108 篇故事插画

### 01｜六月初八（1994 年 7 月）

- 文件：`story-01.png` → `public/images/stories/01.webp`
- 画面：1994 年夏天的小沈庄：土屋的窗里透出暖黄灯光，年轻父亲坐在门槛上，手里捏着一顶草帽，院子里的枣树和远处的稻田浸在夜色里。
- ALT：九十年代苏北夏夜的农舍院子，年轻父亲坐在门槛上，屋里亮着暖黄的灯

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A humble brick-and-earth farmhouse in northern Jiangsu on a hot summer night in 1994, warm yellow light spilling from the window, a young Chinese father in a dark vest and rolled trousers sitting on the doorstep holding a straw hat, a single bare bulb above the door, date tree and rice fields fading into deep blue night, fireflies, frogs implied, seen from a respectful distance, faces gentle and softly detailed, tender and restrained.
```

### 02｜名字里有三块金子（1994 年秋）

- 文件：`story-02.png` → `public/images/stories/02.webp`
- 画面：1994 年秋夜的小沈庄：十五瓦灯泡挂在梁上，父亲一手托着襁褓，一手压在摊开的字典上，桌角放着一张拆平的烟盒纸和一支圆珠笔，窗外是黑下来的院子和一垛稻草。
- ALT：秋天夜里，年轻父亲抱着婴儿坐在灯下翻一本旧字典，桌上摊着一张烟盒纸

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A dim farmhouse room in northern Jiangsu on an autumn night in 1994, a single fifteen-watt bulb hanging from a beam, a young Chinese father in a dark worn jacket sitting at a wooden square table, holding a swaddled infant against his chest while turning the thin pages of an old dictionary, a flattened cigarette packet and a pen on the table, straw stack and dark yard beyond the window, faces gentle and softly detailed, tender and restrained.
```

### 03｜媒人牵线那天（1990—1991）

- 文件：`story-03.png` → `public/images/stories/03.webp`
- 画面：1991 年早春的苏北堂屋：八仙桌铺着一块旧塑料布，竹壳暖水瓶立在桌边，搪瓷杯里冒着热气，一盘瓜子摊在瓢里，两个年轻人坐在条凳上，谁也不先开口，门开着，院子里的泥地化了一半冻。
- ALT：九十年代初苏北农家堂屋，两个年轻人隔着一张八仙桌坐着，暖水瓶和瓜子摆在桌上

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Early spring 1991 in a northern Jiangsu farmhouse main room: an old square wooden table with a bamboo-cased thermos and two enamel mugs, a gourd scoop of sunflower seeds, a young woman with a low ponytail in a borrowed pale blue jacket sitting on a bench, a young man in a dark green jacket across from her looking down at his hands, elders partly out of frame, open door showing thawing muddy yard, faces gentle and softly detailed, shy and restrained.
```

### 04｜辽阳的两年（1991—1993）

- 文件：`story-04.png` → `public/images/stories/04.webp`
- 画面：1992 年初冬的辽阳山地：石场裸露的岩壁，散落的碎石和撬棍，年轻父亲弓着背抱起一块石头，帆布手套磨破，呼出的白气停在脸前，山下的工棚冒着一点烟，天色灰白。
- ALT：东北冬天的山上，一个年轻工人弯腰搬起石头，远处山坡上有一座低矮的工棚

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A cold quarry hillside in Liaoning, northeast China, early 1990s winter: a young Chinese migrant worker in a padded dark coat bending to lift a rock, worn canvas gloves, a steel pry bar and scattered stones, breath visible in the cold air, a low shed with a thin thread of smoke far down the slope, grey white sky, sparse dry grass, figures small and seen from behind, faces gentle and softly detailed, bleak yet quiet.
```

### 05｜大爹的遗像（1993 年底）

- 文件：`story-05.png` → `public/images/stories/05.webp`
- 画面：1993 年底的辽阳：低矮的平房，屋檐压着一层薄雪，穿白布孝衣的年轻人双手托着包黑纱的相框走在最前面，身后是稀落的送葬队伍，天色灰白，土路上只有一行脚印。
- ALT：雪中的东北小院门口，一个穿白布孝衣的年轻人捧着遗像走在送葬队伍最前面

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Liaoning winter 1990s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A quiet funeral procession outside a low brick house in Liaoyang, northeast China, in the winter of 1993: a young Chinese man in a white hemp mourning robe walking at the front, holding a black-ribboned wooden portrait frame with both hands, a thin layer of snow on the eaves and on the dirt road, a few mourners in dark padded coats following behind, pale grey sky, bare trees, one line of footprints, restrained grief, faces gentle and softly detailed, figures seen from behind.
```

### 06｜一封加急电报（1993 年冬）

- 文件：`story-06.png` → `public/images/stories/06.webp`
- 画面：1993 年冬的小沈庄小卖部：旧解放帽、蓝布棉袄的老人站在玻璃柜台后，手里捏着一张折过的电报纸，柜台上摆着算盘和一次秤，玻璃下面压着几颗水果糖，门外的土路上有一道自行车的影子。
- ALT：冬天的小卖部柜台，老人捏着一张薄薄的电报纸站着，玻璃柜里摆着糖块

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small village shop in northern Jiangsu in the winter of 1993: an elderly Chinese farmer in an old liberation cap and blue padded jacket standing behind a glass counter, holding a thin folded telegram slip in both hands, an abacus and an old scale on the counter, a few wrapped fruit candies under the glass, soy sauce jars on a shelf behind him, a bicycle shadow passing on the dirt road outside the door, faces gentle and softly detailed, anxious and restrained.
```

### 07｜大雪里的归途（1994 年春节后）

- 文件：`story-07.png` → `public/images/stories/07.webp`
- 画面：1994 年早春的大雪天：土路被雪盖住，只剩两道车辙，拖拉机后斗上坐着裹军大衣的孕妇，旁边是两只编织袋，一个男人背对着画面挡风，远处村庄低矮，村口一棵老槐树立在雪里。
- ALT：大雪中的苏北土路，一台拖拉机载着人和行李往村里开，远处是村庄和一棵老树

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A heavy snowfall on a northern Jiangsu dirt road in early 1994: a small farm tractor with a wooden trailer carrying two woven nylon bags, a pregnant young woman wrapped in an old military overcoat sitting on straw, a young man in a dark padded jacket turning his back to the wind beside her, snow covering the fields, two wheel ruts the only road, a low village and a bare old locust tree far ahead, figures seen from behind, faces gentle and softly detailed, cold and quiet.
```

### 08｜三洋牌彩电（1994 年春）

- 文件：`story-08.png` → `public/images/stories/08.webp`
- 画面：1994 年春天的苏北堂屋：靠北墙一张木头电视柜，上面摆一台二十一寸彩色电视机，外壳深色，屏幕鼓起，屏幕的光把满屋人的脸照成浅绿；十几个大人小孩挤在条凳和泥地上，屋外门框处还探进两个脑袋。
- ALT：苏北农家堂屋里挤满了看电视的人，孩子们坐在泥地上，仰头盯着一台二十一寸彩电

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese northern Jiangsu village 1990s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A crowded village sitting room in northern Jiangsu in 1994: a twenty-one-inch colour television on a homemade wooden cabinet against the north wall, its glowing screen casting pale green light on a room packed with neighbours and children, children sitting on the packed-earth floor, adults on low benches, the open door behind with two more heads peering in, a thermos and an enamel mug on the cabinet, dusk outside, faces gentle and softly detailed, wonder and quiet excitement.
```

### 09｜千手观音（1994 年春）

- 文件：`story-09.png` → `public/images/stories/09.webp`
- 画面：1990 年代苏北老屋堂屋一角：黑漆剥落的条几正中立着一尊一尺来高的白瓷千手观音，身后层层手臂像打开的折扇；旁边一只旧搪瓷缸，缸底垫米，插着半炷燃过的香；墙上挂一张褪色的年画，光线从门缝斜进来。
- ALT：旧堂屋黑漆条几上的一尊白瓷千手观音，旁边摆着一只搪瓷缸，缸里插着半炷香

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese northern Jiangsu rural home 1990s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A corner of an old village sitting room in northern Jiangsu in the 1990s: a one-foot-tall white porcelain statue of the thousand-armed Guanyin standing at the centre of a black-lacquered side table with flaking paint, many small arms fanning out behind her like an opened folding fan, a chipped enamel mug with rice at the bottom and a half-burnt incense stick beside her, a faded New Year print on the wall, thin light entering from the doorway, dust in the air, still and reverent, no figures.
```

### 10｜庄东第三户（1994—1996）

- 文件：`story-10.png` → `public/images/stories/10.webp`
- 画面：1995 年春的小沈庄：从田埂望过去，庄子只有二三十户人家，土屋和红砖房挨着，门前一条土路，屋后水渠边立着去年的芦苇，几缕炊烟升起来，一个很小的孩子在院门口。
- ALT：苏北平原上的小村庄，几间低矮的土屋和红砖房，一条土路穿过，屋后是水渠和芦苇

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small northern Jiangsu village in spring 1995 seen from a field path: about twenty low farmhouses of earth and red brick with grey tiles, a dirt road running between them, a narrow irrigation ditch with dry reeds and brush behind the houses, willow and locust trees, thin cooking smoke, vegetable plots and a concrete bridge in the distance, one tiny child standing at a doorway, figures small, faces gentle and softly detailed, calm and plain.
```

### 11｜红澡盆（1994—1996）

- 文件：`story-11.png` → `public/images/stories/11.webp`
- 画面：1995 年夏的小沈庄院子：红塑料澡盆摆在枣树影子里，里面坐着一个圆脸平头的幼儿，蓝布围裙的老人蹲在盆边，手里拿着一颗糖，脚边放着芭蕉扇，屋里的灶膛透着一点火光。
- ALT：夏天的农家院子，一只红色大澡盆放在地上，幼儿坐在里面，老人蹲在旁边

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A summer courtyard in northern Jiangsu 1995: a large red plastic washtub placed in the shade of an old date tree, a chubby round-faced toddler with a flat crew cut sitting inside it, an elderly woman with a grey hair bun and blue cloth apron squatting beside the tub holding a wrapped candy, a palm-leaf fan and a small stool nearby, water jar and low kitchen door behind, warm late afternoon light, figures small, faces gentle and softly detailed, gentle and quiet.
```

### 12｜自行车（1997—1999）

- 文件：`story-12.png` → `public/images/stories/12.webp`
- 画面：1998 年春的苏北村路：父亲穿深色旧夹克，骑着高高的黑色二八大杠，车把上挂着一瓶酱油，前面横杠上绑着旧布垫子，小男孩侧坐在上面，一只手抓着车把中间，母亲站在红砖院门口，手搭在额前，远处是麦地和杨树。
- ALT：春天的村路上，父亲骑着黑色二八大杠，前面的横杠上坐着一个小男孩，母亲站在院门口看着

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A spring village lane in northern Jiangsu, 1998: a young father in a dark worn jacket riding a tall heavy black 28-inch bicycle, a small round-faced boy with a flat crew cut sitting sideways on the top tube in front of him, one hand on the handlebar, a folded cloth cushion tied to the frame, a bottle of soy sauce hanging from the handlebar, packed earth road with deep wheel ruts, young wheat fields and poplars, a young mother in an apron standing at a red-brick courtyard gate with her hand shading her eyes, a haystack in the distance, late afternoon light, faces gentle and softly detailed, quiet and tender.
```

### 13｜砖窑与梯子（1998 年夏）

- 文件：`story-13.png` → `public/images/stories/13.webp`
- 画面：1998 年夏的小沈庄：新墙砌到一人多高，红砖上还带着窑灰，父亲穿着旧背心站在木梯上，裤腿卷到膝盖，母亲双手托着两块砖往上递，地上摊着泥浆和一堆砖，远处一个小孩蹲着码砖。
- ALT：盛夏的砌墙现场，父亲站在梯子上码砖，母亲在下面递砖，四岁的孩子在远处玩砖头

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A hot summer building site in a northern Jiangsu village, 1998: a half-built red brick wall, a young father in a worn undershirt and rolled trousers standing on a wooden ladder laying bricks, a young mother in an apron below handing two bricks up with both hands, a bucket of grey mortar and stacked bricks on the ground, dust and heat in the air, a small four-year-old boy squatting far away playing with loose bricks, faces gentle and softly detailed, plain and earnest.
```

### 14｜扇形花包头帽（1998—2000）

- 文件：`story-14.png` → `public/images/stories/14.webp`
- 画面：1990 年代末苏北农家内屋：十五瓦灯泡下，一位三十多岁的母亲坐在床沿，手里一支细铁钩针，膝上摊着一顶钩到一半的白色扇形花小帽，线团装在一只塑料袋里；床里侧躺着一个四五岁的男孩，额头搭一条湿毛巾，墙上的影子被灯拉得很长。
- ALT：昏黄的灯泡下，母亲坐在床沿钩一顶白色小帽子，床里侧躺着一个发烧的孩子

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese northern Jiangsu village 1990s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A dim inner bedroom in a northern Jiangsu farmhouse in the late 1990s, lit by a single fifteen-watt bulb: a Chinese mother in her thirties sitting on the edge of the bed, a thin iron crochet hook in her hand, a half-finished white scallop-pattern baby bonnet on her knees, a plastic bag of white yarn beside her, her long shadow thrown on the wall; a small boy of four or five lying under a quilt with a damp cloth on his forehead, watching her, faces gentle and softly detailed, warm and quiet, night outside the window.
```

### 15｜过年的样子（1999 年春节）

- 文件：`story-15.png` → `public/images/stories/15.webp`
- 画面：1999 年春节的小沈庄院子：大蒸笼架在灶上，白气一直冲到屋檐，门框上的红纸春联还带着浆糊的湿印，地上散着红色的鞭炮屑，穿新棉袄的孩子站在台阶上，双手捂着耳朵。
- ALT：苏北过年的院子，蒸笼冒着白气，门上贴着红春联，一个孩子捂着耳朵看鞭炮

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A rural courtyard in northern Jiangsu during Spring Festival 1999: a big bamboo steamer over an outdoor stove with thick white steam rising to the eaves, red paper couplets pasted on both sides of a wooden door still wet with paste, scattered red firecracker paper on the packed earth, a small child in a new padded cotton jacket standing on the doorstep covering both ears, an adult crouching to light a string of firecrackers, low brick house and bare date tree, faces gentle and softly detailed, warm and restrained.
```

### 16｜骰子（1999—2002）

- 文件：`story-16.png` → `public/images/stories/16.webp`
- 画面：2000 年春节的小沈庄堂屋：一百瓦的灯泡把墙照得发白，八仙桌上铺着旧报纸，一只蓝边碗里躺着两颗牛骨骰子，戴解放帽的老人一手扶着桌沿，圆脸平头的男孩趴在桌边，桌上散着几张毛票。
- ALT：冬夜堂屋里，老人和小男孩隔着八仙桌掷骰子，碗里两颗骰子，梁上一只灯泡

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A winter night in a northern Jiangsu farmhouse during Spring Festival around 2000: a bare 100-watt bulb hanging from a beam throwing warm white light on whitewashed walls, an old square wooden table covered with newspaper, a blue-rimmed enamel bowl holding two bone dice, an elderly grandfather in a faded blue Mao cap and padded jacket leaning on the table, a round-faced boy with a flat crew cut lying half across the table edge watching the dice, a few small paper banknotes beside the bowl, a coal stove with a hissing kettle, calendar picture on the wall, warm and intimate, faces gentle and softly detailed.
```

### 17｜双抢（2000—2001）

- 文件：`story-17.png` → `public/images/stories/17.webp`
- 画面：2000 年 7 月的苏北稻田：稻穗压得低，父亲卷着裤腿弯腰割稻，镰刀停在半空，母亲在他身后把割下的稻码成小堆，田头杨树下铺着一块塑料布，六岁的小男孩坐在上面，旁边放一只磕了口子的搪瓷缸，远处打谷场上草垛和脱粒机模糊成一团。
- ALT：盛夏的稻田边，父亲弯腰割稻，母亲码稻把，一个幼儿坐在杨树荫下的塑料布上

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A hot July rice harvest in a northern Jiangsu village, 2000: ripe rice bending low in shallow muddy water, a young father in a worn shirt with trousers rolled to the knees bending to cut rice with a sickle, a young mother behind him stacking the cut sheaves, a six-year-old boy with a round face and flat crew cut sitting on a spread plastic sheet in the shade of a poplar at the field edge, an enamel mug with a chipped rim beside him, straw stacks, a wooden thresher and a small diesel engine faint in the distance, heat shimmer, sweat and dust, faces gentle and softly detailed, plain and tender.
```

### 18｜一枚铜钱（2000 年夏）

- 文件：`story-18.png` → `public/images/stories/18.webp`
- 画面：2000 年夏天的苏北乡间：大雨把土路浇成泥浆，一位三十多岁的母亲弓着腰骑一辆二八大杠，裤腿卷到膝盖，后座上用一块塑料布裹住一个男孩，只留一条透气的缝；路的尽头是几间白墙平房和一截围墙，雨线斜斜地压下来。
- ALT：大雨中的乡间土路，一位母亲弓着身子骑二八自行车，后座用塑料布裹着一个孩子

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese northern Jiangsu countryside 2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Heavy summer rain on a muddy dirt road in northern Jiangsu in 2000: a Chinese mother in her thirties bent low over an old black roadster bicycle, trousers rolled to the knee, a small boy wrapped in clear plastic sheeting on the rear rack with only a narrow gap for air, her shoes caked in mud, water standing in the wheel ruts, low whitewashed single-storey clinic buildings far ahead, slanting rain, grey-green fields, faces gentle and softly detailed, urgent and tender.
```

### 19｜露天电影（1999—2002）

- 文件：`story-19.png` → `public/images/stories/19.webp`
- 画面：2000 年夏夜的苏北打谷场：一块四角用绳子拴在杨树上的白幕，天还没全黑，场上一排排长凳和矮凳，放映机的光柱从人群头顶穿过，光里有飞虫，父亲把圆脸的小男孩扛在肩上，母亲坐在长凳上，脚边一盘蚊香升起细烟，地上散着瓜子壳。
- ALT：夏夜的打谷场上，白幕挂在两棵杨树之间，父亲把小男孩扛在肩上看电影，幕布被放映机的光照亮

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A summer evening open-air film screening in a northern Jiangsu village around 2000: a white cloth screen tied between two tall poplars at the edge of a threshing ground, the sky still light, rows of long wooden benches and small stools already placed, a 16mm projector on a school desk with a cable running along the ground, its beam cutting through the dusk with insects swirling in the light, a father in a dark worn jacket carrying a small round-faced boy on his shoulders, a mother sitting on a bench holding a palm fan with a burning mosquito coil at her feet, melon seed shells scattered on the packed earth, straw stacks behind, faces gentle and softly detailed, warm and quiet.
```

### 20｜教室门口的冬天（2000 年 12 月）

- 文件：`story-20.png` → `public/images/stories/20.webp`
- 画面：2000 年 12 月的苏北村小：天刚亮，铁栅栏门还锁着，男孩蹲在墙根，霜把土路和草叶盖成一片白，奶奶裹着蓝头巾从远处走来，窗户上糊着塑料膜。
- ALT：冬日清晨的村小门口，一个穿厚棉袄的男孩蹲在红砖墙根，地上铺着白霜，远处奶奶正走来

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A cold winter dawn at a small village primary school in northern Jiangsu, 2000: two rows of low red-brick classrooms with plastic sheeting over wooden windows, a locked iron gate, a small round-faced boy with a flat crop haircut in a thick padded cotton jacket squatting against the brick wall with his hands tucked into his sleeves, white frost on the dirt road and dry grass, an old woman with grey hair and a blue headscarf walking toward him far down the road, pale grey-blue sky, faint cooking smoke, faces gentle and softly detailed, tender and restrained.
```

### 21｜钱老师的橘子糖（2001 年春）

- 文件：`story-21.png` → `public/images/stories/21.webp`
- 画面：2001 年春天的金庄小学教室：木框窗外油菜花开，老师穿着洗得发白的蓝布外套弯下腰，男孩低着头接糖，水泥地和旧课桌被午后的光斜照。
- ALT：春天的村小教室里，老师弯下腰把一颗糖递给站在讲台边的男孩，窗外一片新绿

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Spring 2001 in a village primary school classroom in northern Jiangsu: a woman teacher in a faded blue cotton jacket bending down beside the blackboard, holding out a small orange candy to a round-faced boy in a padded jacket who stands with his head slightly lowered, worn wooden desks, cement floor, chalk dust in the afternoon light, wooden-framed window open to yellow rapeseed fields and a young willow, quiet tenderness, faces gentle and softly detailed, restrained.
```

### 22｜小卖部的糖（2000—2003）

- 文件：`story-22.png` → `public/images/stories/22.webp`
- 画面：2001 年夏天的小卖部：木板门卸下来靠在墙边，屋里比外面暗，木头货架上摆着酱油瓶、盐袋和火柴，砖砌柜台上铺一块玻璃，玻璃底下码着一排糖，老人弯下腰把糖递出来，男孩踮着脚，下巴刚够着柜台边。
- ALT：昏暗的小卖部里，戴解放帽的老人隔着玻璃柜台，把一颗糖递向踮脚的男孩

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Summer 2001 in a tiny village shop in northern Jiangsu: a wooden plank door taken off its hinges and leaning against the wall, the interior dim and cool compared with the bright yard outside, three tiers of wooden shelves with soy sauce bottles, salt packets, matches and exercise books, a brick counter topped with a sheet of glass, a row of wrapped candies lined up under the glass, a ledger with pencil marks, an elderly shopkeeper in a blue Mao cap and grey cloth jacket bending to hand a candy across the counter, a round-faced boy with a flat crew cut standing on tiptoe with his chin at the counter edge, dust in a slab of light from the doorway, warm and intimate, faces gentle and softly detailed.
```

### 23｜课间十分钟（2001—2004）

- 文件：`story-23.png` → `public/images/stories/23.webp`
- 画面：2001 年秋的苏北村小：操场是踩得发亮的泥地，几个男孩蹲在地上对着三个小坑弹玻璃珠，一个女孩在两根人腿撑起的皮筋中间抬脚，红砖平房的廊下，老师举着一只铁皮手摇铃，教室里木框窗户反着白光，空气里有浮土。
- ALT：村小的泥操场上，几个孩子蹲着弹玻璃珠，女生在跳皮筋，红砖教室的廊下老师正摇着手铃

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A village primary school playground in northern Jiangsu, early autumn 2001: a bare packed-earth yard polished by many feet, three small holes dug in the dirt, two boys crouching to flick glass marbles, other children slapping small printed picture cards on the ground, girls jumping a long rubber-band rope held between two classmates, a single-storey red-brick classroom building with wooden window frames behind, a teacher standing in the corridor holding a small brass hand bell, dust floating in the afternoon light, a concrete ping-pong table at the gate, faces gentle and softly detailed, lively and tender.
```

### 24｜猪菜与土霉素（2000—2003）

- 文件：`story-24.png` → `public/images/stories/24.webp`
- 画面：2001 年秋的小沈庄院子：母亲搬一张小板凳坐在墙根，面前是旧砧板和一大盆山芋藤，刀正落在砧板上，脚边一圈鸡仔在啄食，西南角砖砌的猪圈里两头猪扒着栏杆，院角晒着玉米和干菜。
- ALT：秋天的农家院子，母亲坐在小板凳上切猪菜，两只猪在圈里探头，一群鸡仔在脚边

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Autumn 2001 in a northern Jiangsu farmyard: a mother in a dark padded jacket and apron sitting on a low wooden stool against the brick wall, an old chopping board and a big basin of sweet potato vines in front of her, a worn cleaver mid-cut, green juice on her hands, a flock of yellowish young chickens pecking around a bamboo basket at her feet, two pigs leaning over the rail of a low brick pigsty in the corner, corn and drying vegetable bundles hung on the wall, warm hazy afternoon light, straw dust in the air, faces gentle and softly detailed.
```

### 25｜两周一次（2000—2003）

- 文件：`story-25.png` → `public/images/stories/25.webp`
- 画面：2001 年前后的苏北村庄：土路从远处一道坡上下来，男人推着二八自行车，后座绑着鼓鼓的蛇皮袋和报纸包，门口的男孩坐在两级台阶上，院子里晾着衣裳，天边是橘红的晚霞。
- ALT：黄昏的土路上，一个男人骑着旧自行车往村里来，车后座绑着蛇皮袋，男孩坐在门口台阶上

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A northern Jiangsu village lane at dusk around 2001: a lean Chinese man in a dark worn jacket riding an old black bicycle down a slope toward the village, a bulging woven sack and a newspaper-wrapped parcel tied to the rear rack, a small round-faced boy with a flat crop haircut sitting on the two stone steps of a red-brick farmhouse gate, laundry on a line, rice fields and low roofs behind, warm orange sky, dust in the low light, faces gentle and softly detailed, tender and restrained.
```

### 26｜于旺的那一嗓子（2002 年）

- 文件：`story-26.png` → `public/images/stories/26.webp`
- 画面：2002 年夏天的小沈庄：土路边一棵老槐树的影子里，泥地上用碎砖画出三个同心圆，几个孩子光着脚站在圈里，远处麦秸垛和红砖房。
- ALT：夏天的村口空地上，几个孩子围着画好的三个同心圆，一个壮实的男孩扬起手臂在喊

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A summer late afternoon in a northern Jiangsu village, 2002: three concentric circles scratched into the bare earth with a piece of broken brick, four or five village children in shorts and tank tops standing inside the rings, one sturdy older boy with his arm raised calling out, a big haystack and red-brick farmhouses behind, willow shade, gnats in the low sunlight, dust, bicycles leaning by the road, faces gentle and softly detailed, lively and tender.
```

### 27｜赞美诗（2000—2002）

- 文件：`story-27.png` → `public/images/stories/27.webp`
- 画面：2001 年冬夜的苏北农舍：一只黄灯泡吊在梁上，老人戴着蓝头巾，手里一只纳了一半的鞋底，针别在布上，男孩趴在小木桌边，桌上摆着搪瓷缸和一团麻绳。
- ALT：昏黄的灯下，老人坐在桌边纳鞋底，嘴里在唱，男孩趴在桌角跟着哼

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A winter night inside a northern Jiangsu farmhouse around 2001: a single warm bare bulb hanging from a beam, an elderly Chinese woman with grey hair pinned back and a blue headscarf sitting by a small wooden table, a half-finished cloth shoe sole in her hands with a needle stuck in it, a ball of hemp twine and an enamel mug on the table, a round-faced boy leaning on the table edge watching her, earthen wall, wooden wardrobe behind, muted browns and blues, faces gentle and softly detailed, quiet and tender.
```

### 28｜老虎鞋（1994—2002）

- 文件：`story-28.png` → `public/images/stories/28.webp`
- 画面：2002 年夏天的一间农舍：老木桌上铺一块蓝布，摆着一双小红布老虎鞋和一件暗红肚兜，虎头的黑线眼睛还清楚；旁边木衣柜开着一扇门，柜里叠着旧被褥，屋里有阳光和灰。
- ALT：旧木桌上铺着一块蓝布，上面放着一双褪色的红布老虎鞋和一个绣虎头的肚兜，旁边是敞开的木衣柜

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Summer 2002 inside an old northern Jiangsu farmhouse: a worn wooden table covered with a square of indigo cloth, on it a pair of small faded red cloth tiger-head baby shoes with black embroidered eyes and a little belly wrap with a tiger face, the fabric gently worn and one whisker missing, an old wooden wardrobe open beside it showing folded quilts, a woman's hands resting at the edge of the table, dust in a shaft of afternoon light, muted reds and blues, faces gentle and softly detailed, quiet and tender.
```

### 29｜猪圈上的罐头（2001—2003）

- 文件：`story-29.png` → `public/images/stories/29.webp`
- 画面：2002 年腊月的小沈庄院子：砖砌的猪圈在西南角，水泥盖板上散着碎玻璃和黄澄澄的糖水，两头猪凑在槽边，一位系围裙的母亲站在院子当中，手还举在半空，男孩抱着一只蓝边碗站在灶房门口不敢动，天是灰白的冬日。
- ALT：冬天的农家院子，女人站在院子当中举着手，猪圈盖上碎玻璃反光，男孩呆立在灶房门口

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A grey winter afternoon in a northern Jiangsu farmyard around 2002, the twelfth lunar month: a low brick pigsty in the corner with a cement slab roof, shattered clear glass and golden syrup running down the bricks toward the stone trough, two pigs nosing at it, a mother in a dark padded jacket and apron standing in the middle of the yard with one hand still raised in the air, her face tired and stricken, a small boy with a flat crew cut frozen in the kitchen doorway holding a blue-rimmed enamel bowl, bare date tree, hanging laundry, cold pale light, restrained and quietly tense, faces gentle and softly detailed.
```

### 30｜赖葡萄（2001—2003）

- 文件：`story-30.png` → `public/images/stories/30.webp`
- 画面：2002 年夏天的小沈庄堂屋窗外：水泥窗台上摊着一张旧作业纸，纸上排着一小把洗净的黑色种子，圆脸平头的男孩趴在窗台上用手护着，窗框木色发旧，院子里晾着衣裳，光是午后偏黄的日光。
- ALT：夏日午后的水泥窗台，男孩趴着看纸上摊开的黑色种子，墙根有苦瓜藤的影子

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Summer 2002 in a northern Jiangsu farmhouse: a worn cement windowsill with a hairline crack, a piece of old school paper spread on it with a row of washed black seeds drying in the sun, a round-faced boy with a flat crew cut lying with his chin on the sill and one hand cupped protectively over the seeds, weathered wooden window frame, laundry drying in the yard behind, a knitted bitter-melon vine climbing the wall corner, warm yellow afternoon light, dust motes, quiet and nostalgic, faces gentle and softly detailed.
```

### 31｜爷爷的三轮车（2002—2005）

- 文件：`story-31.png` → `public/images/stories/31.webp`
- 画面：2002 年秋的苏北乡路：老人戴一顶洗得发白的解放帽，弓着背蹬脚踏三轮车，车斗里的纸箱用麻绳捆得结结实实，纸箱中间留出一个窝，小男孩蹲在里面，只露出头和一只手，路边是收割过的稻田和一座水泥桥，车把上挂着塑料袋。
- ALT：乡村土路上，戴解放帽的老人蹬着装满纸箱的三轮车，车斗的纸箱中间坐着一个小男孩

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A country road in northern Jiangsu in the early 2000s: an elderly shopkeeper wearing a faded blue Mao cap pedaling a rusty three-wheel cargo bicycle, his back bent forward, the open steel cargo box filled with cardboard cartons bound tightly with hemp rope, a small boy tucked into a hollow among the boxes with only his round face and one hand showing, a candy bag and a box of salt beside him, plastic sheeting folded under the cartons, harvested rice fields and a low concrete bridge behind, late afternoon light, dust on the road, faces gentle and softly detailed, plain and tender.
```

### 32｜筷子（2000—2004）

- 文件：`story-32.png` → `public/images/stories/32.webp`
- 画面：小时候的小沈庄堂屋：小方桌一条腿垫着砖，桌面上摊开一把长短不一的竹筷子，圆脸平头的男孩低头一根一根比，母亲系着围裙端一只蓝边碗站在灶房门口，门里透出灶膛的火光，屋外院子已经擦黑。
- ALT：农家堂屋里，男孩把一把筷子摊在桌上逐根比较，母亲端着一只碗站在灶房门口

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Spring evening in a northern Jiangsu farmhouse around 2003: a small square wooden table with one leg propped on a brick, a bundle of bamboo chopsticks of uneven lengths spread out on the tabletop, a round-faced boy with a flat crew cut sitting on a low stool comparing two chopsticks end to end, a blue-rimmed enamel bowl of rice and two small dishes of pickles in front of him, a mother in an apron standing in the kitchen doorway holding another bowl, warm firelight from the brick stove behind her, tired face, dimming yard outside the open door, restrained and quietly tense, faces gentle and softly detailed.
```

### 33｜非典那年（2003 年春）

- 文件：`story-33.png` → `public/images/stories/33.webp`
- 画面：2003 年春的苏北农舍：堂屋窗玻璃蒙着一层水汽，男孩抬着手在玻璃上写字；屋里灶上坐着一口小锅，白气往上冒，桌上一只玻璃杯里是褐色的药水，背景有电视的红光。
- ALT：春天的农家院子，男孩在窗玻璃的水汽上写字，灶上小锅冒着醋的白气

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Spring 2003 in a northern Jiangsu farmhouse: a boy seen from behind standing at a wooden-framed window clouded with condensation, drawing on the glass with one finger, a small pot steaming on an earthen stove in the foreground, a glass of dark brown herbal drink on the table, a squat television glowing faintly in the corner, sparse furniture, pale green light from the yard outside, quiet and slightly uneasy mood, faces gentle and softly detailed.
```

### 34｜合校那年（三年级那年）

- 文件：`story-34.png` → `public/images/stories/34.webp`
- 画面：2003 年秋天的苏北：土路上板车装着四五张旧木课桌，桌腿朝上，父亲在前头拉，男孩在后头扶着；路两边是快熟的稻田，远处两排红砖平房的门开着，院子里长了草。
- ALT：秋天的土路上，一辆板车装着木课桌，父子一前一后推着，远处是两排空了的红砖教室

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Autumn 2003 in northern Jiangsu: a wooden handcart loaded with several old school desks stacked upside down on a dirt lane between ripening rice fields, a lean Chinese man in a dark worn jacket pulling the shafts, a round-faced boy with a flat crop haircut walking behind holding the load, two rows of red-brick village classrooms in the distance with doors standing open and grass growing in the empty yard, dusty golden afternoon light, long shadows, faces gentle and softly detailed, quiet and slightly wistful.
```

### 35｜转学戴洼（三年级那年）

- 文件：`story-35.png` → `public/images/stories/35.webp`
- 画面：2003 年秋天的戴洼小学：两排平房围着一块空地，一棵高大的梧桐树叶子半黄，落叶铺在泥地上，男孩背着布书包从校门走进去，远处教室后墙贴着红纸奖状。
- ALT：秋天的小学校门口，一个背书包的男孩往里走，门内一棵大梧桐落叶铺地

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Autumn 2003 at a small village primary school in northern Jiangsu: two rows of low brick classrooms facing a dirt yard, one tall plane tree with half-yellow leaves dropping onto the ground, a boy with a cloth schoolbag seen from behind walking in through the open gate, red paper award notices on the classroom wall, harvested rice fields beyond the wall, thin morning light, faces gentle and softly detailed, quiet and slightly wistful.
```

### 36｜外婆家的两年（三、四年级）

- 文件：`story-36.png` → `public/images/stories/36.webp`
- 画面：2003 年的苏北灶房：土灶两口锅，锅盖缝里冒白气，老人蹲在灶门口用火钳拨火，灶膛的火映在她脸上；男孩坐在矮桌前喝稀饭，墙根一排坛子，坛口扣着碗。
- ALT：清早的农家灶房，老人弯腰往灶膛里添稻草，锅里冒着白气，男孩坐在小桌前吃饭，墙边排着腌菜坛子

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Early morning in a northern Jiangsu farmhouse kitchen, around 2003: an old Chinese woman with grey hair in a bun crouching at the stove mouth feeding straw into the fire, orange firelight on her face, two iron woks in the earthen stove with steam escaping the wooden lids, a round-faced boy sitting at a low table eating rice porridge with pickles, a row of clay pickle jars with bowls on top along the wall, soot-darkened wall, warm morning light through the doorway, faces gentle and softly detailed, quiet and tender.
```

### 37｜乡政府食堂（2003—2005）

- 文件：`story-37.png` → `public/images/stories/37.webp`
- 画面：2004 年冬天的乡政府食堂：墙上一人高的白瓷砖被油烟熏出黄印，靠门一口大铁锅，旁边四层蒸笼冒着白汽；父亲系白围裙在案子前切萝卜，一个男孩坐在角落的长凳上，把作业本摊在腿上写。
- ALT：乡政府食堂的灶间，父亲系着白围裙在案板前切菜，蒸汽从蒸笼里冒出来，男孩坐在角落长凳上写作业

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Winter 2004 inside a township government canteen kitchen in northern Jiangsu: a low-ceilinged room with white tiled walls stained by cooking smoke, a huge iron wok with a wooden lid weighted by a brick, stacked bamboo steamers releasing thick steam that beads on the ceiling, a lean middle-aged cook in a white apron slicing radishes on a worn wooden board, short nails and small burn marks on his hands, a round-faced boy in a padded jacket sitting on a long backless bench in the corner doing homework on his knees, a middle-aged canteen manager with a ring of keys at the serving window, enamel bowls and aluminium lunch boxes on the counter, pale winter light through a high window, faces gentle and softly detailed, quiet and lived-in.
```

### 38｜小于小吃部（2004 年）

- 文件：`story-38.png` → `public/images/stories/38.webp`
- 画面：2004 年杨口乡街面的一间小吃部：天刚亮，门口支着油锅，母亲围着围裙在摊鸡蛋饼，父亲在后厨端出一盆豆腐脑，靠墙的小方桌上摊着作业本，墙面被油烟熏黄。
- ALT：乡镇小吃部的清晨，门口油锅冒着热气，父母在灶前忙碌，男孩在角落小桌写作业

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Early morning at a tiny street food shop in a northern Jiangsu township, 2004: one narrow storefront with a smoking oil griddle at the door, a woman in an apron spreading egg batter, a man carrying a basin of doufunao from the back kitchen, steam and warm haze, walls yellowed by cooking smoke, a small wooden table against the wall where a boy does homework with a pencil, bicycles passing on the street outside, grey-blue dawn, faces gentle and softly detailed, warm and restrained.
```

### 39｜五百米（五年级）

- 文件：`story-39.png` → `public/images/stories/39.webp`
- 画面：2004 年前后的杨口乡街面：天刚亮，水泥路上留着水痕，男孩背着布书包沿杨树往东走，身后的小吃部门口支着油锅，白汽升起；前头不远处是学校的铁门和两层教学楼。
- ALT：清晨的乡镇街道，一个背书包的男孩沿着杨树往东走，身后的小店门口冒着白汽

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Early morning on a small township street in northern Jiangsu in the mid 2000s: a boy with a cloth schoolbag walking east along a cracked concrete road lined with poplar trees, a narrow food shop behind him with a steaming oil griddle at the door and a woman in an apron on the threshold, ahead a school gate and a two-storey teaching building, wet patches on the road, bicycles leaning against walls, low warm sunlight, faces gentle and softly detailed, quiet and ordinary.
```

### 40｜去淮安的那班车（2005 年秋）

- 文件：`story-40.png` → `public/images/stories/40.webp`
- 画面：2005 年秋天的路上：老式中巴车里坐着零散的乘客，男孩把脸贴近车窗，窗外先是收割后的稻田和水渠，远处城市的楼群在灰白的天空下渐渐出现。
- ALT：一辆乡镇中巴行驶在秋天的公路上，男孩靠着车窗，窗外稻田渐渐变成楼房

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu life 1990s–2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Autumn 2005, an old minibus on a road from a northern Jiangsu township toward Huai'an city: a boy with a flat crop haircut seen from behind, face close to the window, worn plastic seats, hanging ticket punch, passengers with bags of vegetables, harvested rice fields and irrigation ditches outside giving way to low city buildings and utility poles in the distance, dusty afternoon light, faces gentle and softly detailed, quiet anticipation.
```

### 41｜淮安市一中（2006 年 9 月）

- 文件：`story-41.png` → `public/images/stories/41.webp`
- 画面：2006 年秋天的初中教室：两排日光灯管把课桌照得发白，窗玻璃上映出教室里的灯，窗外是黑的，黑板边写着课程表，学生们伏在桌上写作业。
- ALT：初中晚自习的教室，日光灯亮着，窗外一片黑，学生们低头写字

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city school life 2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A junior high evening study hall in Huai'an, 2006: a long classroom lit by two rows of fluorescent tubes, students bent over desks writing, chalk dust in the cold white light, the blackboard and a wall clock, windows black with night and reflecting the lamps, ceiling fans still, a boy in the middle rows seen from behind, quiet and slightly lonely, faces gentle and softly detailed.
```

### 42｜住校第一夜（2006 年 9 月）

- 文件：`story-42.png` → `public/images/stories/42.webp`
- 画面：2006 年秋天的淮安市一中宿舍：八人间的铁架床，靠窗的上铺铺着凉席和叠好的被子，蚊帐挂在帐钩上，床下摆着红色暖水瓶和两个塑料盆；母亲穿着深色外套站在门口，手扶着门框回头，男孩坐在上铺看着她的背影。
- ALT：初中宿舍里，母亲站在门口回头，男孩坐在靠窗的上铺，走廊的灯光从门上的小窗透进来

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A first night in a junior high boarding dormitory in Huai'an, September 2006: a narrow room with iron bunk beds, an upper bunk by the window neatly made with a straw mat and a folded quilt, a white mosquito net tied to hooks, a red thermos and plastic basins under the bed, a mother in a dark jacket pausing in the doorway and looking back with one hand on the frame, a thin boy sitting on the upper bunk, a small radio on a nearby pillow, the corridor light falling through the small door window in a yellow stripe, city lights and a faint reddish glow beyond the window, faces gentle and softly detailed, quiet and tender.
```

### 43｜慢班（2006—2009）

- 文件：`story-43.png` → `public/images/stories/43.webp`
- 画面：2007 年春天的初中教室：靠窗的后排，一个瘦男生低头写题，桌上摊着练习册和一本封皮磨白的错题本，窗外是操场边的梧桐；前排同学有的趴着睡，黑板上留着半版没擦净的板书。
- ALT：初中教室的后排，一个男生伏在桌上做题，桌上摞着一本翻烂的错题本

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city junior high school 2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A junior high classroom in Huai'an in the spring of 2007: a thin boy in the back row by the window bent over an exercise book, a worn notebook with a rubbed-white cover open beside him, a stack of textbooks, sunlight through the window onto his sleeve, plane trees outside, a half-erased blackboard at the front, two classmates asleep on their desks, faces gentle and softly detailed, quiet determination.
```

### 44｜清江中学（2009 年 9 月）

- 文件：`story-44.png` → `public/images/stories/44.webp`
- 画面：2009 年秋天的清江中学操场：夕阳把跑道照成暗红色，一队穿校服的学生正在跑操，队伍后面一个瘦男生独自跑着，看台和教学楼在暮色里。
- ALT：黄昏的高中操场，一队学生跑过跑道，一个男生落在队伍后面

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city high school life 2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Dusk at a key high school track in Huai'an, 2009: a class of students in loose blue-and-white uniforms running in formation on a red cinder track, one thin boy trailing at the back of the line, long shadows, floodlight poles, the teaching building with lit windows in the background, dry grass at the track edge, faces gentle and softly detailed, restrained and slightly melancholy.
```

### 45｜于鑫（2009—2012）

- 文件：`story-45.png` → `public/images/stories/45.webp`
- 画面：2009 年秋天乡镇办事处的走廊：白墙下半截刷着绿漆，木长椅上坐着一个穿校服的高中男生，手里捏着一张复印纸，纸边被手汗捂得发软；户籍窗口的玻璃后面摆着台历和一只印着红字的搪瓷杯，窗外停着一排自行车。
- ALT：乡镇办事处走廊里的长椅，一个高中生攥着户口簿复印件坐在窗口前

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese small-town government office 2000s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A corridor in a small township administrative office in northern Jiangsu in 2009: whitewashed walls with a green painted dado, a wooden bench along the wall, a high school boy in a loose blue-and-white tracksuit sitting with a photocopied sheet in his hand, the paper softened by sweat, a service window with frosted glass, a calendar and an enamel mug on the sill, bicycles parked outside the window, afternoon light falling in a long stripe, faces gentle and softly detailed, quiet hesitation.
```

### 46｜菜市场没来（2010—2016）

- 文件：`story-46.png` → `public/images/stories/46.webp`
- 画面：2010 年代的杨口乡：凌晨四点，屋里只亮一盏灯泡，案板上摊着一大团面，母亲卷着袖子在揉，旁边一台铁壳压面机，湿布下面盖着切好的馄饨皮，窗玻璃上有一层雾气。
- ALT：天还没亮的灶间，母亲在案板前和面，压面机旁堆着一沓沓馄饨皮

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Four in the morning in a small township shop-house in northern Jiangsu, around 2010: a bare bulb above a wide wooden board dusted with flour, a middle-aged woman with sleeves rolled up kneading a large mound of dough, an iron noodle-pressing machine beside her, neat stacks of wonton wrappers under a damp cloth, a scale and plastic bags, steamed-up window, deep blue darkness outside, flour on her eyebrows, faces gentle and softly detailed, quiet and worn.
```

### 47｜电线杆上的父亲（2010—2016）

- 文件：`story-47.png` → `public/images/stories/47.webp`
- 画面：2011 年春的苏北田野：一根水泥电线杆立在麦田边，杆上有红漆写的号，父亲系着帆布安全带挂在杆上，脚下是绑着铁脚扣的鞋；地头一位妇女仰着头，手里攥着一副旧线手套，一个男孩拎着塑料壶站在旁边。
- ALT：春天的麦田边，父亲穿着脚扣爬在水泥电线杆上，母亲在地头仰头看，手里攥着一副线手套

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Spring 2011 in the wheat fields of northern Jiangsu during a rural power grid upgrade: a tall grey concrete utility pole with red painted numerals, a lean middle-aged lineman in an old dark jacket climbing with iron climbing spikes strapped over his shoes and a canvas safety belt looped around the pole, small against the pale sky, aluminium cable spooling off a reel below, two workers resting in the shade of a tree, a woman at the field edge looking up with a pair of cotton work gloves clutched in her hands, a boy holding a plastic kettle, young green wheat and dry ditches, faces gentle and softly detailed, tense and quiet.
```

### 48｜鼻梁上的眼镜（2011 年）

- 文件：`story-48.png` → `public/images/stories/48.webp`
- 画面：2011 年秋天的眼镜店：玻璃柜台里摆着镜架，墙上挂着视力表，男孩侧身对着镜子，鼻梁上架着一副黑框眼镜，日光灯把他的侧影照得很清楚。
- ALT：眼镜店里，一个男生对着镜子试戴黑框眼镜，镜子里是他清晰起来的脸

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city life 2000s–2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a small optical shop in Huai'an, 2011: glass display counters of eyeglass frames, an eye chart on the wall, a thin teenage boy in a school jacket standing before a mirror trying on black-framed glasses, seen from the side and slightly behind, the shopkeeper's hands adjusting the temple, fluorescent light, autumn afternoon through the shop window, faces gentle and softly detailed, quiet and tender.
```

### 49｜高三的台灯（2011—2012）

- 文件：`story-49.png` → `public/images/stories/49.webp`
- 画面：2012 年春的出租屋：一间小屋，桌上一盏铁皮罩旧台灯，灯下摊着成摞的油印试卷和一本贴满错题的硬壳本；男孩戴着黑框眼镜低头做题，母亲坐在床边削苹果，父亲拎着一袋米停在门口，窗外是对面楼的灯。
- ALT：深夜的出租屋，男孩在旧台灯下做题，母亲坐在床边削苹果，父亲的身影停在门口

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Late night in a small rented study room near a key high school in Huai'an, March 2012: a single bare room with a desk under an old enamel-shaded desk lamp that throws one warm pool of light, stacks of mimeographed exam papers and a thick homemade error notebook with taped edges, a thin teenage boy with black-framed glasses bent over the desk, a bowl of egg soup steaming at the corner of the desk, a mother sitting on the edge of the bed peeling an apple in one long ribbon, a father's silhouette pausing in the doorway with a bag of rice, city windows and a faint blue television glow outside, faces gentle and softly detailed, tired and tender.
```

### 50｜送考（2012 年 6 月）

- 文件：`story-50.png` → `public/images/stories/50.webp`
- 画面：2012 年 6 月的高中校门口：红白塑料警戒线绑在树和铁栏杆之间，线外是打伞、摇扇子的家长；母亲穿一件红外套站在槐树下，父亲拎着布袋站在旁边半步，男孩背着文件袋往铁门走，回头看了一眼。
- ALT：高考的校门口，红色警戒线外站满家长，母亲穿红外套，父亲拎着布袋，男孩走进校门时回头

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Morning of the college entrance exam, June 2012, outside a high school gate in Huai'an: a red-and-white plastic caution tape strung between trees and iron railings, a dense crowd of parents with umbrellas and paper fans behind the line, a woman in a bright red jacket standing under a locust tree, a quiet lean man beside her holding a cloth bag with two bottles of water, a thin eighteen-year-old boy with black-framed glasses walking toward the gate and looking back over his shoulder, cicada-heavy summer light, hot pavement, faces gentle and softly detailed, hopeful and restrained.
```

### 51｜高考出分那天（2012 年 6 月）

- 文件：`story-51.png` → `public/images/stories/51.webp`
- 画面：2012 年 6 月的乡镇网吧：吊扇、成排的旧显示器和塑料椅，男生坐在屏幕前，手放在键盘上，屏幕的冷光照亮他半边脸，窗外是深蓝的夜色。
- ALT：夏夜的乡镇网吧里，一个男生坐在电脑前，屏幕的光照着他的侧脸，身后站着几个同龄人

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese small-town life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small-town internet cafe in northern Jiangsu on a hot June night, 2012: rows of old CRT monitors glowing pale blue, plastic chairs, a ceiling fan, a thin eighteen-year-old boy with short hair sitting before a screen seen from behind and slightly to the side, screen light on his cheek, other students waiting behind him, cigarette haze and mosquito coil smoke, an open door letting in deep blue night and a street lamp, faces gentle and softly detailed, tense and quiet.
```

### 52｜一张志愿表（2012 年 7 月）

- 文件：`story-52.png` → `public/images/stories/52.webp`
- 画面：2012 年夏天的一张饭桌：志愿表摊在桌面上，格子里已经写了几个学校名字，一支圆珠笔压在纸角，旁边是冒着热气的茶杯和一副折起的老花镜。
- ALT：饭桌上摊开一张志愿表，旁边放着一支笔、一副老花镜和一只搪瓷茶杯

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A summer evening around a family dinner table in a northern Jiangsu home, 2012: a printed application form spread flat on the table with faint grid lines (no readable text), a ballpoint pen resting on the corner, a glass cup of green tea steaming, a pair of folded reading glasses, a plate of watermelon rinds pushed aside, an electric fan blurred at the edge, warm lamplight, the hands of an older woman pointing at the paper, faces out of frame, faces gentle and softly detailed, quiet and thoughtful.
```

### 53｜凤凰城的夏天（2013 年夏）

- 文件：`story-53.png` → `public/images/stories/53.webp`
- 画面：2013 年夏天的苏州小区门口：白色岗亭，玻璃上贴着通知纸，一个穿藏青保安服、戴大檐帽的瘦青年立正站在岗亭外侧，右手抬到帽檐；道闸抬起，一辆深色轿车正在驶出，路对面的绿化带被太阳晒得发白。
- ALT：小区大门口的保安岗亭，一个戴大檐帽的年轻保安站在太阳下，身后是自动抬起的道闸

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese suburban residential compound 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. The gate of a Chinese residential compound in Suzhou in the summer of 2013: a small white guard booth with notices taped inside the glass, a thin young security guard in a navy uniform and peaked cap standing at attention outside it, his right hand raised to the brim in a salute, a raised barrier and a dark sedan driving out, clipped hedges bleached by the sun, a plastic stool and an electric fan visible inside the booth, heat shimmer on the asphalt, faces gentle and softly detailed, quiet endurance.
```

### 54｜财经学院的两年（2013—2015）

- 文件：`story-54.png` → `public/images/stories/54.webp`
- 画面：2014 年春末的会计实训教室：长条桌上摊着账页和算盘似的练习册，学生低头填写，窗户开着，梧桐叶的影子落在水泥地上，讲台上放着一沓练功券。
- ALT：会计实训教室里，学生们伏在桌上做账，窗外是高大的梧桐树

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese vocational college life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A late spring accounting practice classroom in Huai'an, 2014: long desks covered with ledger sheets and practice books, students bent over writing, a stack of banknote-sized practice slips on the teacher's desk, tall plane trees outside the open windows casting leaf shadows on the cement floor, an old ceiling fan, afternoon light, a thin young man in the middle rows seen from behind, faces gentle and softly detailed, quiet and a little adrift.
```

### 55｜华道数据的工位（2014—2015）

- 文件：`story-55.png` → `public/images/stories/55.webp`
- 画面：2014 年秋天的呼叫中心：一排排灰色隔断，桌上摆着耳麦和水杯，年轻人低头对着屏幕说话，窗外是昆山厂区的灰白天色和厂房轮廓。
- ALT：格子间里，一个年轻人戴着耳麦坐在电脑前，屏幕的冷光落在脸上，周围是一排排同样的隔断

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese workplace life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A call center floor in Kunshan, 2014: rows of low grey cubicle partitions, young workers wearing headsets seated at old monitors, pale blue screen light on their faces, water bottles and notebooks on desks, a supervisor standing far down the aisle, big windows showing flat factory buildings and grey sky, seen from behind and at a distance, faces gentle and softly detailed, restrained and slightly oppressive.
```

### 56｜第一份辞职信（2015 年 7 月）

- 文件：`story-56.png` → `public/images/stories/56.webp`
- 画面：2015 年 7 月的昆山：老小区的宿舍楼，阳台上晾着工服和床单，年轻人拖着深蓝色行李箱走在树影里，背影，上午的阳光把地面照得发白。
- ALT：夏天的宿舍楼下，一个年轻人拖着行李箱往外走，身后是晾着衣服的阳台

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A July morning in Kunshan, 2015: an old residential building used as a worker dormitory, uniforms and sheets drying on balcony railings, a thin young man with short hair dragging a worn dark blue suitcase along a tree-shaded path, seen from behind, morning sun on pale concrete, bicycles parked by the wall, a glimpse of factory roofs and power lines, faces gentle and softly detailed, quiet and uncertain.
```

### 57｜行李箱与两千七百元（2015 年 7 月）

- 文件：`story-57.png` → `public/images/stories/57.webp`
- 画面：2015 年 7 月的苏州园区：烈日下的街道，年轻人拖着旧行李箱，站在一栋挂着招聘横幅的楼前，路面反着白光，远处梧桐树影很短。
- ALT：盛夏的苏州街头，一个年轻人拖着行李箱站在人才市场门口，柏油路被晒得发白

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A hot July noon in Suzhou 2015: a thin young Chinese man in his early twenties with short hair, wearing a faded polo shirt and carrying a worn suitcase, stands at the entrance of a job market building with red banners (no readable text), white sunlight on asphalt, short tree shadows, heat haze, vending machine and bicycles, figures seen from behind, lonely and restrained.
```

### 58｜昌硕的大门（2015 年秋）

- 文件：`story-58.png` → `public/images/stories/58.webp`
- 画面：2015 年秋的上海昌硕厂区门口：铁栅栏内是望不到头的白色厂房，队伍在门口拐了几个弯，地上是被晒出的白光，白色大巴停在路边。
- ALT：电子厂大门外排着长长队伍，年轻人拎着行李，一辆白色大巴停在路边

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese factory city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. The gate of a huge electronics factory near Shanghai in early autumn 2015: white multistory factory buildings behind tall iron fences, a long serpentine queue of young migrant workers holding bags and suitcases, a white coach bus parked at the curb, morning light, dust in the air, a distant security guard, seen from a respectful distance, faces gentle and softly detailed, restrained and quiet.
```

### 59｜流水线上的月亮（2016 年）

- 文件：`story-59.png` → `public/images/stories/59.webp`
- 画面：2016 年春天的昌硕厂区：凌晨下班时分，橘黄路灯光落在水泥地上，穿灰色工服的年轻人站在路边抬头，天边月亮很淡，远处厂房还亮着白灯。
- ALT：夜班下班后的厂区，路灯亮成两排，一个穿工服的年轻人站在路边抬头看天

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese factory city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A factory district at dawn in 2016: rows of orange streetlamps still burning, a young worker in a gray uniform standing alone at the roadside looking up at a pale fading moon above the roof of a long white workshop, low concrete dormitory buildings, thin morning mist, electrical poles and wires, seen from behind, faces gentle and softly detailed, lonely and quiet.
```

### 60｜第一笔汇款（2016 年）

- 文件：`story-60.png` → `public/images/stories/60.webp`
- 画面：2016 年春的上海厂区宿舍楼下：一排小店亮着白炽灯，铁架上挂着运动鞋，年轻人穿灰色工服站在摊位前，手腕上一圈浅浅的勒痕，手里捏着一张窄窄的工资条，路面还有白天的余热。
- ALT：电子厂宿舍楼下的小店门口，一个穿工服的年轻人拎着塑料袋站在灯下，手里捏着一张工资条

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Evening at a factory dormitory street in Shanghai, spring 2016: a row of tiny shops glowing with bare bulbs, sneakers hanging from a metal rack, a young worker in a gray uniform standing before a shoe stall holding a narrow pay slip, a faint red band mark on his wrist, a plastic bag at his feet, warm dusty pavement, other workers drifting past in the background, seen from a respectful distance, faces gentle and softly detailed, quiet and thoughtful.
```

### 61｜于长红的工牌（2016 年）

- 文件：`story-61.png` → `public/images/stories/61.webp`
- 画面：2016 年昆山一家电子厂的宿舍楼下：水泥地，晾衣绳上挂着工服，中年女工穿着深色外套，低头把胸前那块蓝底工牌翻过来看，工牌套上有明显的划痕，背景是厂房和一排电动车。
- ALT：厂区宿舍楼下，一个中年女工低头看胸前的工牌，挂绳是蓝色的

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A factory dormitory yard in Kunshan, 2016: a middle-aged Chinese woman in a dark padded jacket standing on concrete, looking down at a plain blue ID badge on a lanyard around her neck and turning it over with her fingers, a scratched transparent badge holder, laundry lines with uniforms, scooters parked in a row, a low factory building and grey sky behind, no readable characters anywhere, faces gentle and softly detailed, quiet and restrained.
```

### 62｜2016 年 11 月 9 日（2016 年 11 月）

- 文件：`story-62.png` → `public/images/stories/62.webp`
- 画面：2016 年 11 月的高铁车厢：窗边坐着穿深色外套的年轻人，手机屏幕的光映在脸上，窗外是灰黄的平原和一排排电线杆，车厢里灯很白。
- ALT：高铁车窗旁，一个人低头看着手机，窗外是后退的华北田野

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese railway travel 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Interior of a Chinese high speed train in November 2016: a young man in a dark padded jacket sitting by the window, head lowered over a glowing phone, reflection of the pale screen on the glass, gray-brown northern farmland and bare poplar rows sliding past outside, a few other passengers blurred in the aisle, cold white ceiling lights, seen from behind and slightly above, faces gentle and softly detailed, restrained and still.
```

### 63｜链家的工牌（2016 年 12 月）

- 文件：`story-63.png` → `public/images/stories/63.webp`
- 画面：2016 年 12 月的昆山街头：玻璃门门店挂着绿色招牌，门口立着房源展板，穿藏青西装的年轻人抱着一沓单页站在街口，呼出的白气很淡。
- ALT：冬天的街口，一个穿西装的年轻人抱着一沓传单站在房产门店外

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese small city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A street corner in Kunshan in December 2016: a small real estate shopfront with a green signboard (no readable letters), two listing boards standing outside, a young man in an overpriced navy suit holding a stack of flyers, breath faintly visible in the cold, gray sky, bicycles and scooters parked along the curb, bare plane trees, seen from behind, faces gentle and softly detailed, subdued and restrained.
```

### 64｜链家的雨天（2016—2017）

- 文件：`story-64.png` → `public/images/stories/64.webp`
- 画面：2017 年 1 月的昆山街头：门店玻璃门上蒙着雾，门口地垫湿了一片，穿藏青西装的年轻人肩头湿透，手里捏着软塌塌的房源单，经理站在门边递毛巾，门外雨丝斜着落。
- ALT：雨天的房产门店里，经理把一条干毛巾递给刚进门的年轻人，他手里的房源单被雨打软了

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small real estate shopfront in Kunshan on a rainy January day, 2017: fogged glass door, wet doormat, a young man in a navy suit with soaked shoulders and wet hair holding a limp paper listing sheet, an older manager in a crisp shirt standing at the door offering a dry towel, rain streaking outside, warm interior light reflected on the wet floor, listing boards and a desk in the background, faces gentle and softly detailed, quiet and restrained.
```

### 65｜广兴的夜班（2017 年初）

- 文件：`story-65.png` → `public/images/stories/65.webp`
- 画面：2017 年初的广兴电子厂夜班：车间白灯下一条长长的流水线，托盘里排着散热风扇模组，几个穿工服的人低头作业，窗外是黑的。
- ALT：夜里的电子厂车间，一条流水线上摆着风扇模组，工人低头作业

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese factory city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Night shift inside a small electronics factory in Kunshan, early 2017: a long assembly line under flat fluorescent light, trays of small computer cooling fan modules, a few workers in blue smocks standing at their stations with heads lowered, a window showing pure black outside, faint haze in the air, one worker seen from behind in the foreground, faces gentle and softly detailed, tired and quiet.
```

### 66｜飞轮（2017 年 3 月）

- 文件：`story-66.png` → `public/images/stories/66.webp`
- 画面：2017 年 3 月的机械厂车间：彩钢瓦顶、天窗落下的白光，年轻人站在车床旁，穿深色工装的师傅在另一侧，靠墙一台老冲床的飞轮很大，地上画着黄线。
- ALT：机械加工车间里，一个年轻人站在数控车床前，远处是巨大的飞轮设备

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese small factory life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a small machine shop in Kunshan, spring 2017: corrugated steel roof with skylights casting pale shafts of light and dust, a young apprentice standing at a CNC lathe with his back to us, an older worker in dark work clothes farther along, a big old press with a heavy flywheel against the wall, yellow safety line painted on the oily concrete floor, coolant mist, faces gentle and softly detailed, tense but restrained.
```

### 67｜仓库里的一道光（2017—2018）

- 文件：`story-67.png` → `public/images/stories/67.webp`
- 画面：2017 年的花桥仓库：四五层高的货架排到看不见尽头，通道里一个穿马甲的年轻人握着扫码枪，手里纸箱上的标签反着光，顶灯很亮。
- ALT：高大的仓库货架间，一个年轻人拿着扫码枪站在通道里，屏幕的光落在脸上

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese logistics warehouse life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a vast e-commerce warehouse in 2017: tall steel shelving racks receding into depth, a young worker in a gray-blue vest standing in the aisle holding a handheld barcode scanner, cardboard boxes with blank labels, a faint glow from the scanner screen on his face turned three quarters away, ceiling lights in rows, dust in the air, a distant forklift silhouette, faces gentle and softly detailed, calm and wondering.
```

### 68｜双十一（2017 年 11 月）

- 文件：`story-68.png` → `public/images/stories/68.webp`
- 画面：2017 年 11 月 11 日凌晨的物流仓库：高高的货架一排排伸向深处，通道里一个穿马甲的年轻人举着扫码枪，枪口红光落在货架标签上，屏幕的蓝光照着脸，远处传送带上纸箱堆得高出护栏。
- ALT：半夜的仓库通道里，年轻人举着扫码枪对着货架，屏幕上是一片库位格子和波次号，远处传送带堆着纸箱

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Deep inside an e-commerce warehouse at 2 a.m. on 11 November 2017, the Singles Day sale: tall steel racks fading into darkness, a young worker in a gray-blue vest raising a handheld scanner toward a shelf label, a thin red beam and pale blue screen glow on his face, a conveyor line in the distance piled with cardboard boxes above its guard rails, ceiling lamps in long rows, cold air and dust, other workers small in the background, faces gentle and softly detailed, exhausted but alert.
```

### 69｜一个念头压了两年（2018 年秋）

- 文件：`story-69.png` → `public/images/stories/69.webp`
- 画面：2018 年秋的花桥物流园外：铁皮围墙和货车影子被夕阳拉长，年轻人坐在马路牙子上低头看手机，屏幕发着微光，路边草已经泛黄。
- ALT：黄昏的物流园门口，一个年轻人坐在台阶上看手机，屏幕上是课程页面

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese industrial suburb life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A logistics park gate outside Kunshan at dusk in autumn 2018: long corrugated metal fence, parked trucks with dusty wheels, a young man in a dark jacket sitting on the curb looking down at a glowing phone, dry grass at the roadside, warm low sunlight and long shadows, a distant guard booth, seen from behind and to the side, faces gentle and softly detailed, hesitant and quiet.
```

### 70｜父亲的一万块钱（2018 年秋）

- 文件：`story-70.png` → `public/images/stories/70.webp`
- 画面：2018 年秋昆山一间很小的出租屋：白灰斑驳的墙，屋里只有一张床、一个白色两门旧衣柜、一张木桌和两把凳子；父亲背对镜头伸手进白色衣柜里翻找，母亲扎着马尾系着围裙，端着一碗饭站在桌边；二十四岁的儿子戴细框眼镜、穿黑色卫衣，坐在凳子上；桌上四碗菜和一小沓钱，头顶灯泡昏黄，小窗外是傍晚的民房，屋里没有电视。
- ALT：昆山狭小的出租屋里，父亲从白色旧衣柜里取钱，母亲系着围裙站在桌边，二十四岁戴眼镜的年轻人穿着黑卫衣坐在木桌旁

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese factory-town rental life 2010s nostalgic Chinese picture-book memoir style, soft golden evening light, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A very small cramped rented single-story room behind village houses near a factory in Kunshan, autumn 2018: bare whitewashed walls and concrete floor, the room contains only a simple wooden bed with an old woven mat and folded quilt in the corner, a white-painted wooden two-door wardrobe, clearly white, a small plain wooden table and two wooden stools, nothing else, no television, no sideboard, no shelves, no plants; a middle-aged father with a high receding hairline and bald temples in a dark jacket stands at the open white wardrobe reaching inside toward a white plastic bag; a mother with a low ponytail in a plain apron stands beside the table holding a bowl and a dishcloth; a slim 24-year-old son with short hair and thin-framed glasses in a plain black hoodie sits on one stool at the small table laid with four home-cooked dishes, stir-fried luffa with egg, braised fish, salted duck eggs and peanuts, with a neat stack of banknotes beside the dishes; one dim warm bare bulb overhead, dusk light from a small window, cramped and humble, quiet and restrained, faces gentle and softly detailed.
```

### 71｜第一次到北京（2018 年 10 月）

- 文件：`story-71.png` → `public/images/stories/71.webp`
- 画面：2018 年 10 月的北京南站出站大厅：钢结构的拱顶一层层排开，光从玻璃上落下来，人潮在下面流动，一个拖着深蓝行李箱的年轻人停下脚步抬头看。
- ALT：北京南站的巨大拱形穹顶下，一个拖着行李箱的年轻人仰头站着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. The concourse of Beijing South Railway Station in October 2018: a vast arched steel-and-glass roof, pale daylight falling in long bands onto a polished floor, a crowd of travelers with luggage funneling toward exits, one young man with a dark blue suitcase standing still and looking up, small in the frame, seen from behind, faces gentle and softly detailed, awed and restrained.
```

### 72｜农光东里（2018 年 11 月）

- 文件：`story-72.png` → `public/images/stories/72.webp`
- 画面：2018 年秋的农光东里：红砖六层老楼排成一列，楼道口堆着自行车，一扇窗透出暖光，楼下的三轮车摊子还亮着一盏小灯，杨树很高。
- ALT：夜色里的红砖老楼，六层，一扇窗亮着灯，楼下有个煎饼摊

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Beijing old neighborhood 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A Beijing old residential compound at night in October 2018: a row of six story red brick buildings with no elevators, narrow lane crowded with parked cars and bicycles, one window glowing warm on the fourth floor, a small three wheeled breakfast cart below with a single lamp, tall poplar trees, a lone figure walking in, seen from behind, faces gentle and softly detailed, quiet and slightly lonely.
```

### 73｜潘家园的课堂（2018 年 11 月）

- 文件：`story-73.png` → `public/images/stories/73.webp`
- 画面：2018 年 11 月的培训机房：一排排台式机摆在长桌上，屏幕亮着蓝白的光，十几个年轻人低着头，前排投影的白幕还没收起，窗外天已经黑了。
- ALT：机房里一排排电脑亮着，年轻人低头敲代码，屏幕的光映在脸上

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city classroom life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A computer training classroom in Beijing in November 2018: rows of desktop monitors glowing pale blue along long desks, a dozen young adults typing with heads lowered, a projector screen pulled down at the front, a whiteboard with faint scribbles (unreadable), warm ceiling lights against dark windows, one student seen from behind in the foreground, faces gentle and softly detailed, focused and quiet.
```

### 74｜第一次运行成功（2018 年 11 月）

- 文件：`story-74.png` → `public/images/stories/74.webp`
- 画面：2018 年 11 月的机房深夜：只剩一两台机器亮着，年轻人凑近显示器，屏幕的光照在镜片和桌面上，旁边的本子上写满代码。
- ALT：深夜的机房里，一个年轻人凑近屏幕，屏幕上是一行刚跑出来的字符

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city classroom life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A dark computer room at night in November 2018: only a few monitors still glowing, a young man leaning close to the screen with the pale light on his glasses and hands, an open notebook covered with handwritten code lines (illegible), a disposable cup, chairs pushed back, the rest of the room in deep blue shadow, seen from behind and to the side, faces gentle and softly detailed, quiet and hopeful.
```

### 75｜最难的一章（2019 年 1 月）

- 文件：`story-75.png` → `public/images/stories/75.webp`
- 画面：2019 年 1 月的宿舍小桌：摊开的笔记本上写满密密麻麻的字和代码行，几支笔，一杯泡面，笔记本屏幕的冷光照在纸页上，窗外是黑的。
- ALT：桌上摊开的笔记本写满代码，旁边一杯泡面，屏幕亮着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Beijing shared room 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A cramped shared room desk at midnight in January 2019: an open notebook filled with dense illegible handwriting and code lines, several pens, a cup of instant noodles with faint steam, a laptop screen casting cool blue light over the paper, an iron bunk bed frame in the background, dark window, no people or only a shoulder of a figure at the edge, quiet and absorbed.
```

### 76｜春节回家（2019 年 2 月）

- 文件：`story-76.png` → `public/images/stories/76.webp`
- 画面：2019 年除夕的苏北堂屋：灯泡昏黄，八仙桌上五六个菜碗掀开了盖，热气刚起来；母亲围着沾面粉的围裙站在灶房门口，父亲拎着布袋进门，深蓝色行李箱靠在墙边，门上贴着新对联。
- ALT：除夕傍晚的堂屋，八仙桌上摆着掀开碗的年夜饭，母亲在灶房门口，父亲拎着烧纸的袋子进门，行李箱靠在墙边

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A northern Jiangsu farmhouse main room on New Year's Eve 2019: a warm bare bulb over an old square wooden table set with five or six uncovered dishes, faint steam rising, a mother in a flour-dusted apron standing at the kitchen doorway, a quiet lean father entering with a cloth bag, a dark blue suitcase leaning against the whitewashed wall, fresh red couplets on the door outside, cold blue dusk beyond the threshold, faces gentle and softly detailed, warm and hushed.
```

### 77｜春节后的进修（2019 年 3 月）

- 文件：`story-77.png` → `public/images/stories/77.webp`
- 画面：2019 年 3 月的北京街头：公交站牌下一个人穿着深色羽绒服等车，杨树还是光的，枝头有新芽，风把衣角吹得往一边斜，路面干净发白。
- ALT：早春的公交站台，一个穿羽绒服的人站着，路边的树枝上刚冒出芽

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Beijing street life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A bus stop in Beijing in early March 2019: a young man in a dark down jacket standing alone with his hands in his pockets, bare poplar trees with tiny new buds, a clean pale sidewalk, a bus shelter with blank panels, cold clear light, wind bending his jacket hem, city buildings gray in the distance, seen from behind, faces gentle and softly detailed, quiet and expectant.
```

### 78｜潘家园旧书摊（2019 年 3 月）

- 文件：`story-78.png` → `public/images/stories/78.webp`
- 画面：2019 年 3 月的潘家园旧书摊：地上铺着塑料布，书一摞一摞码着，旁边一只旧搪瓷缸和几盒磁带；年轻人蹲在摊前翻开一本厚书，摊主坐在小马扎上守着铁盒，早春的风把书页吹起一角。
- ALT：旧货市场的书摊前，年轻人蹲着翻一本旧书，摊主坐在小马扎上，旁边摆着旧磁带和搪瓷缸

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A secondhand book stall in the Panjiayuan flea market, Beijing, March 2019: books spread in stacks on a plastic sheet, an old enamel mug and a few cassette cases beside them, a young man in a dark jacket crouching to turn the yellowed pages of a thick book, a weathered vendor on a low stool with a tin cash box, thin early spring wind lifting a page corner, other stalls and bicycles blurred behind, faces gentle and softly detailed, quiet and absorbed.
```

### 79｜留下，还是回去（2019 年 4 月）

- 文件：`story-79.png` → `public/images/stories/79.webp`
- 画面：2019 年 4 月的京沪高铁：靠窗的座位上放着一个旧行李箱，年轻人侧头看窗外，北方的灰黄平原渐渐换成绿色的麦田和水渠。
- ALT：南下的高铁车厢里，一个年轻人靠着窗，窗外田野从灰黄变成绿色

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese railway travel 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a southbound high speed train in April 2019: a young man in a dark jacket leaning his forehead near the window, an old suitcase standing beside the seat, the landscape outside shifting from gray-yellow northern plains to green wheat fields and irrigation canals, soft afternoon light along the window frame, seen from behind and to the side, faces gentle and softly detailed, quiet resignation and relief.
```

### 80｜投简历的那个夏天（2019 年 4—5 月）

- 文件：`story-80.png` → `public/images/stories/80.webp`
- 画面：2019 年春天昆山的一间出租屋：折叠桌上放着笔记本电脑和几张打印的简历，屏幕的光映在年轻人脸上，一旁的手机亮起来，窗外是灰白的天和邻楼的墙。
- ALT：出租屋的折叠桌前，一个年轻人对着笔记本电脑，桌上摊着打印的简历，手机屏亮着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese city life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A small rented room in Kunshan in spring 2019: a thin young Chinese man in his mid twenties with short hair and thin-rimmed glasses, dark jacket off, sits at a folding table with an old laptop, printed resume sheets spread beside it, a phone glowing on the table edge, cool screen light on his face, one bare bulb, outside a narrow gap between old apartment blocks and a grey sky, figure small and seen from behind, faces gentle and softly detailed, quiet and restrained.
```

### 81｜臻和的面试（2019 年 5 月）

- 文件：`story-81.png` → `public/images/stories/81.webp`
- 画面：2019 年 5 月，苏州一间小公司的会议室：浅色桌面上摊着一份打印的简历，两只纸杯，一支笔；靠窗坐着穿格子衬衫的面试官，对面是那个清瘦的年轻人，玻璃隔断外是走廊。
- ALT：小公司会议室里，两个人隔着桌子对坐，桌上摊着简历和两只一次性纸杯

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese office life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A small meeting room in a Suzhou office building in May 2019: light wooden table with printed resume sheets, two paper cups and a pen, a middle-aged interviewer in a checked shirt with rolled sleeves on one side, the thin young applicant with short hair and thin-rimmed glasses on the other, glass partition and corridor beyond, afternoon light through half-closed blinds, both figures small and partly seen from behind, faces gentle and softly detailed, quiet and restrained.
```

### 82｜博世的第一天（2019 年 5 月）

- 文件：`story-82.png` → `public/images/stories/82.webp`
- 画面：2019 年 5 月的一个早晨：厂区门口排着刷卡进门的上班人流，一个清瘦的年轻人脖子上挂着浅色工牌，刚过闸机，身后是修剪过的草坪、低矮的围墙和停着班车的路面。
- ALT：清晨的厂区门口，一个年轻人挂着工牌走过闸机，身后是上班的人流和草坪

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese industrial park life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. Early morning at the gate of a German automotive plant in Suzhou, May 2019: a thin young Chinese man with short hair and thin-rimmed glasses, dark jacket, wearing a light blue visitor badge on a lanyard, just stepping through a turnstile, morning crowd of employees in muted clothes behind him, trimmed lawn, low perimeter wall, coaches parked along the road, cool early light, figures small and mostly seen from behind, faces gentle and softly detailed, quiet and restrained.
```

### 83｜班车上的早晨（2019—2021）

- 文件：`story-83.png` → `public/images/stories/83.webp`
- 画面：2019 年前后的园区班车：深蓝色的旧座椅，车窗上有一层灰，一个清瘦的年轻人靠窗坐着，膝上放着一袋早餐；前排有人仰头睡着，另一个人低头吃包子，车窗外是刚亮的街道和香樟树。
- ALT：清晨的班车里，一个戴眼镜的年轻人靠窗坐着，前排有人睡着，旁边的人拿着早餐

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a staff shuttle coach in Suzhou, 2019, early morning: worn dark blue seats, a dusty window, a thin young Chinese man with short hair and thin-rimmed glasses in a dark jacket sitting by the window with a paper bag of breakfast on his knees, an older passenger asleep with his head against the window ahead of him, another passenger eating a steamed bun from a plastic bag, pale early sunlight and plane trees passing outside, quiet and ordinary, figures mostly seen from behind or side, faces gentle and softly detailed, restrained.
```

### 84｜工位上的项目（2019—2022）

- 文件：`story-84.png` → `public/images/stories/84.webp`
- 画面：2021 年前后的办公室工位：两块屏幕，一块是代码，一块是生产数据的表格；灰色隔板上贴着几张手写便签，桌角一个旧杯子、一叠打印的表结构，窗外是园区草坪。
- ALT：办公室里一排工位，双屏上一边是代码一边是生产数据，隔板贴满便签

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese office life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. An office workstation in a Suzhou industrial company around 2021: two monitors, one showing abstract code lines, the other a grid of production data, grey partition with a few handwritten sticky notes, an old mug and a stack of printed table schemas, a thin young man with short hair and glasses seen from behind in a dark jacket, warm desk lamp against cool afternoon window light, lawn outside, quiet and restrained.
```

### 85｜上线那晚（2021 年）

- 文件：`story-85.png` → `public/images/stories/85.webp`
- 画面：2021 年夏天的一次上线夜：办公室只开着几盏台灯，两个屏幕上是滚动的日志和报表数字，一个年轻人和同事凑在屏幕前，测试的姑娘开着两个窗口，年长的领导端着玻璃杯站在后面，打印的发布单压在外卖盒旁边，窗外一片黑，只有一盏路灯。
- ALT：深夜的办公室里几个人围在屏幕前，年长的领导端着杯子站在后面，窗外路灯亮着

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Late night in a Suzhou office, June 2021: only a few desk lamps on, a thin young man with glasses leaning toward a monitor scrolling logs, a colleague pulling a keyboard closer, a young woman tester with two windows open on her screen, a calm older manager in a short-sleeve shirt holding a plain glass cup standing behind them, a printed release checklist and takeaway bowls on the desk, dark windows with one street lamp outside, tired but steady mood, figures naturally placed, faces gentle and softly detailed, restrained.
```

### 86｜欧阳希的茶（2021 年）

- 文件：`story-86.png` → `public/images/stories/86.webp`
- 画面：2021 年秋天的玻璃隔间办公室：桌上一只普通玻璃杯泡着绿茶，热气升起，一本翻开的笔记本上放着一支短铅笔；年长的领导坐在桌后，年轻的年轻人坐在对面，走廊的光透过玻璃。
- ALT：玻璃隔间办公室里，年长的领导在桌后倒茶，年轻人坐在对面

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese office life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A glass-walled manager's office in a Suzhou industrial company in autumn 2021: an ordinary glass cup of green tea steaming on the desk, an open notebook with a short pencil, a calm older Chinese manager in a light shirt sitting behind the desk, a thin young man with short hair and thin-rimmed glasses sitting opposite, glass partition, corridor light, soft late afternoon sun, both figures small and partly seen from behind, faces gentle and softly detailed, quiet and restrained.
```

### 87｜那场谈话（2022 年 10 月底）

- 文件：`story-87.png` → `public/images/stories/87.webp`
- 画面：2022 年 10 月底的一间小会议室：玻璃墙外是秋天的园区，梧桐叶子发黄；桌上一只玻璃杯和一个纸杯，两人对坐，桌角放着笔记本和一支铅笔，光从侧面照进来。
- ALT：秋天下午的会议室，两个人隔着桌子对坐，窗外是园区的树和草地

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese office life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. A small glass-walled meeting room in a Suzhou industrial park in late October 2022: two people sitting across a pale table, one older manager in a light shirt with a glass cup of tea, one thin young man with short hair and glasses with a paper cup, a notebook and pencil on the table, autumn trees with yellowing leaves and lawn visible through the glass, soft slanting afternoon light, long quiet shadows, both figures small and seen from behind or side, faces gentle and softly detailed, restrained.
```

### 88｜2022 年 11 月 1 日（2022 年 11 月）

- 文件：`story-88.png` → `public/images/stories/88.webp`
- 画面：2022 年 11 月 1 日傍晚：园区外的路上落了一层薄薄的桂花，一个清瘦的年轻人脖子上挂着白色工牌，一手把手机贴在耳边，一手提着包，远处是下班的人和路灯。
- ALT：秋天傍晚的下班路上，一个年轻人手里拿着白色工牌，手机贴在耳边，路边桂花树开着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese suburban industrial park life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark, 4:3 composition. Dusk on the first of November 2022 outside a Suzhou industrial park: a thin young Chinese man with short hair and thin-rimmed glasses in a dark jacket walks home, a white employee badge hanging at his chest, phone held to his ear, a bag in the other hand, osmanthus trees with tiny pale blossoms along the road, a thin scatter of fallen petals on the pavement, other employees walking in the distance, warm streetlights just coming on, figure small and seen from behind, faces gentle and softly detailed, quiet and restrained.
```

### 89｜祝阿姨牵的线（2019 年 7 月）

- 文件：`story-89.png` → `public/images/stories/89.webp`
- 画面：2019 年夏天的昆山美华东村：老小区的客厅里，吊扇在头顶转，桌上是四菜一汤，系围裙的阿姨在给年轻人夹菜，穿浅色连衣裙的姑娘侧坐着，窗外是密密的香樟树。
- ALT：夏天傍晚的老小区客厅，一顿家常晚饭，吊扇慢慢转着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A summer evening in 2019 in an old Kunshan residential apartment, small living room with a slowly turning ceiling fan, a modest dinner table with four dishes and a soup, an aunt in an apron leaning over to serve food, a young woman in a pale dress seen from the side, a thin young man with glasses in a dark short-sleeve shirt sitting shyly, warm tungsten light, open window with camphor leaves outside, gentle humid mood, faces gentle and softly detailed, tender and restrained.
```

### 90｜西山岛的国庆（2019 年 10 月）

- 文件：`story-90.png` → `public/images/stories/90.webp`
- 画面：2019 年国庆的太湖西山岛：黄昏的湖岸，芦苇被风吹向一边，两个人的背影站在石阶上，湖面灰蓝，很远处一盏船灯亮着，岸边民宿院子里一棵橘子树。
- ALT：黄昏的太湖边，两个人站在岸边看湖，远处有一盏船灯

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural and lakeside life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Dusk on Taihu lake at Xishan island in early October 2019, wind bending tall reeds, grey-blue water with a single distant fishing boat light, two small figures seen from behind standing on stone steps by the shore, a whitewashed guesthouse yard with an orange tree behind them, soft cloud bands, faint orange and ink blue sky, faces gentle and softly detailed, tender and restrained.
```

### 91｜两道杠（2019 年 10 月）

- 文件：`story-91.png` → `public/images/stories/91.webp`
- 画面：2019 年深秋的出租屋：夜里的小卫生间，白瓷砖有些旧，一支验孕棒搁在洗手台边缘，门开着一条缝，客厅的暖光从缝里透进来，门口站着一个模糊的身影。
- ALT：夜里卫生间的洗手台，一支验孕棒放在台边，门外透进灯光

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban apartment life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small old bathroom at night in autumn 2019, pale tiles, a small pregnancy test stick resting on the edge of the sink, a toothbrush cup, a thin line of warm light coming through the half-open door, a young man's silhouette standing outside in the hallway, seen from behind, dim and quiet, tense but restrained, faces gentle and softly detailed.
```

### 92｜岳母那一关（2019 年 11 月）

- 文件：`story-92.png` → `public/images/stories/92.webp`
- 画面：2019 年 11 月的昆山美华东村：不大的客厅里，茶几上摆着几只玻璃杯和一个红色暖壶，两家的长辈坐着说话，年轻人坐在一侧，窗外是初冬的天光。
- ALT：冬天的老小区客厅，两家人围着茶几说话，桌上有茶杯和暖壶

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small old apartment living room in late autumn 2019, early winter afternoon light through the window, two sets of parents sitting around a low tea table with glass cups and a red thermos, a young couple sitting at the side slightly apart, coats still on, quiet formal atmosphere, seen from a slight distance, faces gentle and softly detailed, restrained and human.
```

### 93｜胎心（2019 年冬）

- 文件：`story-93.png` → `public/images/stories/93.webp`
- 画面：2019 年 12 月的医院走廊：浅绿色的 B 超室门半掩着，门里一道布帘，帘子底下露出一角床和一只鞋；一个穿深色外套、戴眼镜的年轻人站在门外，手扶在门框上；走廊里一排塑料椅，窗外的树枝没有叶子，天是灰白的。
- ALT：冬天医院的走廊，一个年轻人站在浅绿色的门前，门里隔着一道帘子，窗外树枝光秃秃

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A hospital corridor in Suzhou, December 2019: a pale green ultrasound room door left ajar, a cloth curtain inside with the corner of an examination bed and one shoe visible beneath it, a thin young Chinese man with short hair and thin-rimmed glasses in a dark padded jacket standing outside with one hand on the door frame, a row of plastic chairs along the wall, bare winter branches beyond the window, soft grey daylight, quiet and tense, figure small and seen from the side, faces gentle and softly detailed, restrained.
```

### 94｜十二月二十六日（2019 年 12 月）

- 文件：`story-94.png` → `public/images/stories/94.webp`
- 画面：2019 年 12 月的苏北杨口乡：临街的两层小楼门口搭起红布棚子，棚边一口大锅正冒着白汽，几张圆桌坐满人，鞭炮屑落在水泥地上，新娘的婚纱外披着红棉袄。
- ALT：冬天乡村房屋门口的红色婚礼棚子，蒸笼冒着热气，地上落着鞭炮屑

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu rural town life 2010s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A cold winter wedding in a small town street in northern Jiangsu, 2019: a red cloth canopy tent set up in front of a two-storey shopfront house, a big steaming wok and bamboo steamer baskets at the side, round tables with guests, scattered red firecracker paper on the concrete ground, a bride in a white dress with a red padded jacket over it seen from behind, bare branches, pale winter light, warm steam and red cloth, faces gentle and softly detailed, tender and restrained.
```

### 95｜封控里的春天（2020 年 1—6 月）

- 文件：`story-95.png` → `public/images/stories/95.webp`
- 画面：2020 年春的昆山美华东村：老人房的一角改成办公桌，笔记本电脑屏幕亮着，背后是一面白墙；窗外的小区路上没有人，只有几辆停着的车和刚发芽的树。
- ALT：安静的午后，一个人在家里的桌前对着电脑开会，窗外的小区空无一人

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban domestic life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Spring 2020 in a small Kunshan apartment: a plain white wall, a laptop glowing on a makeshift desk in the corner, a young man seen from behind wearing headphones, a cup of tea, a window showing an empty residential lane with parked cars and budding trees, quiet afternoon light, restrained solitary mood, faces gentle and softly detailed.
```

### 96｜五月二十的夜（2020 年 7 月）

- 文件：`story-96.png` → `public/images/stories/96.webp`
- 画面：2020 年 7 月深夜的医院产科走廊：白得发冷的顶灯，浅绿色的墙，一排塑料椅，一个戴眼镜的年轻男人坐在椅子上又站起身，走廊尽头是手术室的红灯，窗外的天还是黑的。
- ALT：深夜医院的走廊，白灯下一个人坐着又站起来，尽头是产房的门

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban hospital life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A hospital maternity ward corridor late at night in July 2020: cold white ceiling lights, pale green walls, a row of plastic chairs, a thin young Chinese man with glasses in a short-sleeve shirt sitting at the edge of a chair then standing, a paper cup and a phone in his hand, a distant door with a dim red lamp, dark window at the far end, empty, tense, restrained, faces gentle and softly detailed.
```

### 97｜第一次抱她（2020 年 7 月）

- 文件：`story-97.png` → `public/images/stories/97.webp`
- 画面：2020 年 7 月的医院病房清晨：浅蓝色的晨光从窗户进来，年轻父亲侧身抱着一个裹在薄毯里的婴儿，动作僵硬小心，床上的妻子闭着眼睛，床头柜上放着奶瓶和一杯水。
- ALT：清晨的病房，父亲抱着襁褓坐在窗边，妻子在床上睡着

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban hospital life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A hospital ward at dawn in July 2020: pale blue morning light through the window, a thin young father in a plain shirt sitting on the edge of the bed holding a swaddled newborn in a thin blanket, his posture stiff and careful, seen from the side, the mother asleep in the bed, a bottle and a glass of water on the bedside table, a curtain, quiet and tender, faces gentle and softly detailed.
```

### 98｜夜班与白天（2020—2021）

- 文件：`story-98.png` → `public/images/stories/98.webp`
- 画面：2020 年昆山的一套出租屋：走廊很窄，一间房门关着，门缝底下一线暗；客厅里年轻妻子抱着哭闹的婴儿来回走，沙发上摊着奶瓶和尿不湿，旁边站着一个不知该往哪边去的男人。
- ALT：白天拉上窗帘的房间门口，客厅里妻子抱着婴儿，门口站着沉默的年轻人

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A narrow rented apartment in Kunshan, 2020: a closed bedroom door with a strip of darkness beneath it, a young mother in a loose home shirt walking a crying baby back and forth in the small living room, a bottle and diapers on the sofa, a young man with glasses standing in the hallway between the two rooms not knowing which way to turn, afternoon light through a thin curtain, worn walls, faces gentle and softly detailed, tired and restrained.
```

### 99｜深夜的奶瓶（2021 年）

- 文件：`story-99.png` → `public/images/stories/99.webp`
- 画面：2021 年的昆山夜里：客厅只亮着一盏米色灯罩的小灯，父亲站在餐边柜前，手里握着奶瓶，恒温壶的指示灯亮着，婴儿床靠墙，阳台的玻璃上有一层雾气，楼下路灯照着空街。
- ALT：深夜的客厅只开一盏小灯，父亲在餐边柜前冲奶粉，沙发上放着奶瓶

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban domestic life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Late night in a small Kunshan apartment, 2021: the living room lit only by one small lamp with a beige shade, a young father seen from behind standing at a side cabinet mixing formula, a thermos kettle with a tiny indicator light, a baby bottle and a tin of formula, a crib against the wall, a balcony window with faint condensation, a street lamp lighting an empty road outside, deep blue night, quiet and worn tenderness, faces gentle and softly detailed.
```

### 100｜第一次发烧（2021 年）

- 文件：`story-100.png` → `public/images/stories/100.webp`
- 画面：2021 年 5 月的儿科输液室：白得发青的顶灯，一排塑料椅，年轻的妻子抱着裹在外套里的孩子，孩子的额角贴着胶布；丈夫站在旁边，肩上挂着布袋，手里拿着缴费单；吊瓶架上的液体一滴一滴，窗外的天还黑着。
- ALT：深夜的儿科输液室，母亲抱着熟睡的婴儿坐在塑料椅上，父亲提着布袋站在旁边

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A pediatric infusion room at night in Kunshan, May 2021: cold white-green ceiling lights, a row of plastic chairs, a young mother holding a sleeping baby wrapped in an adult jacket, a small patch of tape at the baby's temple, a tired father with glasses standing beside them in a dark jacket, a cloth bag over his shoulder, a payment slip in his hand, an IV stand with a slow drip, a dark window, other blurred parents and children in the background, quiet exhaustion, faces gentle and softly detailed, restrained.
```

### 101｜大雨那天（2021 年夏）

- 文件：`story-101.png` → `public/images/stories/101.webp`
- 画面：2021 年夏天的一场大雨：积水的马路上，穿深蓝雨衣、扎着低马尾的中年妈妈独自仰面躺在地上，旁边没有人；女式自行车横倒在她身侧，车筐变形，布袋和敞开的饭盒摔在一旁，米饭泡在浅水里；远处几个穿深色雨衣的人骑车离开，路面反着灰白的天光，落着几片湿叶。
- ALT：雨天路边，穿深蓝雨衣的妈妈独自仰面躺在积水里，旁边是倒下的自行车和洒出的米饭，远处骑车人离开

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft overcast light, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark. Heavy summer rain on an urban road in Kunshan, 2021: a middle-aged Chinese mother around fifty with a weathered gentle face and wet hair in a low ponytail, wearing a dark navy blue raincoat over dark trousers, lies alone on her back on the flooded wet asphalt after being knocked down, eyes half open, rain streaming down her face, one hand resting on the wet ground, unable to get up; her women's bicycle has fallen beside her with its frame across her lower legs, front basket bent, a cloth bag and an open lunch box with white rice spilled into the shallow water next to her; completely alone with nobody beside her, no helper, no umbrella; far away in the blurred distance a figure in a dark raincoat rides an electric scooter away down the wet road; rain streaks, grey-white sky reflected on wet asphalt, roadside plane trees and low buildings, somber and restrained, no blood.
```

### 102｜一条连廊（2022—2023）

- 文件：`story-102.png` → `public/images/stories/102.webp`
- 画面：2022 年冬天的住宅楼连廊：灰色的地砖，铁栏杆外是暮色里的楼群，连廊两头各有一盏灯；一头门口站着一个提鱼竿和小塑料桶的老人，一个背书包的小女孩朝他跑过去，另一头的门半开着，透出暖光。
- ALT：傍晚的露天连廊，两扇门对开，一个老人提着鱼竿和小桶，小女孩朝他跑过去

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Dusk on an open-air residential corridor of a Chinese apartment building, 2022: grey floor tiles, iron railings, dim towers beyond, one lamp at each end of the corridor, an older man with a fishing rod and a small plastic bucket standing at one door, a little girl with a schoolbag running toward him, the door at the other end half open with warm light spilling out, winter coats, quiet and warm but restrained, faces gentle and softly detailed.
```

### 103｜鸡毛蒜皮（2022—2023）

- 文件：`story-103.png` → `public/images/stories/103.webp`
- 画面：2023 年昆山的新房客厅：茶几上堆着没拆的快递盒和几张超市小票，灯是暖白的，年轻妻子坐在沙发一头，抱着靠垫不说话；男人坐在餐桌边，手边放着手机和一支笔；孩子扒着房门探出半个头。
- ALT：夜晚的客厅，桌上摊着快递盒和小票，两个人各坐一头，孩子在房门口探头

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Night in a small new apartment in Kunshan, 2023: a coffee table with unopened parcels and a few crumpled shopping receipts, a young woman sitting at one end of the sofa hugging a cushion in silence, a thin man with glasses at the dining table with a phone and a pen, a small child peeking from behind a bedroom door, warm-white ceiling light, quiet tension without drama, faces gentle and softly detailed, restrained.
```

### 104｜母亲的复查（2024 年）

- 文件：`story-104.png` → `public/images/stories/104.webp`
- 画面：2024 年 6 月医院门口的小面馆：头顶一只旧吊扇在转，桌上摆着醋瓶和辣油罐，两碗面冒着热气；五十多岁的男人把碗里的牛肉一片片夹到对面女人碗里，女人穿着浅色外套，袖口卷着；旁边坐着一个戴眼镜的年轻人，面前的面还没动。
- ALT：医院门口的小面馆里，一对年长的夫妻低头吃面，男人把碗里的肉夹到女人碗里

```
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A small noodle shop near a hospital entrance in Kunshan, June 2024: an old ceiling fan turning overhead, vinegar bottle and chili oil jar on the table, two bowls of noodles steaming, a Chinese man in his mid-fifties with short greying hair picking slices of beef from his bowl into the woman's bowl opposite him, the woman in a light jacket with sleeves rolled up, a younger man with glasses sitting beside them with an untouched bowl, midday light through the open shopfront, quiet and tender, faces gentle and softly detailed, restrained.
```

### 105｜星鹊（2026 年 4 月）

- 文件：`story-105.png` → `public/images/stories/105.webp`
- 画面：2026 年的昆山夜里：阳台上搭着一张折叠桌和一台旧笔记本，屏幕的光照在年轻人的侧脸上，窗外是城市零星的灯，栏杆上停着一只黑白分明的喜鹊。
- ALT：夜晚的阳台书桌，电脑屏幕亮着，栏杆上停着一只喜鹊

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban domestic life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A narrow apartment balcony at night in 2026, a folding table with an old laptop glowing, a young man with glasses seen from behind typing, a mug, a stack of printed papers, city lights scattered in the dark outside, a black-and-white magpie perched on the balcony railing, laundry hanging at one side, quiet and determined mood, faces gentle and softly detailed.
```

### 106｜第一款产品（2026 年夏）

- 文件：`story-106.png` → `public/images/stories/106.webp`
- 画面：2026 年夏天杨口乡的一家小店：柜台是老式玻璃柜，上面摆着几个玻璃罐，店主拿着手机在记一笔账，柜台上还压着一张烟盒纸，午后的阳光从门口斜进来。
- ALT：小店里，店主拿着手机记账，柜台上的玻璃罐装着糖果，午后阳光照进来

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu small-town shop life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. Inside a small grocery shop in a northern Jiangsu township, summer 2026: an old glass display counter with glass jars of candy, a middle-aged shopkeeper seen from the side holding a phone and tapping on it, a flattened cigarette-pack card and a ballpoint pen on the counter, wooden shelves of goods, afternoon sunlight slanting in from the door, dust in the light, warm and calm, faces gentle and softly detailed.
```

### 107｜最担心的风险（2026 年秋）

- 文件：`story-107.png` → `public/images/stories/107.webp`
- 画面：2026 年的昆山深夜：餐桌上摊着笔记本电脑、一个记账的本子、一个计算器，几张便签贴在旁边的墙上，窗外路灯照着安静的马路，一个人坐在桌前算账。
- ALT：深夜的餐桌，电脑和账本摊开，便签贴满墙

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu urban domestic life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A dining table late at night in 2026, a laptop open with a spreadsheet glow, a paper ledger, a calculator, a cold cup of tea, sticky notes stuck on the wall beside, a young man with glasses seen from behind sitting and calculating, a street lamp outside the window lighting an empty road, quiet and tired mood, faces gentle and softly detailed.
```

### 108｜尾声：路还没有走完（2026 年 12 月）

- 文件：`story-108.png` → `public/images/stories/108.webp`
- 画面：2026 年冬末的一个路口：天色将暗，一个男人牵着一个背书包的小女孩往前走，脚下的一条路通向远处的村庄，另一条通向城市的灯光，路边有光秃秃的树。
- ALT：冬天的路口，一个大人牵着小女孩往前走，远处是村路和城市的路交汇

```
Warm watercolor and gouache illustration with fine pencil linework, Chinese Jiangsu life 2020s nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, figures naturally placed, no text, no letters, no watermark, 4:3 composition. A winter dusk at a road junction in 2026: a man in a dark coat holding the hand of a small girl with a schoolbag, both seen from behind walking away, one road leading to a distant village with low houses and bare trees, the other toward faint city lights, cold blue sky with a thin band of warm orange near the horizon, quiet and open mood, faces gentle and softly detailed.
```

