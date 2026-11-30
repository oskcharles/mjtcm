import type { Bi } from '@/lib/i18n'

/** 24 solar terms. Dates are typical start dates (they move by about a day year to year). */
export type SolarTerm = { slug: string; name: Bi; month: number; day: number; organ: string; tip: Bi; tea: string; food: Bi }

const S = (slug: string, zh: string, en: string, month: number, day: number, organ: string, tipEn: string, tipZh: string, tea: string, foodEn: string, foodZh: string): SolarTerm => ({
  slug, name: { en, zh }, month, day, organ, tip: { en: tipEn, zh: tipZh }, tea, food: { en: foodEn, zh: foodZh },
})

export const SOLAR_TERMS: SolarTerm[] = [
  S('minor-cold', '小寒', 'Minor Cold', 1, 6, 'kidneys', 'Cold deepens. Keep the lower back and feet warm.', '寒气渐深，注意腰部和双脚保暖。', 'ginger', 'Black bean soup', '黑豆汤'),
  S('major-cold', '大寒', 'Major Cold', 1, 20, 'kidneys', 'Coldest point. Rest more and eat warm, slow-cooked food.', '一年最冷，多休息，多吃温热炖煮的食物。', 'red-date', 'Mutton and radish stew', '萝卜羊肉汤'),
  S('start-of-spring', '立春', 'Start of Spring', 2, 4, 'liver', 'Liver season begins. Stretch in the morning and ease stress.', '养肝季节开始。晨起伸展，舒缓压力。', 'rose-bud', 'Spring greens and chives', '春季绿叶菜、韭菜'),
  S('rain-water', '雨水', 'Rain Water', 2, 19, 'spleen', 'Humidity rises. Protect the spleen from damp.', '湿气渐重，注意健脾防湿。', 'chen-pi', 'Yam and millet congee', '山药小米粥'),
  S('awakening-of-insects', '惊蛰', 'Awakening of Insects', 3, 5, 'liver', 'Energy rises. Keep the mood even; avoid sudden anger.', '阳气升发，保持情绪平稳，避免动怒。', 'chrysanthemum', 'Pear', '梨'),
  S('spring-equinox', '春分', 'Spring Equinox', 3, 20, 'liver', 'Day equals night. Balance activity and rest.', '昼夜等长，动静平衡。', 'goji', 'Spinach and egg', '菠菜炒蛋'),
  S('clear-and-bright', '清明', 'Clear and Bright', 4, 4, 'liver', 'Get outdoors; walk in green spaces.', '多到户外，去绿地散步。', 'chrysanthemum', 'Celery', '芹菜'),
  S('grain-rain', '谷雨', 'Grain Rain', 4, 20, 'spleen', 'Rain brings damp. Lighten the diet.', '雨水增多，饮食宜清淡祛湿。', 'coix-seed', "Job's tears and red bean soup", '薏米红豆汤'),
  S('start-of-summer', '立夏', 'Start of Summer', 5, 5, 'heart', 'Heart season begins. Take a short midday rest.', '养心季节开始，中午小憩片刻。', 'red-date', 'Lotus seed congee', '莲子粥'),
  S('grain-buds', '小满', 'Grain Buds', 5, 21, 'spleen', 'Heat and damp together. Avoid greasy food.', '湿热交加，少吃油腻。', 'coix-seed', 'Winter melon soup', '冬瓜汤'),
  S('grain-in-ear', '芒种', 'Grain in Ear', 6, 5, 'spleen', 'Busy season. Sleep a little earlier.', '农忙时节，宜早睡。', 'chen-pi', 'Mung bean soup', '绿豆汤'),
  S('summer-solstice', '夏至', 'Summer Solstice', 6, 21, 'heart', 'Longest day. Stay cool without iced drinks.', '白天最长。消暑但不贪冰饮。', 'chrysanthemum', 'Bitter gourd', '苦瓜'),
  S('minor-heat', '小暑', 'Minor Heat', 7, 7, 'heart', 'Rest in the hottest hours; keep calm.', '最热时段多休息，心静自然凉。', 'chrysanthemum', 'Lotus root', '莲藕'),
  S('major-heat', '大暑', 'Major Heat', 7, 22, 'spleen', 'Peak heat and damp. Eat warm, light food.', '暑湿最重，饮食温热清淡。', 'coix-seed', 'Winter melon and coix soup', '冬瓜薏米汤'),
  S('start-of-autumn', '立秋', 'Start of Autumn', 8, 7, 'lungs', 'Lung season begins. Ease off cold food.', '养肺季节开始，减少生冷食物。', 'goji', 'White fungus soup', '银耳汤'),
  S('end-of-heat', '处暑', 'End of Heat', 8, 23, 'lungs', 'Heat fades. Go to bed earlier.', '暑气渐消，开始早睡。', 'goji', 'Lily bulb and lotus seed', '百合莲子'),
  S('white-dew', '白露', 'White Dew', 9, 7, 'lungs', 'Mornings turn cool. Cover the neck and belly.', '早晚转凉，注意颈部和腹部保暖。', 'red-date', 'Pear with honey', '蜂蜜炖梨'),
  S('autumn-equinox', '秋分', 'Autumn Equinox', 9, 23, 'lungs', 'Balance again. Moisten against dryness.', '再度阴阳平衡，注意润燥。', 'goji', 'Sesame and walnut', '芝麻核桃'),
  S('cold-dew', '寒露', 'Cold Dew', 10, 8, 'lungs', 'Dryness rises. Drink more warm water.', '燥气加重，多喝温水。', 'chrysanthemum', 'Pear and white fungus', '雪梨银耳'),
  S('frosts-descent', '霜降', "Frost's Descent", 10, 23, 'spleen', 'Last autumn term. Build the spleen before winter.', '秋季最后一个节气，入冬前健脾。', 'red-date', 'Chestnut and yam', '栗子山药'),
  S('start-of-winter', '立冬', 'Start of Winter', 11, 7, 'kidneys', 'Kidney season begins. Store energy; sleep more.', '养肾季节开始，养精蓄锐，多睡。', 'astragalus', 'Black sesame', '黑芝麻'),
  S('minor-snow', '小雪', 'Minor Snow', 11, 22, 'kidneys', 'Keep warm and nourish the kidneys.', '注意保暖，养肾防寒。', 'astragalus', 'Yam congee', '山药粥'),
  S('major-snow', '大雪', 'Major Snow', 12, 7, 'kidneys', 'Warm the body from inside with soups.', '多喝汤，由内而外温暖身体。', 'ginger', 'Walnut and black bean', '核桃黑豆'),
  S('winter-solstice', '冬至', 'Winter Solstice', 12, 21, 'kidneys', 'Longest night. Rest deeply.', '一年夜最长，充分休息。', 'red-date', 'Glutinous rice balls (tang yuan)', '汤圆'),
]

/** Current solar term for a given date (latest start date on or before it). */
export function termFor(d: Date): SolarTerm {
  const m = d.getMonth() + 1
  const day = d.getDate()
  let cur = SOLAR_TERMS[SOLAR_TERMS.length - 1]
  for (const t of SOLAR_TERMS) if (t.month < m || (t.month === m && t.day <= day)) cur = t
  return cur
}
