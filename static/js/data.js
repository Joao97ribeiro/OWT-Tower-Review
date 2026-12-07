/* Data for the interactive charts, transcribed from the paper source (main.tex).
   Each row gives counts of studies: on = onshore towers, off = offshore towers,
   fnd = offshore foundations (null when the table covers towers only).
   The comment on each row gives the main.tex line it comes from. */
window.OWT_DATA = {
 studies: {
  capacity: { // table caption at main.tex line 1741
   title: "Turbine capacity (MW)", towersOnly: false, rows: [
    { label: "0.1", on: 1, off: 0, fnd: 0, total: 1 }, // line 1746
    { label: "0.4", on: 2, off: 0, fnd: 0, total: 2 }, // line 1747
    { label: "1.5", on: 2, off: 0, fnd: 0, total: 2 }, // line 1748
    { label: "2", on: 5, off: 1, fnd: 0, total: 6 }, // line 1749
    { label: "3", on: 1, off: 0, fnd: 0, total: 1 }, // line 1750
    { label: "5", on: 4, off: 3, fnd: 7, total: 14 }, // line 1751
    { label: "6", on: 0, off: 1, fnd: 0, total: 1 }, // line 1752
    { label: "10", on: 0, off: 1, fnd: 0, total: 1 }, // line 1753
    { label: "15", on: 0, off: 1, fnd: 0, total: 1 }, // line 1754
    { label: "25", on: 0, off: 1, fnd: 0, total: 1 }, // line 1755
    { label: "Unlisted", on: 0, off: 2, fnd: 0, total: 2 }, // line 1756
   ] },
  model: { // table caption at main.tex line 1773
   title: "Turbine model", towersOnly: false, rows: [
    { label: "WindPACT 1.5 MW", on: 1, off: 0, fnd: 0, total: 1 }, // line 1778
    { label: "Gamesa 2.0 MW", on: 1, off: 0, fnd: 0, total: 1 }, // line 1779
    { label: "Vestas V90 3 MW", on: 1, off: 0, fnd: 0, total: 1 }, // line 1780
    { label: "IEA Wind 15 MW", on: 0, off: 1, fnd: 0, total: 1 }, // line 1781
    { label: "NOWITECH 10 MW", on: 0, off: 1, fnd: 0, total: 1 }, // line 1782
    { label: "NREL 5 MW", on: 2, off: 2, fnd: 6, total: 10 }, // line 1783
    { label: "Unlisted", on: 10, off: 6, fnd: 1, total: 17 }, // line 1784
   ] },
  towerType: { // table caption at main.tex line 1803
   title: "Tower design type", towersOnly: true, rows: [
    { label: "Concrete", on: 1, off: 0, fnd: null, total: 1 }, // line 1808
    { label: "Composite/Bamboo", on: 1, off: 1, fnd: null, total: 2 }, // line 1810
    { label: "Hybrid", on: 3, off: 0, fnd: null, total: 3 }, // line 1812
    { label: "Lattice", on: 3, off: 1, fnd: null, total: 4 }, // line 1814
    { label: "Tubular Steel", on: 7, off: 8, fnd: null, total: 15 }, // line 1816
   ] },
  software: { // table caption at main.tex line 1835
   title: "Software", towersOnly: false, rows: [
    { label: "OpenSees", sub: "FEA", on: 1, off: 0, fnd: 0, total: 1 }, // line 1842
    { label: "SAP2000", sub: "FEA", on: 1, off: 0, fnd: 0, total: 1 }, // line 1843
    { label: "FEDEM", sub: "FEA", on: 0, off: 1, fnd: 0, total: 1 }, // line 1844
    { label: "Nastran", sub: "FEA", on: 0, off: 0, fnd: 1, total: 1 }, // line 1845
    { label: "Sesam", sub: "FEA", on: 0, off: 0, fnd: 1, total: 1 }, // line 1846
    { label: "ZEUS NL", sub: "FEA", on: 3, off: 0, fnd: 0, total: 3 }, // line 1847
    { label: "Ansys", sub: "FEA", on: 7, off: 5, fnd: 2, total: 14 }, // line 1848
    { label: "OpenFAST", sub: "AHSE", on: 1, off: 3, fnd: 0, total: 4 }, // line 1852
    { label: "Bladed", sub: "AHSE", on: 1, off: 0, fnd: 6, total: 7 }, // line 1853
    { label: "FENDAC", sub: "TO", on: 1, off: 0, fnd: 0, total: 1 }, // line 1857
    { label: "Ansys", sub: "TO", on: 0, off: 0, fnd: 1, total: 1 }, // line 1858
    { label: "FE-Design", sub: "TO", on: 0, off: 0, fnd: 1, total: 1 }, // line 1859
    { label: "HyperWorks", sub: "TO", on: 0, off: 0, fnd: 1, total: 1 }, // line 1860
    { label: "Optistruct", sub: "TO", on: 0, off: 0, fnd: 3, total: 3 }, // line 1861
   ] },
  loads: { // table caption at main.tex line 1878
   title: "Load type", towersOnly: false, rows: [
    { label: "Earthquake", on: 4, off: 0, fnd: 0, total: 4 }, // line 1883
    { label: "Hydrodynamic", on: 0, off: 7, fnd: 7, total: 14 }, // line 1884
    { label: "Aerodynamic", on: 11, off: 8, fnd: 7, total: 26 }, // line 1885
    { label: "Wind", on: 15, off: 8, fnd: 7, total: 30 }, // line 1886
    { label: "Gravitational", on: 15, off: 10, fnd: 7, total: 32 }, // line 1887
   ] },
  dlc: { // table caption at main.tex line 1908
   title: "Design load case (DLC)", towersOnly: false, rows: [
    { label: "1.2", on: 0, off: 2, fnd: 4, total: 6 }, // line 1913
    { label: "1.3", on: 1, off: 0, fnd: 4, total: 5 }, // line 1914
    { label: "1.6", on: 0, off: 1, fnd: 0, total: 1 }, // line 1915
    { label: "2.1", on: 0, off: 1, fnd: 0, total: 1 }, // line 1916
    { label: "3.2", on: 1, off: 0, fnd: 0, total: 1 }, // line 1917
    { label: "6.1", on: 1, off: 3, fnd: 0, total: 4 }, // line 1918
    { label: "6.2", on: 0, off: 0, fnd: 4, total: 4 }, // line 1919
    { label: "6.3", on: 0, off: 1, fnd: 0, total: 1 }, // line 1920
   ] },
  method: { // table caption at main.tex line 1940
   title: "Optimization method", towersOnly: true, rows: [
    { label: "GBO", on: 0, off: 1, fnd: null, total: 1 }, // line 1945
    { label: "IO", on: 0, off: 1, fnd: null, total: 1 }, // line 1947
    { label: "MDO", on: 0, off: 1, fnd: null, total: 1 }, // line 1949
    { label: "SQP", on: 0, off: 1, fnd: null, total: 1 }, // line 1951
    { label: "DE", on: 2, off: 0, fnd: null, total: 2 }, // line 1953
    { label: "KM", on: 1, off: 1, fnd: null, total: 2 }, // line 1954
    { label: "TO", on: 1, off: 1, fnd: null, total: 2 }, // line 1956
    { label: "PSO", on: 3, off: 0, fnd: null, total: 3 }, // line 1958
    { label: "TS", on: 3, off: 0, fnd: null, total: 3 }, // line 1960
    { label: "RBDO", on: 1, off: 3, fnd: null, total: 4 }, // line 1962
    { label: "GA", on: 6, off: 2, fnd: null, total: 8 }, // line 1964
   ] },
  objective: { // table caption at main.tex line 1982
   title: "Objective function", towersOnly: true, rows: [
    { label: "Displacement", on: 1, off: 0, fnd: null, total: 1 }, // line 1988
    { label: "Reliability", on: 1, off: 0, fnd: null, total: 1 }, // line 1990
    { label: "Volume", on: 0, off: 1, fnd: null, total: 1 }, // line 1992
    { label: "Compliance", on: 1, off: 1, fnd: null, total: 2 }, // line 1994
    { label: "Cost", on: 6, off: 1, fnd: null, total: 7 }, // line 1996
    { label: "Mass", on: 7, off: 6, fnd: null, total: 13 }, // line 1997
   ] },
  designVars: { // table caption at main.tex line 2015
   title: "Design variables (tubular steel)", towersOnly: true, rows: [
    { label: "Section Thickness", on: 2, off: 6, fnd: null, total: 8 }, // line 2020
    { label: "Top/bottom Tower Thickness", on: 7, off: 1, fnd: null, total: 8 }, // line 2022
    { label: "Top/bottom Tower Diameter", on: 6, off: 7, fnd: null, total: 13 }, // line 2024
   ] },
  constraints: { // table caption at main.tex line 2044
   title: "Design constraints", towersOnly: false, rows: [
    { label: "Symmetry Planes", on: 1, off: 0, fnd: 5, total: 6 }, // line 2049
    { label: "Maximum Original Mass/Volume", on: 1, off: 1, fnd: 5, total: 7 }, // line 2051
    { label: "Minimum Fatigue Life", on: 7, off: 3, fnd: 1, total: 11 }, // line 2053
    { label: "Minimum Buckling Load Multiplier", on: 9, off: 7, fnd: 1, total: 17 }, // line 2055
    { label: "Maximum Deflection", on: 9, off: 5, fnd: 3, total: 17 }, // line 2057
    { label: "Frequency Limits", on: 11, off: 7, fnd: 2, total: 20 }, // line 2059
    { label: "Maximum Stress", on: 11, off: 8, fnd: 3, total: 22 }, // line 2061
    { label: "Geometry Limits", on: 14, off: 9, fnd: 3, total: 26 }, // line 2063
   ] },
  analysis: { // table caption at main.tex line 2095
   title: "Analysis type", towersOnly: false, rows: [
    { label: "Stress Analysis", sub: "Original Geometry", on: 0, off: 1, fnd: 6, total: 7 }, // line 2102
    { label: "Deflection Analysis", sub: "Original Geometry", on: 0, off: 1, fnd: 6, total: 7 }, // line 2103
    { label: "Modal Analysis", sub: "Original Geometry", on: 5, off: 2, fnd: 6, total: 13 }, // line 2104
    { label: "Buckling Analysis", sub: "Original Geometry", on: 1, off: 1, fnd: 2, total: 4 }, // line 2105
    { label: "Fatigue Analysis", sub: "Original Geometry", on: 0, off: 0, fnd: 2, total: 2 }, // line 2106
    { label: "Stress Analysis", sub: "Optimized Geometry", on: 4, off: 6, fnd: 6, total: 16 }, // line 2110
    { label: "Deflection Analysis", sub: "Optimized Geometry", on: 4, off: 3, fnd: 4, total: 11 }, // line 2111
    { label: "Modal Analysis", sub: "Optimized Geometry", on: 8, off: 5, fnd: 6, total: 19 }, // line 2112
    { label: "Buckling Analysis", sub: "Optimized Geometry", on: 5, off: 5, fnd: 2, total: 12 }, // line 2113
    { label: "Fatigue Analysis", sub: "Optimized Geometry", on: 4, off: 3, fnd: 3, total: 10 }, // line 2114
   ] },
 },
 // Group sizes: main.tex line 1726 (15 onshore towers, 10 offshore towers, 7 offshore foundations)
 groups: { on: 15, off: 10, fnd: 7 },
 market: {
  // Global offshore wind capacity (GW)
  offshore: [
   { year: 2022, gw: 59.009, source: "DOE (2023), installed (59009 MW)" },        // line 1449
   { year: 2028, gw: 182, source: "DOE (2023), projected (more than 182 GW)" },  // line 1513
  ],
  offshore2032: [
   { year: 2032, gw: 379.5, source: "BloombergNEF forecast" },                    // line 1530
   { year: 2032, gw: 394.4, source: "4C Offshore forecast" },                     // line 1530
  ],
  // Floating offshore wind capacity (GW)
  floatingDOE: [
   { year: 2028, gw: 7.957, source: "DOE (2023), announced (7957 MW)" },           // line 1513
   { year: 2030, gw: 39.385, source: "DOE (2023), announced (39385 MW)" },         // line 1513
  ],
  floatingLongTerm: [
   { year: 2030, gw: 10, source: "Long-term projections (10 GW by 2030)" },       // line 1534
   { year: 2050, gw: 300, source: "Long-term projections (300 GW by 2050)" },     // line 1534
  ],
 },
 upscaling: {
  // Tower share at 5 MW and 20 MW (Ashuri et al., 2016)
  ratings: ["5 MW", "20 MW"],
  towerMassShare: [55.4, 70.6],  // line 1600
  towerCostShare: [7.0, 15.6],   // line 1620
  bladeCostShare: [7.7, 10.7],   // line 1620
 },

};
