export default function Home() {
  const stocks = [
    {
      symbol: "PLTR",
      name: "Palantir Technologies",
      currentPrice: "~$45-50",
      targetPrice: "$199",
      potentialUpside: "298%",
      recentGrowth: "48% revenue growth in Q2 2025",
      keyDrivers: [
        "93% growth in U.S. commercial revenue",
        "45% revenue growth projected for 2025",
        "Strong AI and data analytics platform adoption",
        "Expanding government and enterprise contracts"
      ],
      analyst: "CFRA maintains 'buy' rating with $199 target",
      risks: "High valuation multiples, execution risk on growth targets",
      shortTermOutlook: "Strong momentum with commercial growth acceleration. Well-positioned for 10%+ growth in next 3 months based on current trajectory."
    },
    {
      symbol: "APP",
      name: "AppLovin",
      currentPrice: "~$150-180",
      targetPrice: "$634",
      potentialUpside: "252%",
      recentGrowth: "77% revenue growth in Q2 2025",
      keyDrivers: [
        "19.5% revenue growth projected for 2025",
        "35.6% revenue growth projected for 2026",
        "Leading mobile app marketing platform",
        "Strong AI-powered advertising technology"
      ],
      analyst: "CFRA has 'buy' rating with $634 price target",
      risks: "Mobile advertising market volatility, competition from major tech platforms",
      shortTermOutlook: "Exceptional growth rate momentum. High probability of 10%+ growth in Q1 2025 given strong quarterly performance."
    },
    {
      symbol: "AMD",
      name: "Advanced Micro Devices",
      currentPrice: "~$140-160",
      targetPrice: "~$200-220",
      potentialUpside: "40%",
      recentGrowth: "50%+ surge in past month",
      keyDrivers: [
        "Oracle deploying 50,000 MI450 chips",
        "Strong AI chip demand and data center growth",
        "Competitive positioning against NVIDIA",
        "Next-gen product launches in AI/ML space"
      ],
      analyst: "Multiple analysts bullish on AI chip growth trajectory",
      risks: "Competition with NVIDIA, chip market cyclicality",
      shortTermOutlook: "Recent 50% surge indicates strong momentum. Oracle partnership is major catalyst. Good potential for continued 10%+ growth short-term."
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '50px',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '3rem',
            marginBottom: '10px',
            fontWeight: '700'
          }}>
            Top 3 US Stocks for 10% Growth
          </h1>
          <p style={{
            fontSize: '1.2rem',
            opacity: '0.9'
          }}>
            Research-backed picks for potential 10%+ growth in next 3 months (Q1 2025)
          </p>
          <p style={{
            fontSize: '0.9rem',
            opacity: '0.7',
            marginTop: '10px'
          }}>
            Data compiled: November 2025 | Sources: Bank of America, CFRA, Market Analysis
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px',
          marginBottom: '50px'
        }}>
          {stocks.map((stock, index) => (
            <div key={stock.symbol} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: 'transform 0.3s ease',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '20px'
              }}>
                <div>
                  <div style={{
                    display: 'inline-block',
                    background: '#667eea',
                    color: 'white',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    marginBottom: '10px'
                  }}>
                    #{index + 1} PICK
                  </div>
                  <h2 style={{
                    fontSize: '1.8rem',
                    margin: '10px 0 5px 0',
                    color: '#1a202c'
                  }}>
                    {stock.symbol}
                  </h2>
                  <p style={{
                    color: '#718096',
                    fontSize: '1rem',
                    margin: '0'
                  }}>
                    {stock.name}
                  </p>
                </div>
                <div style={{
                  textAlign: 'right'
                }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#48bb78'
                  }}>
                    +{stock.potentialUpside}
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#718096'
                  }}>
                    Upside
                  </div>
                </div>
              </div>

              <div style={{
                background: '#f7fafc',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '20px'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px'
                }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>Current</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1a202c' }}>{stock.currentPrice}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#718096' }}>Target</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#48bb78' }}>{stock.targetPrice}</div>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  fontSize: '1rem',
                  color: '#1a202c',
                  marginBottom: '10px',
                  fontWeight: '600'
                }}>
                  📈 Recent Performance
                </h3>
                <p style={{
                  color: '#48bb78',
                  fontSize: '1rem',
                  fontWeight: '600',
                  margin: '0'
                }}>
                  {stock.recentGrowth}
                </p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  fontSize: '1rem',
                  color: '#1a202c',
                  marginBottom: '10px',
                  fontWeight: '600'
                }}>
                  🎯 Key Growth Drivers
                </h3>
                <ul style={{
                  margin: '0',
                  paddingLeft: '20px',
                  color: '#4a5568',
                  fontSize: '0.9rem',
                  lineHeight: '1.6'
                }}>
                  {stock.keyDrivers.map((driver, i) => (
                    <li key={i} style={{ marginBottom: '5px' }}>{driver}</li>
                  ))}
                </ul>
              </div>

              <div style={{
                background: '#ebf8ff',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '15px'
              }}>
                <h3 style={{
                  fontSize: '0.9rem',
                  color: '#2c5282',
                  marginBottom: '5px',
                  fontWeight: '600'
                }}>
                  💡 3-Month Outlook
                </h3>
                <p style={{
                  color: '#2d3748',
                  fontSize: '0.85rem',
                  margin: '0',
                  lineHeight: '1.5'
                }}>
                  {stock.shortTermOutlook}
                </p>
              </div>

              <div style={{
                background: '#fff5f5',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '15px'
              }}>
                <h3 style={{
                  fontSize: '0.9rem',
                  color: '#c53030',
                  marginBottom: '5px',
                  fontWeight: '600'
                }}>
                  ⚠️ Risk Factors
                </h3>
                <p style={{
                  color: '#2d3748',
                  fontSize: '0.85rem',
                  margin: '0',
                  lineHeight: '1.5'
                }}>
                  {stock.risks}
                </p>
              </div>

              <div style={{
                paddingTop: '15px',
                borderTop: '1px solid #e2e8f0'
              }}>
                <p style={{
                  fontSize: '0.85rem',
                  color: '#718096',
                  margin: '0',
                  fontStyle: 'italic'
                }}>
                  {stock.analyst}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '30px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          marginBottom: '30px'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            marginBottom: '20px',
            color: '#1a202c'
          }}>
            📊 Market Context & Analysis
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '25px'
          }}>
            <div style={{
              background: '#f7fafc',
              padding: '20px',
              borderRadius: '10px'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#1a202c', marginBottom: '10px' }}>S&P 500 2025 Target</h3>
              <p style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea', margin: '0' }}>6,500</p>
              <p style={{ fontSize: '0.9rem', color: '#718096', margin: '5px 0 0 0' }}>Goldman Sachs: 10% total return expected</p>
            </div>

            <div style={{
              background: '#f7fafc',
              padding: '20px',
              borderRadius: '10px'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#1a202c', marginBottom: '10px' }}>Growth vs Value</h3>
              <p style={{ fontSize: '2rem', fontWeight: '700', color: '#48bb78', margin: '0' }}>18.9%</p>
              <p style={{ fontSize: '0.9rem', color: '#718096', margin: '5px 0 0 0' }}>Growth stocks YTD vs 8% for value</p>
            </div>

            <div style={{
              background: '#f7fafc',
              padding: '20px',
              borderRadius: '10px'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#1a202c', marginBottom: '10px' }}>AI Sector Outlook</h3>
              <p style={{ fontSize: '2rem', fontWeight: '700', color: '#9f7aea', margin: '0' }}>Leading</p>
              <p style={{ fontSize: '0.9rem', color: '#718096', margin: '5px 0 0 0' }}>Tech & AI expected to lead 2025 growth</p>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#1a202c', marginBottom: '10px' }}>Why These 3 Stocks?</h3>
            <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '10px' }}>
              Based on comprehensive market research from Bank of America, CFRA, Goldman Sachs, and leading financial institutions,
              these three stocks stand out for their potential to achieve 10%+ growth in Q1 2025:
            </p>
            <ul style={{ color: '#4a5568', lineHeight: '1.6', paddingLeft: '20px' }}>
              <li><strong>Palantir (PLTR)</strong> - Exceptional commercial revenue growth (93%) and strong AI platform adoption with clear analyst targets</li>
              <li><strong>AppLovin (APP)</strong> - Highest recent revenue growth (77%) with strong projections and AI-powered ad tech leadership</li>
              <li><strong>AMD</strong> - Major catalyst with Oracle partnership, 50% recent surge, and strong positioning in AI chip market</li>
            </ul>
          </div>

          <div style={{
            background: '#fef5e7',
            padding: '20px',
            borderRadius: '10px',
            borderLeft: '4px solid #f39c12'
          }}>
            <h3 style={{ fontSize: '1.1rem', color: '#e67e22', marginBottom: '10px' }}>⚡ Key Investment Themes for Q1 2025</h3>
            <ul style={{ color: '#4a5568', lineHeight: '1.6', paddingLeft: '20px', margin: '0' }}>
              <li><strong>AI Infrastructure & Software</strong> - Continued dominance with shift to AI applications</li>
              <li><strong>Commercial Growth Acceleration</strong> - Enterprise adoption driving revenue</li>
              <li><strong>Strong Analyst Backing</strong> - Multiple top-tier banks bullish on these picks</li>
              <li><strong>Recent Momentum</strong> - All three showing strong recent performance indicators</li>
            </ul>
          </div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '25px',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>⚠️ Investment Disclaimer</h3>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6', opacity: '0.9', margin: '0' }}>
            This research is for informational purposes only and should not be construed as investment advice.
            Stock market investments carry risk, and past performance does not guarantee future results.
            While these stocks show strong potential based on analyst research and market data from November 2025,
            short-term predictions (3 months) are inherently uncertain and subject to market volatility, economic conditions,
            and company-specific factors. Always conduct your own due diligence and consider consulting with a financial
            advisor before making investment decisions. The 10% growth target is aspirational based on current momentum
            and analyst projections, not a guarantee.
          </p>
        </div>

        <footer style={{
          textAlign: 'center',
          marginTop: '40px',
          color: 'white',
          opacity: '0.7'
        }}>
          <p style={{ fontSize: '0.9rem' }}>
            Research compiled from: Goldman Sachs, Bank of America, CFRA, Motley Fool, U.S. News, CNBC, and Yahoo Finance
          </p>
          <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>
            Data current as of November 2025
          </p>
        </footer>
      </div>
    </div>
  );
}
