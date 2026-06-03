export interface User {
  id: number;
  username: string;
  email: string;
  preferred_market: 'india';
  virtual_capital_inr: number;
  is_active: boolean;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface Order {
  id: number;
  user_id: number;
  exchange_segment: string;
  trading_symbol: string;
  instrument_token: string;
  transaction_type: 'B' | 'S';
  order_type: string;
  product: string;
  quantity: number;
  price: number;
  trigger_price: number;
  disclosed_quantity: number;
  status: string;
  filled_quantity: number;
  average_price: number;
  market: string;
  validity: string;
  created_at: string;
  updated_at: string;
}

export interface Position {
  id: number;
  user_id: number;
  exchange_segment: string;
  trading_symbol: string;
  instrument_token: string;
  transaction_type: 'B' | 'S';
  product: string;
  quantity: number;
  remaining_quantity: number;
  lot_size: number;
  gross_quantity: number;
  investment_value: number;
  buy_price: number;
  current_price: number;
  market: string;
  is_open: boolean;
  realized_pnl: number;
  unrealized_pnl: number;
  created_at: string;
  updated_at: string;
}

export interface QuoteData {
  instrument_token: string;
  exchange_segment: string;
  trading_symbol?: string;
  display_name?: string;
  ltp: number;
  open_price?: number;
  high_price?: number;
  low_price?: number;
  close_price?: number;
  volume?: number;
  change?: number;
  net_change_pct?: number;
  best_bid_price?: number;
  best_ask_price?: number;
  best_bid_qty?: number;
  best_ask_qty?: number;
  total_buy_qty?: number;
  total_sell_qty?: number;
  open_interest?: number;
  high_52w?: number;
  low_52w?: number;
  pe_ratio?: number;
  upper_circuit?: number;
  lower_circuit?: number;
  average_price?: number;
  turnover?: number;
}

export interface IndexQuote {
  symbol?: string;
  name: string;
  ltp: number;
  change: number;
  net_change_pct: number;
}

export interface PortfolioSummary {
  market: string;
  capital: number;
  available_margin: number;
  margin_used: number;
  invested: number;
  unrealized_pnl: number;
  realized_pnl: number;
  total_pnl: number;
  total_orders: number;
  open_positions: number;
  portfolio_value: number;
}

export interface WatchlistItem {
  id: number;
  watchlist_id?: number;
  exchange_segment: string;
  instrument_token: string;
  trading_symbol: string;
  display_name?: string;
  market: string;
  created_at: string;
}

export interface WatchlistList {
  id: number;
  name: string;
  market: string;
  is_default: boolean;
  item_count: number;
  created_at: string;
}

export interface MarginInfo {
  margin_required: number;
  total_value: number;
  leverage: number;
  margin_used_pct: number;
  product: string;
  exchange_segment: string;
  quantity: number;
  gross_quantity: number;
  price: number;
  lot_size: number;
}

export interface OptionStrike {
  strike_price: number;
  call_token?: string;
  call_symbol?: string;
  call_ltp?: number;
  call_oi?: number;
  call_volume?: number;
  call_change?: number;
  put_token?: string;
  put_symbol?: string;
  put_ltp?: number;
  put_oi?: number;
  put_volume?: number;
  put_change?: number;
}

export interface OptionChainResponse {
  symbol: string;
  expiry: string;
  underlying_ltp?: number;
  strikes: OptionStrike[];
  data_status?: string;
  message?: string;
}

export interface CandleData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const EXCHANGE_SEGMENTS = {
  NSE_CM: 'nse_cm',
  BSE_CM: 'bse_cm',
  NSE_FO: 'nse_fo',
} as const;

export const PRODUCT_TYPES = ['CNC', 'MIS', 'NRML'] as const;
export const ORDER_TYPES = ['L', 'MKT', 'SL', 'SL-M'] as const;
export const VALIDITY_TYPES = ['DAY', 'IOC', 'GTC'] as const;
