/**
 * Delivery price per unit, in whole US dollars, by destination state (lower 48), shipped from Houston, TX.
 * Checkout only sells to a state that has a rate here; every other state falls back to "request a quote".
 * Fill this in with real, honored freight prices before turning checkout on.
 */
export const US_STATES: Record<string, string> = {
  AL: 'Alabama', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware',
  FL: 'Florida', GA: 'Georgia', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky',
  LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
  MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico',
  NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania',
  RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
};

export const DELIVERY_RATES: Record<string, number> = {
  // Origin
  TX: 0,
  // Neighboring states
  LA: 150, AR: 200, OK: 180, NM: 350,
  // South and Southeast
  MS: 250, AL: 280, GA: 350, FL: 400, SC: 380, NC: 420, VA: 450, WV: 500, KY: 400, TN: 300, MO: 350,
  // Midwest
  IA: 450, MN: 550, WI: 600, IL: 500, IN: 520, OH: 550, MI: 600, NE: 400, KS: 350, SD: 650, ND: 700,
  // Northeast and Mid-Atlantic
  PA: 650, NY: 750, NJ: 700, DE: 680, MD: 600,
  // New England
  MA: 800, RI: 820, CT: 780, NH: 850, VT: 880, ME: 900,
  // West and Mountain (Nevada is not priced yet, so it stays quote-only)
  CA: 1200, OR: 1100, WA: 1150, AZ: 600, UT: 800, CO: 650, ID: 900, MT: 950, WY: 850,
};

export const deliveryStates = () => Object.keys(DELIVERY_RATES).filter((c) => c in US_STATES);
