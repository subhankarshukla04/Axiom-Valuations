# Axiom

Axiom works out what a US company might be worth. You type a ticker, it pulls the company's financials from Yahoo Finance, runs a valuation and shows a fair value per share next to the market price, with a low, middle and high case.

The website is at [axiom-valuation.vercel.app](https://axiom-valuation.vercel.app). This repo has the Flask app that does the maths.

## Read this first

- **Valuing a company fails on a fresh install right now.** `requirements.txt` pins `yfinance==0.2.40`, and Yahoo no longer returns data to that version. The app starts and the pages load, but adding a ticker ends in an error. A direct call with yfinance 1.9.0 did return data, but Yahoo rate limited me before I could check the whole app on it, so I haven't changed the pin.
- **Only run it on your own computer.** There is a login page, but the pages and API routes don't check it, so anyone who can open the app can edit or delete companies. The first start also creates an account with the username `admin` and password `admin`, and debug mode is on.
- It is a research project. Please don't treat a number from it as investment advice.

## How it gets to a number

1. It sorts the company into a type (stable, growth, cyclical, distressed and so on) and, for 285 tickers, a more specific sub-sector.
2. It runs a 10-year discounted cash flow (DCF), which adds up the cash the company should make and converts it to today's money.
3. It also prices the company on two market multiples, EV/EBITDA and P/E.
4. It blends the three. The weights depend on the type of company and are in `valuation/config/blend_weights.json`:

| Type | DCF | EV/EBITDA | P/E |
|---|---|---|---|
| Stable value | 45% | 30% | 25% |
| Stable value, low growth | 20% | 55% | 25% |
| Growth tech | 40% | 35% | 25% |
| Hypergrowth | 20% | 50% | 30% |
| Cyclical | 35% | 45% | 20% |
| Distressed | 0% | 60% | 40% |
| Story stock | 15% | 0% | 85% |

5. A correction adjusts the price. It is meant to come from a small machine learning model, but on a fresh install this step does nothing (see the weak spots below).
6. A last check catches extreme answers. If the price is more than 4 times the analyst target or less than a quarter of it, it gets pulled back near the target.

The low and high cases rerun the DCF with a discount rate and long-term growth rate 1 percentage point either way, and first-year growth 25% lower or higher.

Some companies don't suit a DCF, so they skip steps 2 to 4 and get their own method:

| Company | Method |
|---|---|
| Banks, property and casualty insurers | Price to book value |
| REITs | Price to funds from operations |
| Regulated utilities | Dividend yield |
| Some software companies | Multiple of revenue, higher when growth is faster |
| Health insurers | Multiple of earnings |
| Loss-making growth, crypto-linked and non-USD reporters | A fixed discount to the analyst target |

## Where it's weak

- The last row of that table is really the analysts' number with a haircut, and so are the prices caught by the check in step 6.
- A lot of the constants are hand-picked. `HARDCODED_VALUES.md` lists them.
- The machine learning correction isn't working. I saved the model with scikit-learn 1.8.0 and `requirements.txt` pins an older version, so it fails to load. The backup table it should fall back to isn't in this repo either, and the price goes through unchanged.

## What else is in the app

You can save scenarios, copy and compare them, and try different macro settings. Every change to an assumption is logged and can be rolled back. Results export to CSV, Excel and PDF, and `/heuristics` shows the rules the engine is using.

## Run it

```bash
git clone https://github.com/subhankarshukla04/Axiom-Valuations.git
cd Axiom-Valuations
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open http://localhost:5002. It uses SQLite by default and starts with no companies in it. If you want PostgreSQL or the optional API keys, copy `.env.example` to `.env` and edit it. That file is set to PostgreSQL, so copying it without a database running will stop the app from working.

## Where things are

| Path | What it is |
|---|---|
| `app.py` | The Flask app and its main routes |
| `valuation_professional.py` | Runs a valuation from start to finish |
| `valuation/` | The DCF, the multiples, the special methods and the config files |
| `ml/` | Training and checking the correction model |
| `data_layer/` | Fetches data from SEC EDGAR, FRED, Finnhub and FMP |
| `axiom-site/` | The website |
| `CODEBASE_AUDIT.md` | My notes from May 2026 on what is messy in here |

`valuation_app-main/` is an old copy that I haven't cleaned up yet.

Built by [Subhankar Shukla](https://subhankarshukla.com).
