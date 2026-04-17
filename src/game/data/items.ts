// 所有物品的定义（ID、名称、描述、图标）
export const items = {
    // ========== 普通物品 ==========
    gate_sign: {
        id: "gate_sign",
        name: "校牌",
        description: "青岚市第二高级中学。那几个字还是老样子。",
        icon: "🏫"
    },
    bulletin_board: {
        id: "bulletin_board",
        name: "公告栏",
        description: "贴着春季运动会报名通知，一切正常。",
        icon: "📋"
    },
    my_desk: {
        id: "my_desk",
        name: "我的课桌",
        description: "桌上摆着同学们写的「欢迎回来」卡片。王浩的字最大。",
        icon: "🪑"
    },
    broadcast: {
        id: "broadcast",
        name: "广播喇叭",
        description: "以前中午经常听广播。那个播音员的声音...很好听。",
        icon: "📢"
    },
    class5_door: {
        id: "class5_door",
        name: "高二（5）班教室",
        description: "林音的班级。门关着。",
        icon: "🚪"
    },
    graffiti: {
        id: "graffiti",
        name: "墙上涂鸦",
        description: "「林音，对不起」——是谁写的？",
        icon: "🎨"
    },
    railing: {
        id: "railing",
        name: "栏杆",
        description: "栏杆上有一小片暗色的痕迹。",
        icon: "🚧"
    },
    ground: {
        id: "ground",
        name: "地面",
        description: "地面很干净，像是被清理过。",
        icon: "🌑"
    },
    linyin_desk: {
        id: "linyin_desk",
        name: "林音的课桌",
        description: "课桌已经被清空了。只有桌角刻着一个小小的「林」字。",
        icon: "🪑"
    },

    // ========== NPC ==========
    wang_hao: {
        id: "wang_hao",
        name: "王浩",
        description: "陈默！你可算回来了！",
        icon: "👤"
    },
    wang_hao_desk: {
        id: "wang_hao_desk",
        name: "王浩",
        description: "陈默，你不在的时候，篮球赛我们输了！你得请我喝奶茶补偿！",
        icon: "👤"
    },
    zhao_xiaoman: {
        id: "zhao_xiaoman",
        name: "赵小曼",
        description: "陈默，你真的不记得了吗？林音...她出事了。",
        icon: "👤",
        givesItem: "clue_linyin_accident"
    },
    teacher_zhang: {
        id: "teacher_zhang",
        name: "张老师",
        description: "陈默，你刚做完手术，别想太多。有些事情...不是你该关心的。",
        icon: "👩‍🏫"
    },

    // ========== 线索道具 ==========
    linyin_diary: {
        id: "linyin_diary",
        name: "林音的日记",
        description: "最后一页写着：今天陈默约我明天见面...好紧张...",
        icon: "📔",
        givesItem: "linyin_diary"
    },
    mystery_note: {
        id: "mystery_note",
        name: "纸条",
        description: "「林音，明天中午，旧教学楼见。我有话想跟你说。——陈默」",
        icon: "📄",
        givesItem: "mystery_note"
    }
};

// 道具ID列表（用于背包系统）
export const itemIds = {
    clue_linyin_accident: "clue_linyin_accident",
    linyin_diary: "linyin_diary",
    mystery_note: "mystery_note"
};