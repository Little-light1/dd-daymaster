import dayjs from 'dayjs';
import { Lunar, Solar } from 'lunar-javascript';

export const formatDate = (date: string) => {
  return dayjs(date).format('YYYY-MM-DD');
};

export const calculateDaysDifference = (targetDate: string) => {
  const today = dayjs().startOf('day');
  const target = dayjs(targetDate).startOf('day');
  const diff = target.diff(today, 'day');
  return diff;
};

export const getLunarDateString = (date: string) => {
  const d = dayjs(date);
  const solar = Solar.fromYmd(d.year(), d.month() + 1, d.date());
  const lunar = solar.getLunar();
  return `${lunar.getYearInGanZhi()}年 ${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`;
};

export const solarToLunar = (date: string) => {
    const d = dayjs(date);
    const solar = Solar.fromYmd(d.year(), d.month() + 1, d.date());
    return solar.getLunar();
}

export const lunarToSolar = (year: number, month: number, day: number) => {
    const lunar = Lunar.fromYmd(year, month, day);
    const solar = lunar.getSolar();
    return dayjs(`${solar.getYear()}-${solar.getMonth()}-${solar.getDay()}`).format('YYYY-MM-DD');
}
