export type Trend = 'up' | 'down';

export type Exchange = 'NSE' | 'BSE' | 'MCX';

export interface MarketInstrument {
  symbol: string;
  name: string;
  exchange: Exchange;
  price: number;
  changePct: number;
  changeAbs: number;
  trend: Trend;
  high: number;
  low: number;
  open: number;
  prevClose: number;
  volume: string;
  lotSize?: number;
}

export type DerivativeKind = 'FUT' | 'CE' | 'PE' | 'INDEX';

export interface DerivativeContract extends MarketInstrument {
  kind: DerivativeKind;
  underlying: string;
  expiry: string;
  strike?: number;
  token?: string;
  instrumentKey?: string;
  lotsize?: number;
  exch_seg?: string;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export type Timeframe = '1M' | '3M' | '5M' | '15M' | '30M' | '1H' | '1D' | '1W' | '60D';

// Indian equity markets (NSE/BSE) support 1X–10X leverage.
export type EquityLeverage = '1X' | '2X' | '3X' | '5X' | '7X' | '10X';
// Commodity markets (MCX) support 10X–500X leverage.
export type CommodityLeverage =
  | '10X'
  | '25X'
  | '50X'
  | '100X'
  | '200X'
  | '300X'
  | '400X'
  | '500X';

export type Leverage = EquityLeverage | CommodityLeverage;

export type OrderSide = 'BUY' | 'SELL';

export type OrderType = 'MARKET' | 'LIMIT';

export interface Position {
  id: string;
  symbol: string;
  name: string;
  side: OrderSide;
  qty: number;
  lots?: number;
  lotSize?: number;
  kind?: DerivativeKind;
  entryPrice: number;
  leverage: Leverage;
  margin: number;
  currentPrice: number;
  contractMultiplier?: number;
  openedAt?: number;
  exchange?: string;
  product?: 'INTRADAY' | 'DELIVERY';
  orderType?: OrderType;
}

export interface TradeHistoryEntry {
  id: string;
  symbol: string;
  name: string;
  side: OrderSide;
  qty: number;
  buyPrice: number;
  sellPrice: number;
  entryPrice: number;
  exitPrice: number;
  margin: number;
  realizedPnl: number;
  closedAt: number;
  openedAt: number;
  leverage: string;
  contractMultiplier?: number;
}

// 🌟 Updated WatchlistItem to support token, lotsize, exchange, etc.
export interface WatchlistItem {
  symbol: string;
  name?: string;
  exchange?: Exchange | string;
  exch_seg?: string;
  token?: string;
  instrumentKey?: string;
  lotsize?: number;
  expiry?: string;
  kind?: DerivativeKind | string;
  addedAt?: number;
  price?: number;
}

export interface WalletTx {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAW';
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'REJECTED';
  date: string;
  method: string;
}

export interface SessionState {
  walletBalance: number;
  watchlist: (WatchlistItem | string)[];
  positions: Position[];
  transactions: WalletTx[];
  activeTab: DashboardTab;
}

export type DashboardTab = 'markets' | 'wallet' | 'positions';

export const EXCHANGES: Exchange[] = ['NSE', 'BSE', 'MCX'];
export const TIMEFRAMES: Timeframe[] = ['1M', '3M', '5M', '15M', '30M', '1H', '1D', '1W', '60D'];

export const EQUITY_LEVERAGES: EquityLeverage[] = ['1X', '2X', '3X', '5X', '7X', '10X'];
export const COMMODITY_LEVERAGES: CommodityLeverage[] = [
  '10X',
  '25X',
  '50X',
  '100X',
  '200X',
  '300X',
  '400X',
  '500X',
];

export const LEVERAGE_MULT: Record<Leverage, number> = {
  '1X': 1,
  '2X': 2,
  '3X': 3,
  '5X': 5,
  '7X': 7,
  '10X': 10,
  '25X': 25,
  '50X': 50,
  '100X': 100,
  '200X': 200,
  '300X': 300,
  '400X': 400,
  '500X': 500,
};

export function leveragesForExchange(ex: Exchange): Leverage[] {
  return ex === 'MCX' ? COMMODITY_LEVERAGES : EQUITY_LEVERAGES;
}

export const APK_URL =
  'https://github.com/jumusk691-lgtm/AndroidDeepFilterNet/releases/download/v0.0.1/TradeND.apk';
