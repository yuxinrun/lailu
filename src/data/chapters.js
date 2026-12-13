export const chapters = [
  {
    id: 1,
    title: '小沈庄的孩子',
    range: '01—10',
    storyIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    dateRange: '1994 — 1999',
    theme: '出生、名字，和一个从一无所有开始的家',
    intro:
      '一个孩子先有了小名，才有了大名；一对年轻人先去了东北，又在大雪里回到村庄。分家只得一间土房，他们自己脱坯、烧窑、砌墙，把日子一块砖一块砖垒起来。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '苏北平原上的小村庄，红砖房、土路、水渠和远处的炊烟',
    color: '#8A6E4B',
    soft: '#EFE8DA'
  },
  {
    id: 2,
    title: '教室与小吃部',
    range: '11—16',
    storyIds: [11, 12, 13, 14, 15, 16],
    dateRange: '2000 — 2006',
    theme: '一个怕迟到的孩子，和一对从早忙到深夜的父母',
    intro:
      '金庄小学的冬天，教室门还没开，一个孩子蹲在墙根等；杨口乡的街上，小于小吃部的灯亮到夜里十一二点。我的童年在两处灯光之间来回走。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '乡镇小吃部的清晨，油锅热气腾腾，父母忙碌，孩子在角落写作业',
    color: '#A35D45',
    soft: '#F1E0D8'
  },
  {
    id: 3,
    title: '眼镜后的青春',
    range: '17—24',
    storyIds: [17, 18, 19, 20, 21, 22, 23, 24],
    dateRange: '2006 — 2015',
    theme: '考试、排名，和一次并不理想的选择',
    intro:
      '从淮安市一中到清江中学，从高考出分到一张财务管理的志愿表。青春在教室、宿舍和成绩单里过去，临近毕业，才发现自己并不知道要往哪里去。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '高中晚自习教室，日光灯下学生们低头做题，窗外是深蓝的夜色',
    color: '#5B7A8C',
    soft: '#E3EAEE'
  },
  {
    id: 4,
    title: '在迷路中寻找方向',
    range: '25—33',
    storyIds: [25, 26, 27, 28, 29, 30, 31, 32, 33],
    dateRange: '2015 — 2018',
    theme: '被骗、进厂、换工作，直到在仓库里看见一道光',
    intro:
      '两千七百元被骗走，行李箱继续往前。昌硕的流水线、链家的门店、电子厂的夜班、机床边的飞轮，我在一扇扇门之间走动，直到在京东仓库里遇见那套 WMS 系统。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '夜晚的电子厂区，穿工服的年轻人走过路灯，远处是流水线厂房的灯',
    color: '#6E695F',
    soft: '#E9E5DE'
  },
  {
    id: 5,
    title: '北上的列车',
    range: '34—41',
    storyIds: [34, 35, 36, 37, 38, 39, 40, 41],
    dateRange: '2018 — 2019',
    theme: '父亲的一万块钱，和农光东里亮到深夜的屏幕',
    intro:
      '二十五岁，我拉着行李箱第一次去北京。农光东里的上下铺，潘家园的机房，Hello World 第一次在屏幕上跑起来。一年之后，我还是要回答那个问题：留下，还是回去。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '北京老小区的冬夜，红砖楼一扇窗亮着灯，窗里是电脑屏幕的光',
    color: '#4F6E63',
    soft: '#E2EAE5'
  },
  {
    id: 6,
    title: '从外包工位到正式员工',
    range: '42—48',
    storyIds: [42, 43, 44, 45, 46, 47, 48],
    dateRange: '2019 — 2022',
    theme: '同一片办公区里，隔着一种身份',
    intro:
      '外包工牌戴了三年多。做过追溯报表、质量看板、接口维护，也被领导欧阳希叫进办公室喝过一杯茶。2022 年 11 月 1 日，工牌换了颜色。',
    cover: 'images/chapters/chapter-6.webp',
    alt: '秋天傍晚的工业园区，下班的人流走过桂花树，一个人手里握着工牌',
    color: '#52667A',
    soft: '#E4E8EE'
  },
  {
    id: 7,
    title: '家门口的婚礼',
    range: '49—61',
    storyIds: [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61],
    dateRange: '2019 — 2026',
    theme: '成家、女儿，和一间叫星鹊的工作室',
    intro:
      '在祝阿姨家吃了一顿饭，在太湖边过一个国庆，然后是两道杠、一场家门口的婚礼、一个在五月二十夜里出生的女儿。再后来，我在阳台上给自己搭了一张书桌。',
    cover: 'images/chapters/chapter-7.webp',
    alt: '冬天乡村房屋门口搭起红色婚礼棚子，鞭炮屑落在地上，亲人忙碌',
    color: '#9B6B5C',
    soft: '#F0E3DE'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
