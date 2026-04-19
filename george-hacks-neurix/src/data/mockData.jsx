export const LIMITS = { red: 3, yellow: 5, green: 4 };

export const WAREHOUSES = [
  {
    id: "w1",
    name: "Central High School Stadium",
    distance: "1.2 miles",
    inventory: {
      red: [
        { id: "r1", name: "Whole Chicken (1 Unit)", stock: 45, type: "protein" },
        { id: "r2", name: "Eggs (6-pack)", stock: 120, type: "protein" },
        { id: "r3", name: "Canned Tuna (3 cans)", stock: 80, type: "protein" }
      ],
      yellow: [
        { id: "y1", name: "Rice (1kg bag)", stock: 200, type: "carbs" },
        { id: "y2", name: "Whole Wheat Bread (1 Loaf)", stock: 150, type: "carbs" },
        { id: "y3", name: "Pasta (1 box)", stock: 300, type: "carbs" }
      ],
      green: [
        { id: "g1", name: "Apples (4 pack)", stock: 180, type: "fiber" },
        { id: "g2", name: "Spinach (1 Bunch)", stock: 90, type: "fiber" },
        { id: "g3", name: "Carrots (1kg bag)", stock: 150, type: "fiber" }
      ]
    }
  },
  // Add 2 more warehouses with less red stock so we can sort them...
  { id: "w2", name: "Community Center A", distance: "2.5 miles", inventory: { red: [{id: 'r1', stock: 10, name: 'Eggs'}], yellow: [], green: [] } },
  { id: "w3", name: "Downtown Armory", distance: "4.0 miles", inventory: { red: [{id: 'r1', stock: 5, name: 'Chicken'}], yellow: [], green: [] } }
];