
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'admin123';
const topics = [{"title": "解密彩虹", "level": "初中学段", "hours": "5课时", "main": "物理", "related": "数学、化学、地理", "intro": "理解入射角、折射角的正弦比值，运用比值关系计算光在不同介质中的偏折角度，并探究色散中不同颜色光折射率的差异，了解彩虹形成的原理。通过具体实验来感受光的折射，并验证入射角和折射角的数值关系。通过三棱镜观察白光色散，了解光谱，探究不同介质对光的偏折能力的影响。研究大气中水滴形成的条件，并探究空气污染物对彩虹清晰度的影响。生成光的折射实验报告。"}, {"title": "一件商品的全球生产旅程", "level": "九年级以上", "hours": "7课时", "main": "地理、历史", "related": "语文、数学、信息技术", "intro": "以日常商品为探究载体，引导学生从地理、历史双视角追踪其全球生产旅程，梳理原材料采集、加工生产、运输销售的地理分布，探究商品生产贸易背后的历史发展脉络（如殖民贸易、工业革命、经济全球化历程）。通过小组合作、资料调研、成果创作，融合多学科知识完成探究任务，培养学生的时空观念、综合思维和全球视野。"}, {"title": "气压梯度力的数学向量解释", "level": "高中二年级", "hours": "3", "main": "地理", "related": "数学", "intro": "本模块立足地理选必1“常见的天气系统”，以数学向量工具严格刻画气压梯度力的方向与大小。学生运用平面向量坐标表示确定等压线切向量与法向量，通过向量点积为零验证“垂直于等压线”的几何本质；借助空间向量分解将风力拆解为东西、南北分量，实现从定性描述到定量计算的跨越。课程设计“梯度力方向判定→地转偏向力向量旋转→三力平衡合成”三阶递进，使学生在等压线图判读中掌握向量运算的物理意义。"}, {"title": "校园生灵探秘", "level": "初二", "hours": "6课时", "main": "生物", "related": "语文", "intro": "本课程以初中生物为核心，限定校园内6种常见生物，引导学生自主选择1种生物，通过课内生物知识教学、课外自主观察，掌握该生物的形态特征、生活习性等核心知识点；联动语文学科，以孩子视角撰写科普文章、录制配音，搭配简单自拍摄影，完成基础视频拼接，核心目标是让学生掌握生物知识、提升自主观察能力和科普表达能力，实现“观察-学知识-会表达”的闭环。"}, {"title": "晶体结构中的几何之美：从数学对称看物质性质", "level": "高二", "hours": "2", "main": "数学", "related": "化学", "intro": "本课程以晶体结构为载体，融合数学立体几何与化学晶体知识。学生通过分析NaCl、面心立方、体心立方晶胞，运用几何计算推导晶胞边长、原子半径、空间利用率，探究晶体的旋转对称、轴对称特征，理解对称性与物质物理性质的关联，最终完成晶胞模型制作与几何计算说明书，实现“用数学工具解析化学结构、用结构规律解释物质性质”的跨学科探究。"}, {"title": "舌尖上的数学：健康饮食与营养优化", "level": "初中生", "hours": "3课时", "main": "数学", "related": "化学、生物", "intro": "初中是身体发展发育的黄金时期，需要合理膳食、饮食均衡搭配，学生们需结合自身的身高、体重、运动量计算自己一天应该摄入的热量，通过掌握三大宏量营养素的化学结构，理解热量的本质，通过计算基础代谢率、身体质量指数等医学指标，根据哈里斯-本尼迪克特方程，估算个人每日所需总热量，根据《中国居民膳食指南》，确立三大营养素的最佳摄入比例，列出一周食材清单。"}, {"title": "舌尖上的烟火食验", "level": "高一年级", "hours": "3课时", "main": "数学", "related": "化学、生物", "intro": "本课程以厨房真实情境为载体，以数学为核心，融合化学、生物开展三课时递进式跨学科探究。围绕食材配比、发酵速率、鸡蛋相关探究三大生活问题，引导学生运用数学统计、函数建模、变量控制、数据分析等方法解决实际问题，结合化学理解物质变化、结合生物理解酶与食材特性。"}, {"title": "触摸文明印记，讲述中国故事", "level": "八年级", "hours": "3课时", "main": "英语", "related": "历史、地理", "intro": "学生以“申遗大使”身份，分组为都江堰、长城等中国世界遗产制作英文推荐手册或展板，并完成模拟答辩。第1课时发布任务并选题，第2课时分“历史专家”“地理专家”“语言专家”角色开展合作探究，完成英文导览词撰写，第3课时进行成果展示与多元评价，突出语言运用与跨学科思维。"}, {"title": "Protect Our Planet——英语+地理跨学科环保主题学习", "level": "初中八年级", "hours": "2课时", "main": "英语", "related": "地理", "intro": "以“保护地球”为核心，融合英语与地理学科知识，以任务为明线、问题链为暗线，让学生在地理情境中学习环保英语词汇与句型，同时用英语表达地理学科中的环境问题、成因及解决措施。"}, {"title": "时代之声：20世纪中国音乐与社会变迁", "level": "高中", "hours": "8课时", "main": "音乐", "related": "历史", "intro": "本主题以20世纪中国音乐为切入点，引导学生通过聆听、分析与探究，理解音乐作品如何反映并参与中国社会的历史变迁。课程选取六个关键历史节点，以代表性音乐作品为“史料”，与历史事件、社会思潮形成对照。学生最终以“音乐时间轴”或“数字故事”形式，呈现一个历史时期与代表性音乐作品的深度解读。"}, {"title": "电影与数学", "level": "初中/高中", "hours": "5课时", "main": "数学", "related": "物理、音乐、信息技术", "intro": "以电影为切入口，研究电影里的物理现象、地理、音乐知识，用数学的眼光看电影制作中的数学技术，并用信息技术尝试自己对画面旋转放缩等，制作一小段电影片段。"}, {"title": "光影魔术师：窗户的角度之谜", "level": "九年级", "hours": "6课时", "main": "数学", "related": "地理、美术", "intro": "本课程以“优化自家窗户的遮阳设计”为任务，融合数学、地理、美术三大学科。学生首先观察记录自家窗户不同季节的日照情况，学习太阳高度角的地理原理；然后运用锐角三角函数建立几何模型，推导出既能遮挡夏季烈日、又不阻挡冬季阳光的遮阳棚最优尺寸；最后结合建筑美学设计出美观实用的遮阳方案。"}, {"title": "探索英语跨学科融合，弘扬中华优秀传统文化 —— 以 “Chinese festivals” 为例", "level": "小学五年级", "hours": "2", "main": "小学英语", "related": "小学语文", "intro": "本教学设计以“Chinese festivals”为核心主题，立足人教版五年级英语教材，聚焦英语与语文学科融合，引导学生在语言学习中传承中华优秀传统文化。课堂先延展教材，搭建“when/what to do/what to eat/why”节日思维框架；再创设“校园英语文化市集”情境，联动语文学科，通过诵读《元日》《清明》等节日古诗，用英语结合语文素材介绍传统节日。"}, {"title": "汉字里的小世界——趣味识字课", "level": "小学二年级", "hours": "第一课时", "main": "语文", "related": "美术，科学", "intro": "本课程紧扣小学低年级语文识字写字核心任务，以象形字为切入点，打破单一学科局限，融合美术、科学等学科，采用“看图识字+动手创作”的趣味形式，将抽象汉字转化为具象图画、生活场景，让学生在玩中学、做中学，感知汉字造字规律与文化内涵。"}, {"title": "将军饮马和相关的课外活动", "level": "初一", "hours": "一个学时+课外练习+两个学时", "main": "数学、体育", "related": "文化知识（？）、物理、地理", "intro": "在第一个课时中用李欣《古从军行》的诗句引入，讲明“将军饮马”这一经典数学问题，在课外活动时，学生分成小组扮演“将军”与“士兵”，在提前布置好的场地进行竞技类游戏。“将军”获得等价的场地信息，通过学习的数学知识计算最短路径，“士兵”通过“将军”计算的信息，按地理地图的比例转换成实践场地的具体距离，用卷尺工具测量并标记路线。"}, {"title": "中学生早餐搭配的数据分析与方案设计", "level": "九年级", "hours": "3", "main": "数学", "related": "生物学、语文、信息科技", "intro": "本课程以“如何搭配一顿科学又可行的早餐”为核心问题，引导学生扮演“校园早餐优化师”。学生从班级早餐现状调查起步，运用问卷工具收集数据并制作统计图表；通过对比自媒体文章与官方营养指南，学习信息甄别的方法；尝试自主检索权威数据源，获取全国青少年早餐情况及营养标准；运用不等式组建立早餐搭配的约束模型，寻找可行方案。"}, {"title": "古人是如何算时间的", "level": "初中", "hours": "2", "main": "数学、地理", "related": "历史", "intro": "本项目以数学视角理解古代历法为主题，兼顾历法历史溯源与地理规律探究。内容包括简要回顾古人观测天象、制定节气历法的历史进程，感受传统历法中的东方智慧。同时，借助绘制图像、统计分析、误差估计等数学工具，探究闰年设置规律、节气变化中的昼夜长短与太阳直射等地理规律。学生自主收集近年各节气的气温、日照数据并整理成图表，亲手完成日历制作。"}, {"title": "舌尖上的汉字", "level": "5-6年级", "hours": "4课时", "main": "语文", "related": "历史、生物、劳动", "intro": "本主题以“吃”为切入点，通过探究甲骨文中与食材相关的汉字，带领学生穿越回商代，了解古人的饮食结构与生活方式。学生在“猜字—探究—动手”的链条中，融合语文的文字溯源、历史的文明解读、生物的物种认知、劳动的烹饪实践，最终完成一份“商朝菜单”并尝试复刻一道商代风味菜。"}, {"title": "消失的店铺：校门口的“江湖”变迁史", "level": "初三~高三", "hours": "6~8课时", "main": "数学、语文", "related": "历史、地理", "intro": "此主题学习以学生日常所能接触到的校门口的饮食或消费店铺的更迭为背景，尝试引导学生通过数学、语文、地理等学科去探究背后的规律和意义。在这里，历史不再是远去的朝代，而是上周刚关的那家奶茶店；数学不再是抽象公式，而是店铺平均寿命的计算。让学生用自己亲手采集的证据，讲述属于这代人的“校门口消亡史”。"}, {"title": "潮起潮落间", "level": "初中", "hours": "8", "main": "数学", "related": "化学，地理，物理", "intro": "本课程以潮汐能高效开发为真实情境，以数学为主干，融合物理、地理、化学开展项目式学习。围绕“优选潮汐电站址—构建发电量预测模型”核心任务，学生先结合化学认识清洁能源环保价值；用地理知识分析上海潮差、流速与选址条件；借助物理原理理解潮汐发电能量转化；最后用数学建立潮差+流速双变量发电量预测模型，拟合周期函数并做年度电量预测。"}];
const TOPIC_COUNT = topics.length;

