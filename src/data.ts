export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'Villa' | 'Flat' | 'Townhouse' | 'Land';
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  isFeatured?: boolean;
  isNew?: boolean;
  coordinates: { x: number; y: number }; // Percentage coordinate on map zoom canvas
  agentName: string;
  agentPhone: string;
}

export interface Tour {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  date: string; // Tomorrow, Oct 24 • 10:00 AM
  type: 'Virtual' | 'In-person';
  agentName: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface NeighborhoodStats {
  rentPerSqFt: string; // e.g. "₹12.5k"
  majorParks: string; // e.g. "4+"
  schools: string; // e.g. "Top Tier"
  airportTime: string; // e.g. "15 min"
}

export interface School {
  name: string;
  grade: string; // A+, A
  board: string; // CBSE Board, etc
  grades: string; // Grades K-12
}

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: '1248 Skyline Boulevard',
    location: 'West End, New York',
    price: 4250000,
    type: 'Villa',
    beds: 4,
    baths: 4.5,
    sqft: 5200,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArVUM5o_d-Y9AGqvmb5ZVIS6_y0p7mszqI7pcxpAFdn_CD7_AArh0MDvCofJCpKKuldrRFM4jZeMR9_U0M0-nmJdIL17Tgqn9WxJJAGVI0bdMNyveoz1PNSWH9S0-dJKYZfk3XNqbN-q7SMQqMZBKRxXZN5FIWMEH6OerfcQ3686lbswWs2CSzO5YJAfUp8J2y0q0kUAlvuMHlU4gruvW2v5E__tgAkTDtApg25pHIVDyqZeXMzaUrbbbRN4Kki_ZXJ0XIVdj0RhO5',
    isFeatured: true,
    isNew: true,
    coordinates: { x: 35, y: 42 },
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  },
  {
    id: 'prop-2',
    title: 'Penthouse 4A, Marina Bay Towers',
    location: 'Marina Bay, New York',
    price: 2850000,
    type: 'Flat',
    beds: 3,
    baths: 3,
    sqft: 3100,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAT9FFXtfnNh5E2gkdUXL7rtLoFtKEV_FmdPRgjzjidmPaEGLa71UcotIOrm8t_KOX7FohObnsHrHCu67QhcVENDBaBSm_mib83q2YWWoZQjL1a2SgbIbCpQhxOuuU_3MWDKXFhxpHdCqlYLFyseeoHKjTY6wDs-2rtDZn1etnLAWUrT9xIIoXUooP4bu-ip9NzR3PDc8XFHMoSbqc9Vi74HYf9hJe3x2wopraffSNqOztQd1_DeiFdE2sOeAKHKQXus-d9pMeQF1ER',
    isNew: true,
    coordinates: { x: 62, y: 31 },
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  },
  {
    id: 'prop-3',
    title: '88 Heritage Lane',
    location: 'Downtown Core, New York',
    price: 1950000,
    type: 'Townhouse',
    beds: 2,
    baths: 2.5,
    sqft: 2400,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlsScAWVT1ad9vd7Zl3--goRcKeYBi6waU3jzjvPbCG1v6dADMzJHICuOLcx5OfykrhkwJ8FvPHsJ8lPLqbq-RzDHAmjBXuEFEF_uP92mt561u0YDfsceMzv7qntHAJlWwCzm2ND-B5sYuVF_xDD1cMvp5nklB5ssYpXMmvNAupVvRRT7ot6cLzKYfmokegnj6_jG2gFsMGrwIfu0G6oRxVZMVhg2ymUJuFm71UaWc8KzjqAzxCtP0gN2cohjbqB0fefhJz5p7EVWa',
    coordinates: { x: 48, y: 58 },
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  },
  {
    id: 'prop-4',
    title: '200 Financial Ave, Apt 12B',
    location: 'Financial District, New York',
    price: 3100000,
    type: 'Flat',
    beds: 3,
    baths: 3,
    sqft: 3800,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh4r4s1jva_elZjpKzrxAtFG7lIwTfnapVH_HqiTEy-C9Bg9sT6RQZJ2ycgwCPb28vvzLwlm4nYpRQMR7JDELIA086n24IsdPH4oKRgleVxwyjzQnLt1Yf7KZ8c_ErmUc_XldWepV-jBrmU-KGd49UxBOI2cGad-CecAVg5Cl4dw1pkIq4PX-_6F_BEL6QPuaxhIPvKa9tR6cw_OY7jaz436pPWwg1AGFazAaymCq7VeD3xfbxxdSfpneWhS3Ok4J6rIldakQpwvaQ',
    coordinates: { x: 50, y: 15 },
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  },
  {
    id: 'prop-5',
    title: '1240 Bel Air Road',
    location: 'West End Estates, Los Angeles',
    price: 4250000,
    type: 'Villa',
    beds: 4,
    baths: 5,
    sqft: 4500,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwPhcp6mDKN6hK8xGPid079ATjjNxhMPZYX75NVWz1vt7paOPN1VpZ3TPKPN8BKmm_URUmOEhBx5WOQAOfh7OUyVeQB9C9YN3iQ9bujpNeOvE5ghg5tG8rWqZ__V9z-zogp8NBtE9RunqyHVZTno-9SVN8g_kU2Z2Y1cHF6oAM6j52I51jUXMa81CsemRD_jyIQhdZxPuyhE3MBXKqY5KJ43cg9hVf_63QrJzOePae6-wIEvY5Qnb43Fl17hpZK88rgGZsOk0z701',
    isNew: true,
    coordinates: { x: 21, y: 72 },
    agentName: 'Sarah Jenkins',
    agentPhone: '+1 (555) 123-4567'
  },
  {
    id: 'prop-6',
    title: '88 West End Ave, Apt 14B',
    location: 'West End Estates, New York',
    price: 2895000,
    type: 'Flat',
    beds: 3,
    baths: 3.5,
    sqft: 2200,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA37hXqMQiv8K8a2O7IiNBaD39GwxG-74vqrwTNb48YhVwpjPw3F3FRfTN_ZDybNGMwFcSz4ELP7d6i4KeW41C8xB0nscIUeqFPaaqtAid8AQQR2EyUGeRRdZf6Y5bfyawc9Tfo9BiIPu2pYMGFgCbvBWHXnqzVjskdESku5uBvkjYGMsIGyHxJUqDppSaNiAHDXQkWHuY8Gt3-qCOm3bMXmXuXcJ234U71zXYX-bFxfcg6CT78hlUFzMj2J5lONGV0qTnv4QANn78i',
    coordinates: { x: 74, y: 47 },
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  },
  {
    id: 'prop-7',
    title: 'The Jaipur Heritage Villa',
    location: 'Malviya Nagar, Jaipur',
    price: 1850000,
    type: 'Villa',
    beds: 4,
    baths: 5,
    sqft: 4100,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2WeU_lKrB1Fd21M2hpCQTcawY6Z0fyXqI5HSPsufWl-E0v-oC9vddNT3osUeL_3O6RGAysFTLm_D7PUUDCjNH4dY9_0ajg3EnHIdywp68EkRx4KXqywtbmTcnLgxcTHwcYI8nqJPrfZYCTcuf6SXAUjsWtZwfnWYZbs9DOF_2Crvmm3ARHM1cqWj5Pb9XBBM5UEYho24PQ29oeNz8PwqvKHrqC8DZfwDq3dtRFE8EjTqFcGowlRDwOQuBZ9ArSRhrGlMw3J_6QjrG',
    coordinates: { x: 52, y: 48 },
    isFeatured: true,
    isNew: true,
    agentName: 'Vikram Sharma',
    agentPhone: '+1 (555) 987-6543'
  }
];

