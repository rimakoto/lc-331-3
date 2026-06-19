import { City } from '../types/weather';

export const cities: City[] = [
  {
    id: 'beijing',
    name: '北京',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'sunny', highTemp: 32, lowTemp: 22, intensity: 40 },
      { date: '06/20', dayName: '周四', weatherType: 'sunny', highTemp: 34, lowTemp: 23, intensity: 50 },
      { date: '06/21', dayName: '周五', weatherType: 'partly-cloudy', highTemp: 31, lowTemp: 22, intensity: 30 },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 28, lowTemp: 20, intensity: 20 },
      { date: '06/23', dayName: '周日', weatherType: 'rainy', highTemp: 25, lowTemp: 18, intensity: 60 },
      { date: '06/24', dayName: '周一', weatherType: 'rainy', highTemp: 24, lowTemp: 17, intensity: 75 },
      { date: '06/25', dayName: '周二', weatherType: 'partly-cloudy', highTemp: 27, lowTemp: 19, intensity: 25 },
    ],
  },
  {
    id: 'shanghai',
    name: '上海',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'rainy', highTemp: 28, lowTemp: 24, intensity: 70 },
      { date: '06/20', dayName: '周四', weatherType: 'thunderstorm', highTemp: 29, lowTemp: 23, intensity: 95 },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 27, lowTemp: 22, intensity: 80 },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 29, lowTemp: 23, intensity: 25 },
      { date: '06/23', dayName: '周日', weatherType: 'partly-cloudy', highTemp: 31, lowTemp: 24, intensity: 35 },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 33, lowTemp: 25, intensity: 45 },
      { date: '06/25', dayName: '周二', weatherType: 'sunny', highTemp: 34, lowTemp: 26, intensity: 55 },
    ],
  },
  {
    id: 'guangzhou',
    name: '广州',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'thunderstorm', highTemp: 33, lowTemp: 26, intensity: 100 },
      { date: '06/20', dayName: '周四', weatherType: 'rainy', highTemp: 32, lowTemp: 25, intensity: 85 },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 31, lowTemp: 25, intensity: 75 },
      { date: '06/22', dayName: '周六', weatherType: 'partly-cloudy', highTemp: 33, lowTemp: 26, intensity: 30 },
      { date: '06/23', dayName: '周日', weatherType: 'sunny', highTemp: 35, lowTemp: 27, intensity: 60 },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 36, lowTemp: 28, intensity: 65 },
      { date: '06/25', dayName: '周二', weatherType: 'thunderstorm', highTemp: 34, lowTemp: 27, intensity: 90 },
    ],
  },
  {
    id: 'chengdu',
    name: '成都',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'cloudy', highTemp: 27, lowTemp: 20, intensity: 20 },
      { date: '06/20', dayName: '周四', weatherType: 'cloudy', highTemp: 26, lowTemp: 19, intensity: 25 },
      { date: '06/21', dayName: '周五', weatherType: 'rainy', highTemp: 24, lowTemp: 18, intensity: 55 },
      { date: '06/22', dayName: '周六', weatherType: 'rainy', highTemp: 23, lowTemp: 17, intensity: 65 },
      { date: '06/23', dayName: '周日', weatherType: 'partly-cloudy', highTemp: 25, lowTemp: 18, intensity: 25 },
      { date: '06/24', dayName: '周一', weatherType: 'sunny', highTemp: 28, lowTemp: 19, intensity: 35 },
      { date: '06/25', dayName: '周二', weatherType: 'partly-cloudy', highTemp: 27, lowTemp: 19, intensity: 30 },
    ],
  },
  {
    id: 'harbin',
    name: '哈尔滨',
    weather: [
      { date: '06/19', dayName: '今天', weatherType: 'partly-cloudy', highTemp: 24, lowTemp: 14, intensity: 25 },
      { date: '06/20', dayName: '周四', weatherType: 'sunny', highTemp: 26, lowTemp: 15, intensity: 30 },
      { date: '06/21', dayName: '周五', weatherType: 'sunny', highTemp: 27, lowTemp: 16, intensity: 35 },
      { date: '06/22', dayName: '周六', weatherType: 'cloudy', highTemp: 23, lowTemp: 14, intensity: 15 },
      { date: '06/23', dayName: '周日', weatherType: 'rainy', highTemp: 20, lowTemp: 12, intensity: 50 },
      { date: '06/24', dayName: '周一', weatherType: 'rainy', highTemp: 19, lowTemp: 11, intensity: 60 },
      { date: '06/25', dayName: '周二', weatherType: 'partly-cloudy', highTemp: 22, lowTemp: 13, intensity: 20 },
    ],
  },
];
