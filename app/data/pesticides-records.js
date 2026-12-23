// Sample OCR register records for the pesticides-mvp prototype
const base = [
  {
    "ref": "PPP-409-28G",
    "name": "Pesticides Ltd",
    "loc": "Highfield Farm",
    "town": "Perth",
    "pc": "PH1 1FT",
    "region": "England",
    "contact": "John Smith",
    "email": "John.Smith@pesticides.example",
    "activity": "User of pesticides",
    "sectors": [
      "Agriculture",
      "Horticulture"
    ],
    "qty": "1 to 49",
    "renewal": "2024-03-14",
    "value": 120.5
  },
  {
    "ref": "PPP-512-07A",
    "name": "Green Acres Ltd",
    "loc": "Meadow Lane",
    "town": "Leeds",
    "pc": "LS1 4AP",
    "region": "England",
    "contact": "Amy Jones",
    "email": "amy.jones@greenacres.example",
    "activity": "Seller of PPPs",
    "sectors": [
      "Agriculture"
    ],
    "qty": "500 to 1999",
    "renewal": "2023-11-02",
    "value": 840
  },
  {
    "ref": "PPP-233-91C",
    "name": "Glen Crop Care",
    "loc": "Glen Road",
    "town": "Inverness",
    "pc": "IV2 3AB",
    "region": "Scotland",
    "contact": "Callum Reid",
    "email": "callum.reid@glencrop.example",
    "activity": "User of pesticides",
    "sectors": [
      "Forestry",
      "Conservation and environment"
    ],
    "qty": "50 to 99",
    "renewal": "2024-06-21",
    "value": 75
  },
  {
    "ref": "PPP-871-15B",
    "name": "Dyfi Growers",
    "loc": "Station Yard",
    "town": "Machynlleth",
    "pc": "SY20 8DR",
    "region": "Wales",
    "contact": "Rhian Evans",
    "email": "rhian@dyfigrowers.example",
    "activity": "User of pesticides",
    "sectors": [
      "Horticulture"
    ],
    "qty": "1 to 49",
    "renewal": "2022-09-30",
    "value": 30.25
  },
  {
    "ref": "PPP-640-44D",
    "name": "Ulster Amenity Services",
    "loc": "Lagan Park",
    "town": "Belfast",
    "pc": "BT1 5GS",
    "region": "Northern Ireland",
    "contact": "Sean Murphy",
    "email": "sean.murphy@ulsteramenity.example",
    "activity": "User of pesticides",
    "sectors": [
      "Amenity"
    ],
    "qty": "2000 to 3999",
    "renewal": "2024-01-18",
    "value": 1500
  },
  {
    "ref": "PPP-318-62E",
    "name": "Fenland Supplies",
    "loc": "Dock Road",
    "town": "Boston",
    "pc": "PE21 8EG",
    "region": "England",
    "contact": "Priya Patel",
    "email": "priya.patel@fenland.example",
    "activity": "Seller of PPPs",
    "sectors": [
      "Agriculture",
      "Horticulture"
    ],
    "qty": "4000 or more",
    "renewal": "2025-02-05",
    "value": 5200
  },
  {
    "ref": "PPP-905-30F",
    "name": "Woodland Trust Works",
    "loc": "Forest Lodge",
    "town": "Keswick",
    "pc": "CA12 5DD",
    "region": "England",
    "contact": "Tom Clarke",
    "email": "tom.clarke@woodworks.example",
    "activity": "User of pesticides",
    "sectors": [
      "Forestry",
      "Conservation and environment"
    ],
    "qty": "50 to 99",
    "renewal": "2023-07-12",
    "value": 95
  },
  {
    "ref": "PPP-127-58H",
    "name": "Highland Seeds",
    "loc": "Strath Farm",
    "town": "Dingwall",
    "pc": "IV15 9QR",
    "region": "Scotland",
    "contact": "Fiona MacLeod",
    "email": "fiona@highlandseeds.example",
    "activity": "Seller of PPPs",
    "sectors": [
      "Agriculture"
    ],
    "qty": "2000 to 3999",
    "renewal": "2024-10-09",
    "value": 2100
  },
  {
    "ref": "PPP-466-73J",
    "name": "Cardiff Turf Care",
    "loc": "Park View",
    "town": "Cardiff",
    "pc": "CF10 1AA",
    "region": "Wales",
    "contact": "Owen Davies",
    "email": "owen.davies@turfcare.example",
    "activity": "User of pesticides",
    "sectors": [
      "Amenity"
    ],
    "qty": "500 to 1999",
    "renewal": "2025-04-27",
    "value": 640
  },
  {
    "ref": "PPP-782-19K",
    "name": "Orchard Bros",
    "loc": "Cider Lane",
    "town": "Hereford",
    "pc": "HR1 2AB",
    "region": "England",
    "contact": "Sam Taylor",
    "email": "sam.taylor@orchardbros.example",
    "activity": "User of pesticides",
    "sectors": [
      "Horticulture",
      "Agriculture"
    ],
    "qty": "4000 or more",
    "renewal": "2022-12-15",
    "value": 4300.8
  }
]

