const bcrypt = require('bcryptjs');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

const getStatus = (lastDonationDate) => {
  if (!lastDonationDate) return 'available';
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
  return new Date(lastDonationDate) > ninetyDaysAgo ? 'unavailable' : 'available';
};

const seedDatabase = async (User) => {
  const existingCount = await User.countDocuments();
  if (existingCount > 0) {
    console.log('📦 Database already has data, skipping seed.');
    return;
  }

  console.log('🌱 Seeding database...');

  const defaultPass = await hashPassword('password123');
  const adminPass = await hashPassword('admin123');

  // Admin
  await User.create({
    name: 'Admin HemoLink',
    email: 'admin@hemolink.com',
    password: adminPass,
    phone: '9000000001',
    role: 'admin',
    city: 'Nagpur',
  });

  // Blood Banks - 10 in Nagpur
  const nagpurBanks = [
    { name: 'Red Cross Blood Bank Nagpur', email: 'redcross.ngp@hemolink.com', phone: '9823451001', bloodStock: { 'A+': 15, 'A-': 5, 'B+': 20, 'B-': 3, 'AB+': 8, 'AB-': 2, 'O+': 18, 'O-': 6 } },
    { name: 'City Blood Centre Nagpur', email: 'cityblood.ngp@hemolink.com', phone: '9823451002', bloodStock: { 'A+': 10, 'A-': 4, 'B+': 12, 'B-': 2, 'AB+': 5, 'AB-': 1, 'O+': 14, 'O-': 4 } },
    { name: 'Lifeline Blood Bank Nagpur', email: 'lifeline.ngp@hemolink.com', phone: '9823451003', bloodStock: { 'A+': 8, 'A-': 3, 'B+': 9, 'B-': 1, 'AB+': 4, 'AB-': 2, 'O+': 11, 'O-': 3 } },
    { name: 'Nagpur Medical Blood Centre', email: 'nmc.ngp@hemolink.com', phone: '9823451004', bloodStock: { 'A+': 20, 'A-': 7, 'B+': 15, 'B-': 4, 'AB+': 9, 'AB-': 3, 'O+': 22, 'O-': 8 } },
    { name: 'Orange City Blood Bank', email: 'orangecity.ngp@hemolink.com', phone: '9823451005', bloodStock: { 'A+': 12, 'A-': 4, 'B+': 14, 'B-': 2, 'AB+': 6, 'AB-': 1, 'O+': 16, 'O-': 5 } },
    { name: 'Vidarbha Blood Services', email: 'vidarbha.ngp@hemolink.com', phone: '9823451006', bloodStock: { 'A+': 6, 'A-': 2, 'B+': 8, 'B-': 1, 'AB+': 3, 'AB-': 0, 'O+': 9, 'O-': 2 } },
    { name: 'Apollo Blood Bank Nagpur', email: 'apollo.ngp@hemolink.com', phone: '9823451007', bloodStock: { 'A+': 18, 'A-': 6, 'B+': 16, 'B-': 5, 'AB+': 10, 'AB-': 4, 'O+': 20, 'O-': 7 } },
    { name: 'AIIMS Nagpur Blood Centre', email: 'aiims.ngp@hemolink.com', phone: '9823451008', bloodStock: { 'A+': 25, 'A-': 9, 'B+': 22, 'B-': 6, 'AB+': 12, 'AB-': 5, 'O+': 28, 'O-': 10 } },
    { name: 'Wockhardt Blood Bank Nagpur', email: 'wockhardt.ngp@hemolink.com', phone: '9823451009', bloodStock: { 'A+': 11, 'A-': 4, 'B+': 13, 'B-': 2, 'AB+': 7, 'AB-': 1, 'O+': 15, 'O-': 4 } },
    { name: 'Central India Blood Bank', email: 'central.ngp@hemolink.com', phone: '9823451010', bloodStock: { 'A+': 9, 'A-': 3, 'B+': 10, 'B-': 1, 'AB+': 5, 'AB-': 2, 'O+': 12, 'O-': 3 } },
  ];

  // Blood Banks - 20 from other cities
  const otherBanks = [
    { name: 'Mumbai Central Blood Bank', email: 'central.mum@hemolink.com', phone: '9823451011', city: 'Mumbai', bloodStock: { 'A+': 30, 'A-': 10, 'B+': 25, 'B-': 8, 'AB+': 14, 'AB-': 6, 'O+': 35, 'O-': 12 } },
    { name: 'KEM Hospital Blood Bank', email: 'kem.mum@hemolink.com', phone: '9823451012', city: 'Mumbai', bloodStock: { 'A+': 22, 'A-': 8, 'B+': 18, 'B-': 5, 'AB+': 11, 'AB-': 4, 'O+': 26, 'O-': 9 } },
    { name: 'Pune Blood Centre', email: 'centre.pune@hemolink.com', phone: '9823451013', city: 'Pune', bloodStock: { 'A+': 16, 'A-': 5, 'B+': 14, 'B-': 3, 'AB+': 8, 'AB-': 2, 'O+': 19, 'O-': 6 } },
    { name: 'Sahyadri Blood Bank Pune', email: 'sahyadri.pune@hemolink.com', phone: '9823451014', city: 'Pune', bloodStock: { 'A+': 13, 'A-': 4, 'B+': 11, 'B-': 2, 'AB+': 7, 'AB-': 2, 'O+': 16, 'O-': 5 } },
    { name: 'AIIMS Delhi Blood Centre', email: 'aiims.del@hemolink.com', phone: '9823451015', city: 'Delhi', bloodStock: { 'A+': 40, 'A-': 14, 'B+': 35, 'B-': 10, 'AB+': 18, 'AB-': 8, 'O+': 45, 'O-': 16 } },
    { name: 'Safdarjung Blood Bank', email: 'safdarjung.del@hemolink.com', phone: '9823451016', city: 'Delhi', bloodStock: { 'A+': 28, 'A-': 9, 'B+': 24, 'B-': 7, 'AB+': 14, 'AB-': 5, 'O+': 32, 'O-': 11 } },
    { name: 'Hyderabad Blood Services', email: 'hbs.hyd@hemolink.com', phone: '9823451017', city: 'Hyderabad', bloodStock: { 'A+': 19, 'A-': 6, 'B+': 17, 'B-': 4, 'AB+': 9, 'AB-': 3, 'O+': 22, 'O-': 7 } },
    { name: 'Nizam Blood Bank', email: 'nizam.hyd@hemolink.com', phone: '9823451018', city: 'Hyderabad', bloodStock: { 'A+': 15, 'A-': 5, 'B+': 13, 'B-': 3, 'AB+': 7, 'AB-': 2, 'O+': 18, 'O-': 6 } },
    { name: 'Chennai Blood Centre', email: 'cbc.che@hemolink.com', phone: '9823451019', city: 'Chennai', bloodStock: { 'A+': 21, 'A-': 7, 'B+': 19, 'B-': 5, 'AB+': 11, 'AB-': 4, 'O+': 24, 'O-': 8 } },
    { name: 'Apollo Blood Bank Chennai', email: 'apollo.che@hemolink.com', phone: '9823451020', city: 'Chennai', bloodStock: { 'A+': 17, 'A-': 5, 'B+': 15, 'B-': 4, 'AB+': 8, 'AB-': 3, 'O+': 20, 'O-': 6 } },
    { name: 'Kolkata Blood Services', email: 'kbs.kol@hemolink.com', phone: '9823451021', city: 'Kolkata', bloodStock: { 'A+': 23, 'A-': 8, 'B+': 20, 'B-': 6, 'AB+': 11, 'AB-': 4, 'O+': 27, 'O-': 9 } },
    { name: 'SSKM Blood Bank Kolkata', email: 'sskm.kol@hemolink.com', phone: '9823451022', city: 'Kolkata', bloodStock: { 'A+': 14, 'A-': 4, 'B+': 12, 'B-': 3, 'AB+': 6, 'AB-': 2, 'O+': 16, 'O-': 5 } },
    { name: 'Bengaluru Blood Bank', email: 'bbb.blr@hemolink.com', phone: '9823451023', city: 'Bengaluru', bloodStock: { 'A+': 26, 'A-': 9, 'B+': 22, 'B-': 7, 'AB+': 13, 'AB-': 5, 'O+': 30, 'O-': 10 } },
    { name: 'Manipal Blood Centre Blr', email: 'manipal.blr@hemolink.com', phone: '9823451024', city: 'Bengaluru', bloodStock: { 'A+': 18, 'A-': 6, 'B+': 16, 'B-': 4, 'AB+': 9, 'AB-': 3, 'O+': 21, 'O-': 7 } },
    { name: 'Ahmedabad Blood Services', email: 'abs.ahm@hemolink.com', phone: '9823451025', city: 'Ahmedabad', bloodStock: { 'A+': 20, 'A-': 7, 'B+': 17, 'B-': 5, 'AB+': 10, 'AB-': 3, 'O+': 24, 'O-': 8 } },
    { name: 'Jaipur Red Cross Blood', email: 'redcross.jai@hemolink.com', phone: '9823451026', city: 'Jaipur', bloodStock: { 'A+': 14, 'A-': 4, 'B+': 12, 'B-': 3, 'AB+': 6, 'AB-': 2, 'O+': 17, 'O-': 5 } },
    { name: 'Surat Blood Bank', email: 'sbb.sur@hemolink.com', phone: '9823451027', city: 'Surat', bloodStock: { 'A+': 16, 'A-': 5, 'B+': 14, 'B-': 3, 'AB+': 8, 'AB-': 2, 'O+': 19, 'O-': 6 } },
    { name: 'Lucknow Blood Centre', email: 'lbc.lko@hemolink.com', phone: '9823451028', city: 'Lucknow', bloodStock: { 'A+': 18, 'A-': 6, 'B+': 15, 'B-': 4, 'AB+': 9, 'AB-': 3, 'O+': 21, 'O-': 7 } },
    { name: 'Bhopal Blood Bank', email: 'bbb.bho@hemolink.com', phone: '9823451029', city: 'Bhopal', bloodStock: { 'A+': 11, 'A-': 3, 'B+': 9, 'B-': 2, 'AB+': 5, 'AB-': 1, 'O+': 13, 'O-': 4 } },
    { name: 'Chandigarh Blood Services', email: 'cbs.chd@hemolink.com', phone: '9823451030', city: 'Chandigarh', bloodStock: { 'A+': 13, 'A-': 4, 'B+': 11, 'B-': 2, 'AB+': 6, 'AB-': 2, 'O+': 15, 'O-': 5 } },
  ];

  const allBankData = [
    ...nagpurBanks.map(b => ({ ...b, city: 'Nagpur' })),
    ...otherBanks,
  ].map(b => ({
    ...b,
    password: defaultPass,
    role: 'bloodBank',
  }));

  await User.insertMany(allBankData);
  console.log(`✅ Inserted ${allBankData.length} blood banks`);

  // 50 Donors
  const donors = [
    // Nagpur - 10
    { name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', phone: '9876543210', bloodGroup: 'A+', city: 'Nagpur', lastDonationDate: new Date('2024-01-15') },
    { name: 'Priya Deshmukh', email: 'priya.deshmukh@gmail.com', phone: '8765432190', bloodGroup: 'B+', city: 'Nagpur', lastDonationDate: new Date('2023-09-20') },
    { name: 'Amit Wankhede', email: 'amit.wankhede@gmail.com', phone: '9123456789', bloodGroup: 'O+', city: 'Nagpur', lastDonationDate: null },
    { name: 'Sneha Khante', email: 'sneha.khante@gmail.com', phone: '7654321098', bloodGroup: 'AB+', city: 'Nagpur', lastDonationDate: new Date('2023-07-10') },
    { name: 'Vikas Raut', email: 'vikas.raut@gmail.com', phone: '8901234567', bloodGroup: 'A-', city: 'Nagpur', lastDonationDate: new Date('2024-02-05') },
    { name: 'Anjali Bhagat', email: 'anjali.bhagat@gmail.com', phone: '9345678901', bloodGroup: 'B-', city: 'Nagpur', lastDonationDate: null },
    { name: 'Suresh Meshram', email: 'suresh.meshram@gmail.com', phone: '8234567890', bloodGroup: 'O-', city: 'Nagpur', lastDonationDate: new Date('2023-11-30') },
    { name: 'Kavita Gawande', email: 'kavita.gawande@gmail.com', phone: '9567890123', bloodGroup: 'O+', city: 'Nagpur', lastDonationDate: null },
    { name: 'Deepak Pande', email: 'deepak.pande@gmail.com', phone: '7890123456', bloodGroup: 'A+', city: 'Nagpur', lastDonationDate: new Date('2024-03-01') },
    { name: 'Rekha Tayade', email: 'rekha.tayade@gmail.com', phone: '9678901234', bloodGroup: 'AB-', city: 'Nagpur', lastDonationDate: new Date('2023-06-15') },
    // Pune - 8
    { name: 'Aakash Kulkarni', email: 'aakash.kulkarni@gmail.com', phone: '9812345678', bloodGroup: 'B+', city: 'Pune', lastDonationDate: null },
    { name: 'Pooja Joshi', email: 'pooja.joshi@gmail.com', phone: '8712345678', bloodGroup: 'A+', city: 'Pune', lastDonationDate: new Date('2024-01-25') },
    { name: 'Nikhil Patil', email: 'nikhil.patil@gmail.com', phone: '9512345678', bloodGroup: 'O+', city: 'Pune', lastDonationDate: new Date('2023-10-10') },
    { name: 'Swati Pawar', email: 'swati.pawar@gmail.com', phone: '8612345678', bloodGroup: 'AB+', city: 'Pune', lastDonationDate: null },
    { name: 'Rohan More', email: 'rohan.more@gmail.com', phone: '7712345678', bloodGroup: 'B-', city: 'Pune', lastDonationDate: new Date('2023-08-20') },
    { name: 'Shweta Bhosale', email: 'shweta.bhosale@gmail.com', phone: '9312345678', bloodGroup: 'A-', city: 'Pune', lastDonationDate: new Date('2024-02-15') },
    { name: 'Manish Shinde', email: 'manish.shinde@gmail.com', phone: '8412345678', bloodGroup: 'O-', city: 'Pune', lastDonationDate: null },
    { name: 'Dipali Chavan', email: 'dipali.chavan@gmail.com', phone: '9112345678', bloodGroup: 'O+', city: 'Pune', lastDonationDate: new Date('2023-05-30') },
    // Mumbai - 8
    { name: 'Arjun Mehta', email: 'arjun.mehta@gmail.com', phone: '9823456789', bloodGroup: 'A+', city: 'Mumbai', lastDonationDate: new Date('2023-12-20') },
    { name: 'Neha Shah', email: 'neha.shah@gmail.com', phone: '8923456789', bloodGroup: 'B+', city: 'Mumbai', lastDonationDate: null },
    { name: 'Kiran Nair', email: 'kiran.nair@gmail.com', phone: '7623456789', bloodGroup: 'O+', city: 'Mumbai', lastDonationDate: new Date('2024-01-05') },
    { name: 'Priya Iyer', email: 'priya.iyer@gmail.com', phone: '9723456789', bloodGroup: 'AB+', city: 'Mumbai', lastDonationDate: new Date('2023-07-15') },
    { name: 'Raj Patel', email: 'raj.patel@gmail.com', phone: '8523456789', bloodGroup: 'O-', city: 'Mumbai', lastDonationDate: null },
    { name: 'Seema Ghosh', email: 'seema.ghosh@gmail.com', phone: '9623456789', bloodGroup: 'A-', city: 'Mumbai', lastDonationDate: new Date('2024-03-10') },
    { name: 'Vinay Kapoor', email: 'vinay.kapoor@gmail.com', phone: '8323456789', bloodGroup: 'B-', city: 'Mumbai', lastDonationDate: new Date('2023-09-05') },
    { name: 'Anita Tiwari', email: 'anita.tiwari@gmail.com', phone: '7523456789', bloodGroup: 'AB-', city: 'Mumbai', lastDonationDate: null },
    // Delhi - 6
    { name: 'Gaurav Gupta', email: 'gaurav.gupta@gmail.com', phone: '9834567890', bloodGroup: 'A+', city: 'Delhi', lastDonationDate: new Date('2023-11-10') },
    { name: 'Sonia Arora', email: 'sonia.arora@gmail.com', phone: '8734567890', bloodGroup: 'B+', city: 'Delhi', lastDonationDate: null },
    { name: 'Mohit Verma', email: 'mohit.verma@gmail.com', phone: '9634567890', bloodGroup: 'O+', city: 'Delhi', lastDonationDate: new Date('2024-02-20') },
    { name: 'Ritu Singh', email: 'ritu.singh@gmail.com', phone: '7834567890', bloodGroup: 'AB+', city: 'Delhi', lastDonationDate: new Date('2023-06-05') },
    { name: 'Anand Kumar', email: 'anand.kumar@gmail.com', phone: '9134567890', bloodGroup: 'O-', city: 'Delhi', lastDonationDate: null },
    { name: 'Puja Yadav', email: 'puja.yadav@gmail.com', phone: '8234567891', bloodGroup: 'B-', city: 'Delhi', lastDonationDate: new Date('2024-01-30') },
    // Hyderabad - 5
    { name: 'Naveen Reddy', email: 'naveen.reddy@gmail.com', phone: '9845678901', bloodGroup: 'A+', city: 'Hyderabad', lastDonationDate: new Date('2023-10-25') },
    { name: 'Lakshmi Rao', email: 'lakshmi.rao@gmail.com', phone: '8645678901', bloodGroup: 'B+', city: 'Hyderabad', lastDonationDate: null },
    { name: 'Suresh Kumar', email: 'suresh.kumar@gmail.com', phone: '9245678901', bloodGroup: 'O+', city: 'Hyderabad', lastDonationDate: new Date('2024-03-05') },
    { name: 'Meena Pillai', email: 'meena.pillai@gmail.com', phone: '7845678901', bloodGroup: 'AB+', city: 'Hyderabad', lastDonationDate: new Date('2023-08-15') },
    { name: 'Ravi Naidu', email: 'ravi.naidu@gmail.com', phone: '9045678901', bloodGroup: 'A-', city: 'Hyderabad', lastDonationDate: null },
    // Chennai - 5
    { name: 'Karthik Subramanian', email: 'karthik.sub@gmail.com', phone: '9856789012', bloodGroup: 'B+', city: 'Chennai', lastDonationDate: new Date('2023-12-10') },
    { name: 'Divya Menon', email: 'divya.menon@gmail.com', phone: '8456789012', bloodGroup: 'O+', city: 'Chennai', lastDonationDate: null },
    { name: 'Vijay Krishnan', email: 'vijay.krishnan@gmail.com', phone: '9256789012', bloodGroup: 'A+', city: 'Chennai', lastDonationDate: new Date('2024-01-20') },
    { name: 'Priya Chandran', email: 'priya.chandran@gmail.com', phone: '7656789012', bloodGroup: 'AB-', city: 'Chennai', lastDonationDate: new Date('2023-07-01') },
    { name: 'Arun Babu', email: 'arun.babu@gmail.com', phone: '9056789012', bloodGroup: 'O-', city: 'Chennai', lastDonationDate: null },
    // Kolkata - 4
    { name: 'Sourav Das', email: 'sourav.das@gmail.com', phone: '9867890123', bloodGroup: 'A+', city: 'Kolkata', lastDonationDate: new Date('2023-11-20') },
    { name: 'Moushumi Roy', email: 'moushumi.roy@gmail.com', phone: '8567890123', bloodGroup: 'B+', city: 'Kolkata', lastDonationDate: null },
    { name: 'Debashis Banerjee', email: 'debashis.ban@gmail.com', phone: '9367890123', bloodGroup: 'O+', city: 'Kolkata', lastDonationDate: new Date('2024-02-10') },
    { name: 'Susmita Ghosh', email: 'susmita.ghosh@gmail.com', phone: '7767890123', bloodGroup: 'AB+', city: 'Kolkata', lastDonationDate: new Date('2023-09-30') },
    // Other cities - 4
    { name: 'Hardik Patel', email: 'hardik.patel@gmail.com', phone: '9878901234', bloodGroup: 'O+', city: 'Ahmedabad', lastDonationDate: null },
    { name: 'Preeti Sharma', email: 'preeti.sharma@gmail.com', phone: '8678901234', bloodGroup: 'A+', city: 'Jaipur', lastDonationDate: new Date('2024-01-10') },
    { name: 'Rajesh Mishra', email: 'rajesh.mishra@gmail.com', phone: '9478901234', bloodGroup: 'B+', city: 'Lucknow', lastDonationDate: new Date('2023-08-05') },
    { name: 'Nidhi Agarwal', email: 'nidhi.agarwal@gmail.com', phone: '7578901234', bloodGroup: 'AB+', city: 'Bengaluru', lastDonationDate: null },
  ];

  const donorDocs = donors.map(d => ({
    ...d,
    password: defaultPass,
    role: 'donor',
    status: getStatus(d.lastDonationDate),
  }));

  await User.insertMany(donorDocs);
  console.log(`✅ Inserted ${donorDocs.length} donors`);
  console.log('🎉 Database seeding complete!');
};

module.exports = seedDatabase;
