// Market estimates collected December 2026. Replace with Malalah's own prices before launch.
export const showPrices = true;

export const products = [
  { name: "3.5kVA hybrid inverter", image: "inverter-a", price: "N400,000 - N600,000",
    info: "Runs essential home loads and switches between grid, solar and battery.", good: "Small homes and shops" },
  { name: "5kVA hybrid inverter", image: "inverter-b", price: "N400,000 - N900,000",
    info: "More headroom for several appliances running together.", good: "Family homes and offices" },
  { name: "5kWh lithium battery", image: "battery-a", price: "N840,000 - N1,650,000",
    info: "LiFePO4 storage for evenings and outages.", good: "Lights, fans, TV, fridge" },
  { name: "10kWh lithium battery", image: "battery-b", price: "N1,400,000 - N2,900,000",
    info: "Longer backup for heavier daily use.", good: "Larger homes and businesses" },
  { name: "590W - 650W solar panel", image: "solar-a", price: "N132,000 - N175,000 each",
    info: "Charges batteries and powers appliances during the day.", good: "Roofs with clear sunlight" },
];

export const setups = [
  { name: "Home starter", parts: ["3.5kVA hybrid inverter", "5kWh lithium battery", "4 solar panels"], price: "N1.77m - N2.95m" },
  { name: "Family and office", parts: ["5kVA hybrid inverter", "10kWh lithium battery", "8 solar panels"], price: "N2.86m - N5.2m" },
];