const thirdParties = [
  { name: 'Sprayers R us', address: ['Unit 1 Chemical Close', 'Industrial Estate', 'AB1 3AB', 'England'], contact: 'Bob Jones', phone: '07123456789', email: 'bob@sprayersrus.co.uk' },
  { name: 'Crop Protect Storage', address: ['4 Barn Way', 'Trading Park', 'CD2 4EF', 'England'], contact: 'Jane Hill', phone: '07234567890', email: 'jane@cropprotect.example' }
]

const quantities = { '1 to 49': '1 to 29 Kgs/litres', '50 to 99': '30 to 59 Kgs/litres', '500 to 1999': '500 to 1999 Kgs/litres', '2000 to 3999': '2000 to 3999 Kgs/litres', '4000 or more': '4000 Kgs/litres or more' }

const records = base.map((r, i) => {
  const tp = thirdParties[i % 2]
  const horticulture = r.sectors.includes('Horticulture')
  const agriculture = r.sectors.includes('Agriculture')
  const thirdParty = i % 3 !== 2
  const phone = '01234 5678' + String(10 + i)
  return {
    ref: r.ref,
    sections: [
      { title: 'Business details', rows: [
        ['Contact telephone', [phone]],
        ['Contact email', [r.email]],
        ['Contact role', [i % 2 ? 'Operations manager' : 'Head of PPPs']],
        ['Contact name', [r.contact]],
        ['Business PPP activities', [r.activity === 'Seller of PPPs' ? 'Selling PPPs' : 'Using PPPs as part of your work']],
        ['Business name', [r.name]],
        ['Main address', [r.loc, r.town, r.pc, r.region]]
      ] },
      { title: 'PPP activity details', rows: [
        ['Quantity of PPPs or adjuvants used in the last year', [quantities[r.qty]]],
        ['PPP store location', thirdParty ? [tp.contact, tp.name, tp.phone, tp.email] : [r.name]],
        ['Where are PPPs stored?', [thirdParty ? 'By a third party on our behalf' : 'On our premises']],
        ['Assurance schemes', i % 2 ? ['Red Tractor'] : ['Red Tractor', 'Soil Association Organic']],
        ['Horticulture sectors', horticulture ? ['Edible protected crops'] : ['None']],
        ['Agriculture sectors', agriculture ? ['Outdoor vegetable', 'Grassland or fodder'] : ['None']],
        ['Main sectors of work', r.sectors]
      ] },
      { title: 'Third party details', rows: thirdParty ? [
        ['Third party', [tp.name, ...tp.address]],
        ['Who applies PPPs?', ['Another organisation applies PPPs on our behalf']]
      ] : [
        ['Who applies PPPs?', ['We apply PPPs ourselves']]
      ] }
    ]
  }
})

module.exports = { records }
