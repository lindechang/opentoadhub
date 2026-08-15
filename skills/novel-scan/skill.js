/**
 * novel-scan 示例实现（脱敏版）
 * 真实抓取逻辑替换为内置示例数据——演示 standard 模式 Skill 的入口结构。
 * 对齐 SDK types.ts 的 Skill 接口。
 */

/** 示例榜单数据（脱敏：非真实平台数据） */
const SAMPLE_RANKING = [
  { title: '示例·修仙从破庙开始', genre: '玄幻', hot: 100, trend: 'up', hooks: '金手指+穿越+慢热' },
  { title: '示例·我在都市当鉴宝师', genre: '都市', hot: 95, trend: 'up', hooks: '职业流+反差' },
  { title: '示例·末日建筑师', genre: '末日', hot: 90, trend: 'flat', hooks: '基建流' },
  { title: '示例·星际雇佣兵', genre: '科幻', hot: 85, trend: 'down', hooks: '战争流' },
  { title: '示例·诡秘调查员', genre: '悬疑', hot: 82, trend: 'up', hooks: '克苏鲁+调查' },
  { title: '示例·重生之投资大师', genre: '都市', hot: 80, trend: 'up', hooks: '重生+爽文' },
  { title: '示例·剑修从不加班', genre: '仙侠', hot: 78, trend: 'up', hooks: '反套路+幽默' },
  { title: '示例·深渊法师', genre: '奇幻', hot: 75, trend: 'flat', hooks: '西幻+黑暗流' },
  { title: '示例·御兽从捡漏开始', genre: '玄幻', hot: 72, trend: 'down', hooks: '御兽流' },
  { title: '示例·我在大明当锦衣卫', genre: '历史', hot: 70, trend: 'up', hooks: '历史+探案' },
];

/**
 * scan_ranking 工具实现
 * @param {{platform: string, category: string, count?: number}} params
 * @returns 示例榜单（脱敏）
 */
export async function scan_ranking(params) {
  const { category = 'all', count = 10 } = params;
  const list = SAMPLE_RANKING.filter((r) => category === 'all' || r.genre === category)
    .slice(0, Math.min(count, 20));
  return {
    platform: '示例平台（脱敏）',
    category,
    count: list.length,
    items: list,
    note: '示例数据：真实抓取逻辑未包含在开源版中',
  };
}

/** Skill 入口：导出工具注册表（对齐 SDK types.ts） */
export default {
  name: 'novel-scan',
  version: '1.0.0',
  tools: {
    scan_ranking,
  },
};
