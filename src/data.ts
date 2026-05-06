export const BusinessInfo = {
  name: "GK WEALTH ADVISORZ",
  contact: "7276434616",
  whatsapp: "7666706764",
  socials: {
    telegram: "https://t.me/GkWealthAdvisor",
    youtube: "https://www.youtube.com/@gkwa42",
    instagram: "https://www.instagram.com/gkwealthadvisorz"
  },
  bio: "We simplify complex financial terms and provide hands-on experience to help individual traders and investors become financially independent. Learn from experts with decades of experience."
};

export type CourseChapter = {
  title: string;
  topics: string[];
};

export type Course = {
  slug: string;
  title: string;
  price: string;
  duration: string;
  description: string;
  image: string;
  chapters: CourseChapter[];
};

export const Courses: Course[] = [
  {
    slug: "price-action-foundation",
    title: "Price Action Course (The Foundation)",
    price: "₹4,999",
    duration: "Maximum 2 Months (2 Months WhatsApp Support)",
    description: "Focus on understanding the language of the market and individual candle structures. Remove the noise of lagging indicators and learn the core of price movement.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Introduction to Price Action",
        topics: [
          "What is Price Action and why it works.",
          "Understanding \"Market Microstructure\": Buyers vs. Sellers.",
          "Reading Raw Charts: Removing the noise of lagging indicators."
        ]
      },
      {
        title: "2. Candlestick Anatomy & Psychology",
        topics: [
          "The logic behind Open, High, Low, and Close (OHLC).",
          "Core Single Patterns: Hammer, Shooting Star, Marubozu, and Doji.",
          "Dual/Triple Patterns: Bullish/Bearish Engulfing, Piercing Line, Morning & Evening Stars."
        ]
      },
      {
        title: "3. Intermediate Price Action (Context & Patterns)",
        topics: [
          "Chart Patterns (Classical Analysis).",
          "Reversal Patterns: Double Top/Bottom, Head and Shoulders, Inverse Head and Shoulders.",
          "Continuation Patterns: Bull/Bear Flags, Pennants, and Rectangles.",
          "Bilateral Patterns: Ascending, Descending, and Symmetrical Triangles."
        ]
      },
      {
        title: "4. Market Structure & Trend Identification",
        topics: [
          "The most important skill in price action is identifying the current \"environment.\"",
          "Dow Theory Basics: Higher Highs/Higher Lows (Uptrend) and Lower Highs/Lower Lows (Downtrend).",
          "The 4 Market Phases: Accumulation (Bottoming), Advancing (Uptrend), Distribution (Topping), Declining (Downtrend).",
          "Drawing effective Trendlines and Channels."
        ]
      },
      {
        title: "5. Support and Resistance (S/R)",
        topics: [
          "Static S/R: Horizontal levels and psychological round numbers.",
          "Dynamic S/R: Introduction to price-moving averages.",
          "The \"Role Reversal\" concept: When Support becomes Resistance and vice-versa."
        ]
      },
      {
        title: "6. Supply and Demand Zones",
        topics: [
          "The difference between Support/Resistance and Supply/Demand.",
          "Identifying \"Base\" candles and \"Explosive\" moves.",
          "Rally-Base-Rally (RBR) and Drop-Base-Drop (DBD) logic."
        ]
      },
      {
        title: "7. Multi-Timeframe Analysis (MTF)",
        topics: [
          "Top-down approach: Finding the \"Big Picture\" on Daily/Weekly charts.",
          "Using the 15-minute or 5-minute charts for precise entries.",
          "Aligning the \"Story\" across different time horizons."
        ]
      },
      {
        title: "8. Effective Use of Basic Indicators",
        topics: [
          "Moving Averages: SMA, EMA, VWMA.",
          "Supertrend, Volume, RSI, ADX, MACD.",
          "Bollinger Band, VWAP & VWAP Bands, Fibonacci Tool."
        ]
      },
      {
        title: "9. Effective Use of Advanced Indicators",
        topics: [
          "Our Designed Indicators - Non-Lagging.",
          "Our Designed High Momentum Indicators.",
          "Our Designed AI-Based Highly Effective Indicators."
        ]
      },
      {
        title: "10. Effective Strategies for Live Market",
        topics: [
          "Intraday Price Action Based (without indicators) - Minimum 10.",
          "Swing & Positional - Price action based.",
          "Lossless Intraday strategies and setups (AI Based & Others) - 05.",
          "Risk Management: Position sizing, the 1% Rule, and Risk-to-Reward (R:R) ratios.",
          "Trading Psychology: Overcoming FOMO (Fear of Missing Out), Greed, and Revenge Trading."
        ]
      }
    ]
  },
  {
    slug: "advanced-price-action",
    title: "Advanced Price Action (The Institutional Edge)",
    price: "₹4,999",
    duration: "Maximum 2 Months (2 Months WhatsApp Support)",
    description: "Mastering professional concepts like Liquidity, Volume, and Market Manipulation to trade like institutions.",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Advanced Market Structure",
        topics: [
          "Identifying Change of Character (CHoCH) vs. Break of Structure (BOS).",
          "Internal vs. External structure.",
          "Identifying \"Failed Auctions\" and Liquidity Sweeps."
        ]
      },
      {
        title: "2. Order Blocks and Fair Value Gaps (FVG)",
        topics: [
          "Finding the \"Last Selling Candle before the Buy\" (Institutional footprints).",
          "Understanding Imbalance and Market Inefficiency (Gaps).",
          "How price returns to \"Fill the Gap\" before continuing the trend."
        ]
      },
      {
        title: "3. Confluence Trading & The \"Kill Zones\"",
        topics: [
          "Combining S/R + Fibonacci + Candlestick confirmation.",
          "Trading Session Dynamics: Opening ranges and mid-day reversals.",
          "The concept of Liquidity Pools: Why stop-losses are hunted before a move."
        ]
      },
      {
        title: "4. Trading Strategies & Setups for Live Market",
        topics: [
          "Strategies: 05 (Including AI Based).",
          "Effective Final Setups: 02."
        ]
      },
      {
        title: "5. Risk Management & Professional Execution",
        topics: [
          "The 1% Rule and calculating Position Sizing.",
          "Calculating Risk-to-Reward (R:R) ratios (Minimum 1:2 or 1:3).",
          "Trade Management: Moving to Break-Even and Trailing Stop Losses."
        ]
      }
    ]
  },
  {
    slug: "derivatives-futures-options",
    title: "Derivatives: Futures & Options (F&O)",
    price: "₹6,999",
    duration: "Maximum 1 Month (1 Month WhatsApp Support)",
    description: "Comprehensive knowledge of options trading, from basic concepts to advanced strategies, practical skills, and risk management.",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Introduction to Options Trading",
        topics: [
          "Fundamentals of options, calls, puts, and market roles."
        ]
      },
      {
        title: "2. Market Basics",
        topics: [
          "Overview of stock markets, participant types, exchanges, and indices."
        ]
      },
      {
        title: "3. Options Valuation & Greeks",
        topics: [
          "Pricing models and Greeks: Delta, Gamma, Theta, Vega, and Rho."
        ]
      },
      {
        title: "4. Options Strategies",
        topics: [
          "Beginner to Advanced strategies (Covered Calls, Protective Puts, Spreads, Straddles, Iron Condors, etc.)."
        ]
      },
      {
        title: "5. Technical Analysis for Options",
        topics: [
          "Charting, support/resistance, RSI, MACD, Bollinger Bands, and volume interpretation."
        ]
      },
      {
        title: "6. Risk Management and Position Sizing",
        topics: [
          "Setting stop-loss levels, risk-reward ratios, and portfolio management."
        ]
      },
      {
        title: "7. Advanced Options Topics",
        topics: [
          "Options on futures, index options, and volatility trading."
        ]
      },
      {
        title: "8. Trading Psychology",
        topics: [
          "Emotional discipline, creating and adhering to trading plans."
        ]
      },
      {
        title: "9. Open Interest (OI)",
        topics: [
          "Interpreting OI data for market direction."
        ]
      },
      {
        title: "10. Effective Strategies for Live Market",
        topics: [
          "Lossless Intraday strategies for Options: 02.",
          "Lossless Intraday strategies for Futures: 02.",
          "Complete Setups (AI Based & Others): 02.",
          "Risk Management & Professional Execution: Position sizing, 1% rule, and Trade Management."
        ]
      }
    ]
  },
  {
    slug: "swing-trading",
    title: "Swing Trading Course",
    price: "Contact for Pricing",
    duration: "Self-paced",
    description: "Gain in-depth knowledge and skills in swing trading and apply effective strategies in real-world scenarios to capture multi-day trends.",
    image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Introduction to Swing Trading",
        topics: [
          "Importance of Technical Analysis.",
          "Understanding Market Behavior and Identifying Trends.",
          "Advantages & Suitability of Swing Trading."
        ]
      },
      {
        title: "2. Sector and Industry Analysis",
        topics: [
          "Understanding Sector and Industry Analysis.",
          "Importance of Sector Rotation.",
          "Identifying Opportunities in Sector Performance.",
          "Indices and Indexes."
        ]
      },
      {
        title: "3. Resources and Websites for Data Checking",
        topics: [
          "Essential Online Resources: NSE & BSE Websites.",
          "Chartink, MarketSmith, Trendlyne."
        ]
      },
      {
        title: "4. Technical Analysis (TA) Setups for Swing Trading",
        topics: [
          "Technical Analysis Setups - Conventionals.",
          "Our Advance Institutional setups for maximum success.",
          "Creating Effective Trading Plans."
        ]
      },
      {
        title: "5. Impact of News and Economic Factors",
        topics: [
          "Effect of News on Swing Trading.",
          "Market Sentiment, Earnings Reports, and Economic Indicators."
        ]
      }
    ]
  },
  {
    slug: "volume-profile",
    title: "Volume Profile Course",
    price: "₹6,999",
    duration: "Maximum 1 Month (1 Month WhatsApp Support)",
    description: "Advanced technical analysis program that shifts focus from 'When' price moved to 'At what price' the most trading activity occurred.",
    image: "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Foundations of Volume-at-Price",
        topics: [
          "The Logic: Why volume by price is more accurate than volume by time.",
          "Auction Market Theory: Understanding how the market seeks balance and imbalance.",
          "Terminology Mastery: POC, VA, VAH/VAL, HVN, LVN."
        ]
      },
      {
        title: "2. Profile Types & Charting Tools",
        topics: [
          "Session Volume Profile: Analyzing volume for a single trading day.",
          "Visible Range (VPVR): Analyzing volume for all candles currently on your screen.",
          "Fixed/Anchored Range: Drawing a profile manually from a specific swing high/low.",
          "Composite Profiles: Combining multiple days to find long-term levels."
        ]
      },
      {
        title: "3. Profile Shapes & Market Context",
        topics: [
          "D-Shape Profile: Indicates a balanced market.",
          "P-Shape Profile: Indicates short squeezing or aggressive upward move.",
          "b-Shape Profile: Indicates long liquidation or aggressive downward move.",
          "Thin/Bimodal Profile: Indicates a fast-trending market."
        ]
      },
      {
        title: "4. Professional Trading Strategies",
        topics: [
          "The POC Bounce: Using Point of Control as a high-probability reversal zone.",
          "Value Area Rotations: Trading the move from VAL to VAH.",
          "LVN Breakouts: Identifying 'Vacuum' zones where price will fly through.",
          "The 'Failed Auction' Setup: Massive reversals when price breaks out of Value Area but fails."
        ]
      },
      {
        title: "5. Integration & Execution",
        topics: [
          "Multi-Timeframe Analysis: Aligning daily HVNs with 5-minute execution.",
          "Confluence Trading: Combining Volume Profile with VWAP and Price Action.",
          "Risk Management: Placing stop-losses behind 'High Volume Shelves'.",
          "Order Flow Confirmation: Using Footprint charts or Time & Sales to confirm entries."
        ]
      },
      {
        title: "6. Effective Strategies for Live Market",
        topics: [
          "Lossless Intraday strategies.",
          "Complete setups (AI Based & Others): 02."
        ]
      },
      {
        title: "7. Risk Management & Professional Execution",
        topics: [
          "The 1% Rule and calculating Position Sizing.",
          "Calculating Risk-to-Reward (R:R) ratios.",
          "Trade Management: Moving to Break-Even and Trailing Stop Losses."
        ]
      }
    ]
  },
  {
    slug: "gann-time-cycle",
    title: "Gann Time Cycle Trading Course",
    price: "₹14,999",
    duration: "Maximum 2 Months (2 Months WhatsApp Support)",
    description: "Powerful trading methodology integrating Time and Price to predict market movements accurately using natural laws and astronomical mathematics.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Time & Price Squaring",
        topics: [
          "Methods for aligning time units with price levels, including the Square of 9, Square of 144, etc."
        ]
      },
      {
        title: "2. Fundamental Time Cycles",
        topics: [
          "Analysis of major cycles such as 10-year, 7-year, 5-year, and 1-year cycles."
        ]
      },
      {
        title: "3. Short-Term and Minor Cycles",
        topics: [
          "Counting trading days, weeks, or calendar days from major highs/lows to identify reversal."
        ]
      },
      {
        title: "4. Geometrical & Natural Angles",
        topics: [
          "Using Gann angles to map time-price equilibrium, focusing on angles."
        ]
      },
      {
        title: "5. Seasonal & Planetary Cycles",
        topics: [
          "Applying Equinox and Solstice dates, planetary movements, and longitude conversions."
        ]
      },
      {
        title: "6. Practical Application",
        topics: [
          "Case studies on applying these techniques for swing and intraday trading to predict reversals.",
          "Master Candle Strategy, Expiry Special Strategy, No-Loss Strategy.",
          "Forex Trading Strategy, Crypto Trading Strategy.",
          "Time Cycles, 360° Key Dates, Gann Dates & Astro Dates.",
          "Gann Pro Technique, Moon Cycles, Planetary Cycles."
        ]
      }
    ]
  },
  {
    slug: "order-flow-trading",
    title: "Order Flow Trading Course",
    price: "₹6,999",
    duration: "Maximum 1 Month (1 Month WhatsApp Support)",
    description: "The microscope of trading. While Price Action shows what happened, Order Flow shows you the actual buy and sell orders hitting the exchange in real-time.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. Foundations of Order Flow",
        topics: [
          "The Mechanics of the Exchange: Understanding the Limit Order Book and Matching Engine.",
          "Market Orders vs. Limit Orders: Aggressors vs. Passives.",
          "Slippage and Spread: Why price moves and how Market Impact works.",
          "Data Types: Level 1 vs. Level 2 vs. Level 3 transparency."
        ]
      },
      {
        title: "2. Footprint Charts (The Execution Core)",
        topics: [
          "Introduction to Footprint: Bid/Ask Volumetric bars.",
          "Imbalance Analysis: Identifying 'Stacked Imbalances'.",
          "Delta: Calculating the net difference between market buy and sell orders.",
          "Point of Control (POC) in Footprint: Exact price where most aggressive trading occurred."
        ]
      },
      {
        title: "3. The Depth of Market (DOM) & Price Ladder",
        topics: [
          "Reading the Ladder: Tracking Spoofing and Layering.",
          "Absorption: Spotting when a large limit order absorbs all market selling.",
          "Iceberg Orders: Detecting hidden institutional orders.",
          "Flipping: Identifying when a participant quickly cancels a buy order to place a sell order."
        ]
      },
      {
        title: "4. Order Flow Indicators & Tools",
        topics: [
          "Cumulative Delta: Tracking total buying/selling pressure to find Divergences.",
          "VWAP (Volume Weighted Average Price): Institutional benchmark for fair price.",
          "Time & Sales (The Tape): Reading speed and size of individual transactions.",
          "Heatmaps (Bookmap/Liquidity Maps): Visualizing where large limit orders are sitting."
        ]
      },
      {
        title: "5. Specialized Trading Setups",
        topics: [
          "The Delta Divergence: When price makes new high but Cumulative Delta is falling.",
          "Zero Print/Unfinished Auctions: Prices where the auction didn't complete.",
          "Trapped Traders: High-volume imbalances at wick ends where traders are stuck.",
          "Stop Runs: Identifying the flush of liquidity before a major reversal."
        ]
      },
      {
        title: "6. Risk Management & Software Setup",
        topics: [
          "Software Selection: Configuring NinjaTrader, Sierra Chart, QuantTower, or GoCharting.",
          "Data Feeds: Tick-by-Tick data (Rithmic, CQG, or TrueData for Indian markets).",
          "Trade Management: Using order flow to exit trades early upon absorption."
        ]
      },
      {
        title: "7. Effective Strategies for Live Market",
        topics: [
          "Lossless Intraday strategies.",
          "Complete setups (AI Based & Others): 02."
        ]
      },
      {
        title: "8. Risk Management & Professional Execution",
        topics: [
          "The 1% Rule and calculating Position Sizing.",
          "Calculating Risk-to-Reward (R:R) ratios.",
          "Trade Management: Moving to Break-Even and Trailing Stop Losses."
        ]
      }
    ]
  },
  {
    slug: "intraday-indicators",
    title: "Intraday Indicators & Setups",
    price: "Contact for Details",
    duration: "Self-paced",
    description: "Exclusive access to GKWA proprietary intraday trading setups and indicators designed for high probability trades.",
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1200&auto=format&fit=crop",
    chapters: [
      {
        title: "1. GKWA-I Setup",
        topics: [
          "Core intraday proprietary setup for reliable entries."
        ]
      },
      {
        title: "2. GKWA-II Setup",
        topics: [
          "Advanced intraday setup for volatile markets."
        ]
      },
      {
        title: "3. GKWA - Option Setup",
        topics: [
          "Specialized setup designed exclusively for options trading."
        ]
      },
      {
        title: "4. GKWA - Equity Intraday Setup",
        topics: [
          "Tailored setup for cash market and equity intraday trading."
        ]
      }
    ]
  }
];
