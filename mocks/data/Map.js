export const getOrganizations = () => [
  {
    id: "org-1",
    name: "LMIS",
    locations: [
      {
        id: "loc-1a",
        name: "Head Office. Stadium Area",
        lat: 9.0143,
        lng: 38.7574,
        isPrimary: true,
        details: {
          description: "Main administration and operations center",
          contact: { name: "Sam Bek", phone: "+251911000000" },
        },
      },
      {
        id: "loc-1b",
        name: "Akaki Distribution Hub",
        lat: 9.0141,
        lng: 38.7071,
        isPrimary: false,
        details: {
          description: "Primary warehouse and dispatch center",
          contact: null,
        },
      },
      {
        id: "loc-1c",
        name: "Wesen Service Yard",
        lat: 9.0245,
        lng: 38.7278,
        isPrimary: false,
        details: {
          description:
            "Outdoor vehicle maintenance yard. Restricted after 10pm",
          contact: null,
        },
      },
      {
        id: "loc-1d",
        name: "Kality Office Complex",
        lat: 9.0348,
        lng: 38.7475,
        isPrimary: false,
        details: {
          description: "Secondary office complex with 3 buildings",
          contact: { name: "Abebe Kebede", phone: "0000000000000" },
        },
      },
      {
        id: "loc-1e",
        name: "Bole Training Center",
        lat: 9.028,
        lng: 38.7995,
        isPrimary: false,
        details: {
          description: "Training and development facility",
          contact: { name: "Kebede Lemma", phone: "0000000000000" },
        },
      },
      {
        id: "loc-1f",
        name: "Gulele Outreach Point",
        lat: 9.0372,
        lng: 38.7616,
        isPrimary: false,
        details: {
          description: "Community outreach and field operations base",
          contact: { name: "Lemma Mekonnen", phone: "0000000000000" },
        },
      },
      {
        id: "loc-1g",
        name: "Arada Regional Office",
        lat: 9.044,
        lng: 38.777,
        isPrimary: false,
        details: {
          description: "Regional administrative office",
          contact: { name: "Mekdes Solomon", phone: "0000000000000" },
        },
      },
      {
        id: "loc-1h",
        name: "Nifas Silk Lafto Clinic",
        lat: 9.055,
        lng: 38.788,
        isPrimary: false,
        details: {
          description: "Mobile health clinic serving local community",
          contact: { name: "Tigist Assefa", phone: "0000000000000" },
        },
      },
    ],
  },
];
