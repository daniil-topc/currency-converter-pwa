export type Currency = {
  code: string
  name: string
  symbol: string
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'Доллар США', symbol: '$' },
  { code: 'EUR', name: 'Евро', symbol: '€' },
  { code: 'RUB', name: 'Российский рубль', symbol: '₽' },
  { code: 'GBP', name: 'Фунт стерлингов', symbol: '£' },
  { code: 'JPY', name: 'Японская иена', symbol: '¥' },
  { code: 'CNY', name: 'Китайский юань', symbol: '¥' },
  { code: 'CHF', name: 'Швейцарский франк', symbol: 'Fr' },
  { code: 'KZT', name: 'Казахстанский тенге', symbol: '₸' },
  { code: 'TRY', name: 'Турецкая лира', symbol: '₺' },
  { code: 'AED', name: 'Дирхам ОАЭ', symbol: 'د.إ' },
  { code: 'UAH', name: 'Украинская гривна', symbol: '₴' },
  { code: 'PLN', name: 'Польский злотый', symbol: 'zł' },
  { code: 'KRW', name: 'Южнокорейская вона', symbol: '₩' },
  { code: 'INR', name: 'Индийская рупия', symbol: '₹' },
  { code: 'BRL', name: 'Бразильский реал', symbol: 'R$' },
  { code: 'CAD', name: 'Канадский доллар', symbol: 'C$' },
  { code: 'AUD', name: 'Австралийский доллар', symbol: 'A$' },
  { code: 'SEK', name: 'Шведская крона', symbol: 'kr' },
  { code: 'NOK', name: 'Норвежская крона', symbol: 'kr' },
  { code: 'CZK', name: 'Чешская крона', symbol: 'Kč' },
  { code: 'GEL', name: 'Грузинский лари', symbol: '₾' },
  { code: 'THB', name: 'Тайский бат', symbol: '฿' },
  { code: 'SGD', name: 'Сингапурский доллар', symbol: 'S$' },
  { code: 'HKD', name: 'Гонконгский доллар', symbol: 'HK$' },
  { code: 'MXN', name: 'Мексиканское песо', symbol: 'Mex$' },
  { code: 'ILS', name: 'Израильский шекель', symbol: '₪' },
]

export function getCurrency(code: string): Currency {
  return CURRENCIES.find((c) => c.code === code) ?? { code, name: code, symbol: '' }
}
