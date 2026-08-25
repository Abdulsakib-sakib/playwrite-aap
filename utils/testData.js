// Utility file → generates dynamic data for testing

function timeStamp() {
  return Date.now(); // current time used for uniqueness
}

export function generateUserData() {
  const ts = timeStamp();

  return {
    name: `Admin${ts.toString().slice(-5)}`, // unique name
    email: `admin${ts}@mail.com`,           // unique email
    phone: '9' + ts.toString().slice(-9),   // random phone
    password: 'Abdul@123'                  // fixed password
  };
}