function createInitialState() {
  return { counts: new Array(TOPIC_COUNT).fill(0), voters: {} };
}

function loadState() {
  if (!fs.existsSync(DATA_FILE)) {
    const init = createInitialState();
    fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2), 'utf8');
    return init;
  }
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!Array.isArray(data.counts) || data.counts.length !== TOPIC_COUNT || typeof data.voters !== 'object') {
      throw new Error('invalid');
    }
    return data;
  } catch {
    const init = createInitialState();
    fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2), 'utf8');
    return init;
  }
}

let state = loadState();

function saveState() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf8');
}

function publicState() {
  return { counts: state.counts };
}

function adminState() {
  return { counts: state.counts, topics, totalVotes: state.counts.reduce((a,b)=>a+b,0), voterCount: Object.keys(state.voters).length };
}

function getVoterHash(socket) {
  const raw = String(
    socket.handshake.headers['x-forwarded-for'] ||
    socket.handshake.address ||
    socket.id
  );
  return crypto.createHash('sha256').update(raw).digest('hex');
}

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  socket.emit('state:init', publicState());

  socket.on('state:get', () => {
    socket.emit('state:update', publicState());
  });

  socket.on('vote:status', () => {
    const voterHash = getVoterHash(socket);
    socket.emit('vote:status', { voted: !!state.voters[voterHash] });
  });

  socket.on('vote:submit', (indexes) => {
    if (!Array.isArray(indexes) || indexes.length !== 3) {
      socket.emit('vote:rejected', { message: '请准确提交 3 个主题。' });
      return;
    }
    const unique = [...new Set(indexes)];
    const valid = unique.every(n => Number.isInteger(n) && n >= 0 && n < TOPIC_COUNT);
    if (unique.length !== 3 || !valid) {
      socket.emit('vote:rejected', { message: '投票数据无效。' });
      return;
    }

    const voterHash = getVoterHash(socket);
    if (state.voters[voterHash]) {
      socket.emit('vote:rejected', { message: '当前浏览器或网络环境已投过票。', alreadyVoted: true });
      return;
    }

    unique.forEach(index => state.counts[index] += 1);
    state.voters[voterHash] = { votedAt: new Date().toISOString(), choices: unique };
    saveState();
    io.emit('state:update', publicState());
    socket.emit('vote:accepted');
  });

  socket.on('admin:get', () => {
    socket.emit('admin:data', adminState());
  });

  socket.on('admin:reset', (token) => {
    if (token !== ADMIN_TOKEN) {
      socket.emit('admin:error', '管理员口令错误');
      return;
    }
    state = createInitialState();
    saveState();
    io.emit('state:update', publicState());
    socket.emit('admin:ok', '票数已重置');
  });
});

server.listen(PORT, () => {
  console.log(`Voting app running on http://localhost:${PORT}`);
});
