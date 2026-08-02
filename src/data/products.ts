export type Product = {
  id: string
  name: string
  tagline: string
  description: string
  priceLabel: string
  specs: string[]
  scenes: string[]
  highlights: string[]
  imageTone: 'board' | 'hooks' | 'rail' | 'kit'
}

export const brand = {
  name: '拾序',
  english: 'SHIXU',
  tagline: '墙面有序，工具就位',
  support:
    '模块化挂板与承重钩组，把车库、工作室与阳台工具墙收拾成可复用的秩序。',
  buyUrl: '#', // 替换为淘宝 / 微店链接
  wechatHint: '添加微信顾问获取报价与安装建议',
}

export const products: Product[] = [
  {
    id: 'modular-board-pro',
    name: '模块挂板 Pro',
    tagline: '可扩展孔位，按墙生长',
    description:
      '标准孔距铝合金挂板，支持横向拼接。表面阳极氧化，抗油污、耐刮擦，适合长期暴露在工坊环境中。',
    priceLabel: '¥289 起',
    specs: ['单板 600 × 400 mm', '孔距 25 mm', '承重参考 25 kg/㎡', '阳极氧化铝合金'],
    scenes: ['车库', '工作室'],
    highlights: ['可横向拼接扩展', '兼容全系钩组', '壁挂预埋件随附'],
    imageTone: 'board',
  },
  {
    id: 'heavy-hook-set',
    name: '重型钩组',
    tagline: '电钻扳手，稳稳挂住',
    description:
      '冷轧钢弯折钩头，胶套防滑。专为电钻、冲击扳手与长柄工具设计，单钩承重更高。',
    priceLabel: '¥128 / 套',
    specs: ['6 件套装', '单钩承重至 8 kg', '防滑胶套', '适配 25 mm 孔距'],
    scenes: ['车库', '工作室'],
    highlights: ['高承重弯折结构', '胶套防磕碰', '可按工具形状混搭'],
    imageTone: 'hooks',
  },
  {
    id: 'slim-rail',
    name: '窄轨挂条',
    tagline: '小空间的竖向收纳',
    description:
      '窄型轨道适合门侧、立柱与窄墙。可滑动调节挂钩位置，把改锥、剪钳等小工具排成一列。',
    priceLabel: '¥96 起',
    specs: ['长度 800 mm', '宽度 28 mm', '含 4 个滑动钩', '哑光粉末涂层'],
    scenes: ['阳台', '工作室'],
    highlights: ['适合窄墙与门侧', '钩位可滑调', '安装只需两枚螺丝'],
    imageTone: 'rail',
  },
  {
    id: 'starter-kit',
    name: '入门套装',
    tagline: '挂板 + 钩组，一次就位',
    description:
      '一块模块挂板配基础钩组与说明书，适合第一次搭建工具墙。装完就能把常用手工具挂上墙。',
    priceLabel: '¥359',
    specs: ['挂板 600 × 400 mm', '钩组 8 件', '膨胀螺丝套装', '安装示意图'],
    scenes: ['车库', '阳台', '工作室'],
    highlights: ['开箱即装', '覆盖常见手工具', '后续可拼接扩展'],
    imageTone: 'kit',
  },
]

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export const scenes = [
  {
    id: 'garage',
    title: '车库',
    copy: '车辆旁的工具墙：扳手、打气筒、清洁刷各有其位，开车前伸手即取。',
  },
  {
    id: 'studio',
    title: '工作室',
    copy: '工作台上方的孔板矩阵，让电钻与量具离开桌面，专注当下那一件事。',
  },
  {
    id: 'balcony',
    title: '阳台工具墙',
    copy: '园艺剪、浇水壶、手套挂成一列，小阳台也能清爽可用。',
  },
]
