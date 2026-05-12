export interface Project {
  id: string;
  title: string;
  category: string;
  icon: string;
  gradient: string;
  description: string;
  highlights: string[];
  achievements: string[];
  techStack: string[];
  color: string;
  bgGradient: string;
}

export const projects: Project[] = [
  {
    id: 'capsule-endoscopy',
    title: '胶囊胃镜项目',
    category: '医疗器械',
    icon: 'Pill',
    gradient: 'from-cyan-500 to-blue-600',
    bgGradient: 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30',
    description: '用于人体消化道检查的微型胶囊内窥镜控制系统，实现无创、高清成像检查',
    highlights: [
      '低功耗嵌入式系统设计，工作时长超过12小时',
      '实时图像传输协议，支持30fps高清视频流',
      '磁场定向控制，实现精确位置追踪',
      '符合IEC 60601医疗电气安全标准',
    ],
    achievements: [
      '成功完成临床测试，收集超过10000例样本数据',
      '支持胃肠道全覆盖检查，检出率达95%以上',
      '获得医疗器械注册证，已进入临床推广阶段',
    ],
    techStack: ['嵌入式C', 'STM32', '磁场控制', '图像处理', '低功耗设计', '医疗安全标准'],
    color: '#00d4ff',
  },
  {
    id: 'single-cell-system',
    title: '高通量单细胞光导系统',
    category: '生物科技',
    icon: 'Microscope',
    gradient: 'from-purple-500 to-pink-600',
    bgGradient: 'bg-gradient-to-br from-purple-900/30 to-pink-900/30',
    description: '用于单细胞分析的高通量光电检测平台，实现大规模细胞筛选与分析',
    highlights: [
      '96通道并行光信号采集，突破通量瓶颈',
      '微秒级响应速度，满足高速检测需求',
      '智能阈值算法，自动识别阳性细胞',
      '全自动化液体处理，减少人工操作',
    ],
    achievements: [
      '实现每小时10000+细胞的检测通量',
      '单细胞分选纯度超过99%，达到国际领先水平',
      '已服务超过50家科研机构和生物制药企业',
    ],
    techStack: ['光电检测', 'FPGA', '实时系统', '机器学习', '流体控制', 'LabVIEW'],
    color: '#a855f7',
  },
  {
    id: 'bms-system',
    title: 'BMS电池管理系统',
    category: '新能源储能',
    icon: 'Battery',
    gradient: 'from-green-500 to-emerald-600',
    bgGradient: 'bg-gradient-to-br from-green-900/30 to-emerald-900/30',
    description: '储能电池管理系统，保障电池组安全高效运行，延长电池使用寿命',
    highlights: [
      '精确SOC/SOH估算算法，精度达2%以内',
      '主动均衡控制策略延长电池寿命30%以上',
      'CAN总线通信架构，支持100+节点级联',
      '多级故障检测与保护，响应时间小于10ms',
    ],
    achievements: [
      '支持200+节电池串并联管理，已量产应用于多个储能项目',
      '累计装机容量超过500MWh，运行零安全事故',
      '通过UL、IEC等国际安全认证',
    ],
    techStack: ['嵌入式C', 'CAN总线', '电池建模', '均衡控制', '故障诊断', '安全标准'],
    color: '#22c55e',
  },
  {
    id: 'ai-camera',
    title: 'AI智能摄像头',
    category: '计算机视觉',
    icon: 'Camera',
    gradient: 'from-orange-500 to-red-600',
    bgGradient: 'bg-gradient-to-br from-orange-900/30 to-red-900/30',
    description: '边缘计算的智能视觉感知系统，实现实时目标检测与场景理解',
    highlights: [
      '轻量化神经网络模型，模型大小仅2MB',
      'TensorRT推理优化，嵌入式平台30fps实时推理',
      '支持多目标检测、追踪和行为分析',
      '多模型协同推理，适应复杂场景',
    ],
    achievements: [
      '目标检测精度达95%以上，误检率低于1%',
      '成功部署于智能安防、工业检测等多个场景',
      '获得发明专利3项，软件著作权5项',
    ],
    techStack: ['深度学习', 'TensorRT', '边缘计算', '目标检测', '模型优化', '嵌入式AI'],
    color: '#f97316',
  },
  {
    id: 'personal-project',
    title: '个人兴趣项目',
    category: '技术探索',
    icon: 'Sparkles',
    gradient: 'from-yellow-500 to-amber-600',
    bgGradient: 'bg-gradient-to-br from-yellow-900/30 to-amber-900/30',
    description: '技术探索与创新的个人项目集合，包含多个跨领域技术整合实践',
    highlights: [
      '跨领域技术整合，探索技术与艺术的结合',
      '快速原型开发，从想法到demo只需数天',
      '开源社区贡献，与全球开发者协作',
      '持续学习新技术，保持技术敏感度',
    ],
    achievements: [
      'GitHub累计star超过5000',
      '多个开源项目被知名框架采用',
      '技术博客累计阅读量突破百万',
    ],
    techStack: ['全栈开发', '开源贡献', '原型设计', '技术写作', '社区运营'],
    color: '#eab308',
  },
];

export const skills = [
  '嵌入式开发',
  '图像处理',
  '机器学习',
  'FPGA',
  '光电检测',
  '电池管理',
  '边缘计算',
  '实时系统',
];
