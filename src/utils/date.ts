/**
 * 获取当前日期时间，支持自定义格式
 * @param format - 日期格式，默认为 'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的日期字符串
 */
export function getCurrentDate(format?: string): string {
  const date = new Date();
  return formatDate(date, format);
}

/**
 * 格式化日期
 * @param date - 要格式化的日期对象
 * @param format - 日期格式
 * @returns 格式化后的日期字符串
 */
export function formatDate(date: Date, format: string = 'YYYY-MM-DD HH:mm:ss'): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

/**
 * 获取当前日期（仅日期部分）
 * @param format - 日期格式，默认为 'YYYY-MM-DD'
 * @returns 格式化后的日期字符串
 */
export function getCurrentDateOnly(format: string = 'YYYY-MM-DD'): string {
  return getCurrentDate(format);
}

/**
 * 获取当前时间（仅时间部分）
 * @param format - 时间格式，默认为 'HH:mm:ss'
 * @returns 格式化后的时间字符串
 */
export function getCurrentTimeOnly(format: string = 'HH:mm:ss'): string {
  return getCurrentDate(format);
}
