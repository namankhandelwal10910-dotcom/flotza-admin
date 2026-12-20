// Helper to generate random staff data
const randomNames = [
  'Rahul Sharma', 'Priya Iyer', 'Mohit Sinha', 'Anjali Mehra', 'Amit Patel',
  'Sneha Rao', 'Vikas Gupta', 'Neha Singh', 'Rohit Verma', 'Pooja Das'
];
const randomDepartments = ['HR', 'Finance', 'Sales', 'IT', 'Operations'];
const randomDesignations = ['Manager', 'Executive', 'Lead', 'Assistant', 'Officer'];
const randomStatus = ['Active', 'Suspended', 'On Leave'];

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function generateStaff(count = 10) {
  return Array.from({ length: count }, (_, i) => {
    const name = randomNames[getRandomInt(randomNames.length)];
    const id = `emp${1000 + i}`;
    const email = name.toLowerCase().replace(/ /g, '.') + '@example.com';
    const contact = '9' + Math.floor(100000000 + Math.random() * 900000000);
    const department = randomDepartments[getRandomInt(randomDepartments.length)];
    const designation = randomDesignations[getRandomInt(randomDesignations.length)];
    const status = randomStatus[getRandomInt(randomStatus.length)];
    return { id, name, email, contact, department, designation, status };
  });
}

export const staffList = generateStaff(10);