export const INITIAL_TOURS: Tour[] = [
  {
    id: 'tour-1',
    propertyId: 'prop-5',
    propertyTitle: '1240 Bel Air Road',
    propertyImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJgoUh69a1h6u7sK9WMZi6MqPEwhoMiXDJYvDvdE5RuS_wUZIUP54_Fup_jEfh5NPEVl8yJA_7tRiBg7FkyE6kZPmgcAah9p_ldB4yWVaugNGBObMX40iTVDv_05LUl8ikCgjcLvbKTahghUmhCYe4lKjpQ92QA7nwMel8NalOUeMtiWVZM0xoVZrwH-1ad1IZLlPiRO3WCElblbQQqX8w20CWojkeFpSPsWLWMTNnsnUrCFfGIM6KaaUMdQjz3PKtvtPYobm7Dki6',
    date: 'Tomorrow, Oct 24 • 10:00 AM',
    type: 'Virtual',
    agentName: 'Sarah Jenkins',
    status: 'Upcoming'
  }
];

export const NEIGHBORHOOD_GUIDE = {
  name: 'Malviya Nagar',
  city: 'Jaipur',
  state: 'Rajasthan',
  description: 'A vibrant enclave blending modern residential comfort with lush green spaces and premier lifestyle amenities.',
  stats: {
    rentPerSqFt: '₹12.5k',
    majorParks: '4+',
    schools: 'Top Tier',
    airportTime: '15 min'
  },
  narrativeTitle: 'The Malviya Nagar Lifestyle',
  narrativeText1: 'Characterized by its wide, tree-lined avenues and meticulously planned sectors, Malviya Nagar represents the pinnacle of residential living in South Jaipur. The neighborhood seamlessly integrates tranquil domestic life with cosmopolitan convenience.',
  narrativeText2: 'Residents enjoy immediate access to premium shopping destinations, expansive recreational parks like Smriti Van, and a thriving culinary scene that lines the bustling JLN Marg corridor. It\'s a sanctuary for families seeking security, space, and a strong sense of community without sacrificing urban connectivity.',
  kulish_image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2WeU_lKrB1Fd21M2hpCQTcawY6Z0fyXqI5HSPsufWl-E0v-oC9vddNT3osUeL_3O6RGAysFTLm_D7PUUDCjNH4dY9_0ajg3EnHIdywp68EkRx4KXqywtbmTcnLgxcTHwcYI8nqJPrfZYCTcuf6SXAUjsWtZwfnWYZbs9DOF_2Crvmm3ARHM1cqWj5Pb9XBBM5UEYho24PQ29oeNz8PwqvKHrqC8DZfwDq3dtRFE8EjTqFcGowlRDwOQuBZ9ArSRhrGlMw3J_6QjrG',
  retail_image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc3QBk7JCjyGobiPJESusN2znXsTPdioioJrypEbaZ4Dqbb0YS3xNC4v3GC-rGgPJDK3uE1hEKSMXY_sEbFbPQVYuWVQ5_xUOFMzwuvjLJAM0R7gI4dTypVjKDVIGU2IjUFaoGe_bLTPgalRctdzh3jjGfdBa5DDRI5syS9115E9wrR6nC0_2bqMN8mLDkPKPf6idD3yy8GSMHSYWnnqlYpqwatWlXjZmKVtk9vSE9J0G9d-jUgncttM2XJ5Vqthxu6K_lW3p4rlwd',
  map_image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_h-w6MOT4vAIUcSZn4RqGQt5ZBaJ-uzIQmZbeGQ6lyES7PuAE7fsTs57g8ESxaUX_M_t27rQ1h0uEGvHqFBsfR6GPUiigUBn_9HAJgpNvHuYy7Dk1VVg9BWsF88vNSXxpfw4zw01t4_X7BqtjrWTE7Ayu7CGoV2Jkkdr5SvrMscjKjyZ7DGF9hYgZmMNO373b3dmYPzeX7MsJ6f04rkDxQDS3KNmZmZzog4S-7Kac5mpA3lVHw3FtThmrBy3bEhXKw_pWQW6ldEFG',
  schools: [
    { name: "St. Anselm's Pink City", grade: 'A+', board: 'CBSE Board', grades: 'Grades K-12' },
    { name: 'Malviya Convent School', grade: 'A', board: 'ICSE Board', grades: 'Grades K-10' },
    { name: 'Seedling Public School', grade: 'A', board: 'CBSE Board', grades: 'Grades PreK-12' }
  ]
};
