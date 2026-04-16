import type { GameScene } from '../types/gameTypes';

export const scenes: Record<string, GameScene> = {
  // ==================== 第一章：否认 ====================
  school_gate: {
    id: 'school_gate',
    name: '校门口',
    backgroundImage: '/assets/scenes/school_gate.jpg',
    items: [
      {
        id: 'gate_sign',
        name: '校牌',
        x: 400, y: 100, width: 200, height: 60,
        description: 'XX高中。每天从这里经过，今天却感觉陌生。'
      },
      {
        id: 'tree',
        name: '老槐树',
        x: 150, y: 200, width: 80, height: 150,
        description: '以前和同学在这里等人的地方。现在...没有人能看见我。'
      }
    ],
    initialDialogue: '校门口。和往常一样，却又不一样。没有人能看见我。'
  },

  classroom: {
    id: 'classroom',
    name: '教室',
    backgroundImage: '/assets/scenes/classroom.jpg',
    items: [
      {
        id: 'my_desk',
        name: '我的课桌',
        x: 300, y: 250, width: 80, height: 60,
        description: '我的座位。东西还在，但主人已经不在了。',
        givesItem: 'student_id'
      },
      {
        id: 'suicide_note',
        name: '遗书',
        x: 400, y: 280, width: 60, height: 40,
        description: '一封遗书...但这根本不像我写的。',
        givesItem: 'clue_note'
      },
      {
        id: 'homework',
        name: '作业本',
        x: 350, y: 300, width: 50, height: 40,
        description: '昨天的作业，写得工工整整。',
        givesItem: 'clue_homework'
      },
      {
        id: 'classmate',
        name: '同学',
        x: 500, y: 200, width: 40, height: 80,
        description: '他们在谈论我...',
        requiredItem: 'ghost_mode',
        givesItem: 'clue_gossip'
      }
    ],
    initialDialogue: '教室里还亮着灯。同学们在议论着什么...'
  },

  corridor: {
    id: 'corridor',
    name: '走廊',
    backgroundImage: '/assets/scenes/corridor.jpg',
    items: [
      {
        id: 'notice_board',
        name: '公告栏',
        x: 600, y: 150, width: 100, height: 80,
        description: '上面贴着...我的死亡通报？',
        givesItem: 'clue_notice'
      },
      {
        id: 'window',
        name: '窗户',
        x: 700, y: 100, width: 80, height: 120,
        description: '他们说我是从这里...不，不是。'
      }
    ],
    initialDialogue: '走廊尽头有风吹进来。有人在说话。'
  },

  // ==================== 第二章：怀疑 ====================
  security_room: {
    id: 'security_room',
    name: '监控室',
    backgroundImage: '/assets/scenes/security_room.jpg',
    items: [
      {
        id: 'monitor',
        name: '监控屏幕',
        x: 300, y: 200, width: 200, height: 150,
        description: '关键时间段...画面缺失了。',
        givesItem: 'clue_missing_footage'
      },
      {
        id: 'log',
        name: '监控日志',
        x: 500, y: 300, width: 80, height: 50,
        description: '显示那段时间被人为删除。',
        givesItem: 'clue_deleted_log'
      }
    ],
    initialDialogue: '监控室。也许能找到什么...'
  },

  // ==================== 第三章：逼近 ====================
  // 残影回溯场景
  flashback_tracked: {
    id: 'flashback_tracked',
    name: '残影·被跟踪',
    backgroundImage: '/assets/scenes/flashback_street.jpg',
    items: [
      {
        id: 'stranger',
        name: '陌生车辆',
        x: 500, y: 200, width: 100, height: 60,
        description: '这辆车...跟了我好几天。',
        givesItem: 'clue_suspicious_car'
      }
    ],
    initialDialogue: '这是...记忆？有人在跟踪我。'
  },

  // ==================== 第四章：真相 ====================
  hospital_records: {
    id: 'hospital_records',
    name: '医院档案室',
    backgroundImage: '/assets/scenes/hospital.jpg',
    items: [
      {
        id: 'medical_file',
        name: '医疗档案',
        x: 300, y: 250, width: 100, height: 70,
        description: '器官移植配型记录...我的名字在上面。',
        givesItem: 'clue_matching_record',
        requiredItem: 'key_hospital'
      },
      {
        id: 'recipient_info',
        name: '受体信息',
        x: 450, y: 280, width: 80, height: 50,
        description: '同校...官二代...',
        givesItem: 'clue_recipient'
      }
    ],
    initialDialogue: '原来...我是被选中的。'
  },

  // ==================== 第五章：共鸣 ====================
  dream_sequence: {
    id: 'dream_sequence',
    name: '梦境·共振',
    backgroundImage: '/assets/scenes/dream.jpg',
    items: [],
    initialDialogue: '他梦见了我的记忆。心跳在共振。'
  },

  // ==================== 终章：对峙 ====================
  rooftop: {
    id: 'rooftop',
    name: '天台',
    backgroundImage: '/assets/scenes/rooftop_night.jpg',
    items: [
      {
        id: 'receiver',
        name: '他',
        x: 400, y: 250, width: 50, height: 80,
        description: '那个接受我心脏的人。他能感觉到我吗？'
      }
    ],
    initialDialogue: '夜晚的天台。风很大。'
  }
};