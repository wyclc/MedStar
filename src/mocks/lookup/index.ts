export const cities = ['台北市', '新北市', '台中市', '高雄市'] as const;

export const districts: Record<string, string[]> = {
  '台北市': ['大安區', '信義區', '中山區', '松山區', '中正區'],
  '新北市': ['板橋區', '中和區', '新莊區', '三重區', '永和區'],
  '台中市': ['西屯區', '北屯區', '南屯區', '西區', '中區'],
  '高雄市': ['前鎮區', '苓雅區', '三民區', '新興區', '鼓山區'],
};

export const treatmentCategories = [
  '注射填充',
  '雷射光療',
  '緊緻拉提',
  '手術整形',
  '體雕塑身',
] as const;

export const appointmentStatusLabels: Record<string, string> = {
  PENDING: '待確認',
  CONFIRMED: '已確認',
  NEEDS_INFO: '待補資料',
  CANCELLED: '已取消',
  COMPLETED: '已完成',
  NO_SHOW: '未到店',
};

export const threadStatusLabels: Record<string, string> = {
  AI_REPLIED: 'AI 已回覆',
  PENDING_HUMAN: '待人工接手',
  HUMAN_REPLIED: '人工已回覆',
};
