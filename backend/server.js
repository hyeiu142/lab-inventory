// Copyright 2026 Lab Inventory Contributors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// In-memory inventory data
let inventory = [
  {
    id: 1,
    name: 'Olympus CX23 Microscope',
    category: 'Microscopes',
    location: 'Lab A - Shelf 1',
    status: 'Available',
  },
  {
    id: 2,
    name: 'Leica DM500 Microscope',
    category: 'Microscopes',
    location: 'Lab A - Shelf 2',
    status: 'In Use',
  },
  {
    id: 3,
    name: 'Tektronix TBS1052B Oscilloscope',
    category: 'Oscilloscopes',
    location: 'Lab B - Bench 3',
    status: 'Available',
  },
  {
    id: 4,
    name: 'Rigol DS1054Z Oscilloscope',
    category: 'Oscilloscopes',
    location: 'Lab B - Bench 1',
    status: 'Under Repair',
  },
  {
    id: 5,
    name: 'Mettler Toledo Analytical Balance',
    category: 'Balances',
    location: 'Lab C - Counter 2',
    status: 'Available',
  },
  {
    id: 6,
    name: 'Thermo Scientific Centrifuge',
    category: 'Centrifuges',
    location: 'Lab A - Station 4',
    status: 'In Use',
  },
  {
    id: 7,
    name: 'Agilent 34461A Multimeter',
    category: 'Multimeters',
    location: 'Lab B - Bench 2',
    status: 'Available',
  },
  {
    id: 8,
    name: 'Barnstead Hotplate Stirrer',
    category: 'Hotplates',
    location: 'Lab C - Counter 1',
    status: 'Under Repair',
  },
  {
    id: 9,
    name: 'Bio-Rad PCR Thermal Cycler',
    category: 'PCR Equipment',
    location: 'Lab D - Station 1',
    status: 'Available',
  },
  {
    id: 10,
    name: 'Shimadzu UV-1900 Spectrophotometer',
    category: 'Spectrophotometers',
    location: 'Lab D - Station 2',
    status: 'In Use',
  },
];

let nextId = inventory.length + 1;

// GET all items (with optional search/filter)
app.get('/api/inventory', (req, res) => {
  const { search, status, location } = req.query;
  let results = [...inventory];

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q)
    );
  }

  if (status) {
    results = results.filter(
      (item) => item.status.toLowerCase() === status.toLowerCase()
    );
  }

  if (location) {
    results = results.filter((item) =>
      item.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  res.json(results);
});

// GET single item
app.get('/api/inventory/:id', (req, res) => {
  const item = inventory.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// POST create new item
app.post('/api/inventory', (req, res) => {
  const { name, category, location, status } = req.body;

  if (!name || !category || !location || !status) {
    return res.status(400).json({ error: 'All fields are required: name, category, location, status' });
  }

  const validStatuses = ['Available', 'In Use', 'Under Repair'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  const newItem = { id: nextId++, name, category, location, status };
  inventory.push(newItem);
  res.status(201).json(newItem);
});

// PUT update item
app.put('/api/inventory/:id', (req, res) => {
  const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  const { name, category, location, status } = req.body;
  const validStatuses = ['Available', 'In Use', 'Under Repair'];

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  inventory[index] = {
    ...inventory[index],
    ...(name && { name }),
    ...(category && { category }),
    ...(location && { location }),
    ...(status && { status }),
  };

  res.json(inventory[index]);
});

// DELETE item
app.delete('/api/inventory/:id', (req, res) => {
  const index = inventory.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Item not found' });

  const deleted = inventory.splice(index, 1)[0];
  res.json({ message: 'Item deleted', item: deleted });
});

// GET stats
app.get('/api/stats', (req, res) => {
  const stats = {
    total: inventory.length,
    available: inventory.filter((i) => i.status === 'Available').length,
    inUse: inventory.filter((i) => i.status === 'In Use').length,
    underRepair: inventory.filter((i) => i.status === 'Under Repair').length,
  };
  res.json(stats);
});

app.listen(PORT, () => {
  console.log(`Lab Inventory API server running on http://localhost:${PORT}`);
});
