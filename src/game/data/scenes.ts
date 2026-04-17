import type { GameScene } from "../types/gameTypes";

export const scenes: Record<string, GameScene> = {
  school_gate: {
    id: "school_gate",
    name: "校门口",
    backgroundImage: "",
    items: [
      { id: "gate_sign", name: "校牌", x: 200, y: 150, width: 80, height: 50, description: "青岚市第二高级中学。那几个字还是老样子。" },
      { id: "bulletin_board", name: "公告栏", x: 500, y: 150, width: 80, height: 50, description: "「春季运动会报名通知」\n\n报名截止日期：下周五。" }
    ],
    initialDialogue: ""
  },
  school_gate_wang_hao: {
    id: "school_gate_wang_hao",
    name: "校门口",
    backgroundImage: "",
    exitX: 720,
    exitTarget: "classroom",
    items: [
      { id: "gate_sign", name: "校牌", x: 200, y: 150, width: 80, height: 50, description: "青岚市第二高级中学。那几个字还是老样子。" },
      { id: "bulletin_board", name: "公告栏", x: 500, y: 150, width: 80, height: 50, description: "「春季运动会报名通知」\n\n报名截止日期：下周五。" },
      { id: "wang_hao", name: "王浩", x: 380, y: 150, width: 60, height: 50, description: "陈默！你可算回来了！" }
    ],
    initialDialogue: ""
  },
  classroom: {
    id: "classroom",
    name: "高二（3）班教室",
    backgroundImage: "",
    items: [
      { id: "my_desk", name: "我的课桌", x: 200, y: 150, width: 80, height: 50, description: "桌上摆着同学们写的「欢迎回来」卡片。" },
      { id: "wang_hao_desk", name: "王浩", x: 400, y: 150, width: 60, height: 50, description: "陈默，你不在的时候，篮球赛我们输了！" }
    ],
    initialDialogue: "陈默：（走进教室）\n\n还是老样子。"
  },
  corridor: {
    id: "corridor",
    name: "走廊",
    backgroundImage: "",
    items: [
      { id: "broadcast", name: "广播喇叭", x: 600, y: 130, width: 60, height: 50, description: "以前中午经常听广播。那个播音员的声音...很好听。" },
      { id: "class5_door", name: "高二（5）班教室", x: 200, y: 150, width: 80, height: 50, description: "林音的班级。门关着。" }
    ],
    initialDialogue: "午休时间，走廊很安静。广播里放着音乐。"
  },
  old_building: {
    id: "old_building",
    name: "旧教学楼",
    backgroundImage: "",
    items: [
      { id: "graffiti", name: "墙上涂鸦", x: 150, y: 130, width: 100, height: 50, description: "「林音，对不起」——是谁写的？" },
      { id: "linyin_diary", name: "林音的日记", x: 350, y: 150, width: 60, height: 50, description: "最后一页写着：今天陈默约我明天见面...", givesItem: "linyin_diary" },
      { id: "mystery_note", name: "纸条", x: 550, y: 150, width: 50, height: 40, description: "「林音，明天中午，旧教学楼见。有话跟你说。——陈默」", givesItem: "mystery_note" }
    ],
    initialDialogue: "旧教学楼。听说要拆了。耳鸣突然变强了。"
  },
  rooftop: {
    id: "rooftop",
    name: "天台",
    backgroundImage: "",
    items: [
      { id: "railing", name: "栏杆", x: 600, y: 130, width: 100, height: 50, description: "栏杆上有一小片暗色的痕迹。" },
      { id: "ground", name: "地面", x: 350, y: 160, width: 100, height: 40, description: "地面很干净，像是被清理过。" }
    ],
    initialDialogue: "天台。风很大。耳鸣几乎变成了清晰的声音。"
  },
  classroom_evening: {
    id: "classroom_evening",
    name: "高二（5）班教室",
    backgroundImage: "",
    items: [
      { id: "linyin_desk", name: "林音的课桌", x: 350, y: 150, width: 80, height: 50, description: "课桌已经被清空了。只有桌角刻着「林」字。" },
      { id: "teacher_zhang", name: "张老师", x: 550, y: 150, width: 60, height: 50, description: "陈默，别想太多。有些事情不是你该关心的。" }
    ],
    initialDialogue: "傍晚的教室，夕阳照进来。大部分同学都走了。"
  }
};

export const startSceneId = "school_gate";