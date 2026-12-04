module.exports = {
  UI: {
    // Public demo credentials published by the Toolshop site. Can be overridden with environment variables.
    email: process.env.TOOLSHOP_EMAIL || 'customer@practicesoftwaretesting.com',
    password: process.env.TOOLSHOP_PASSWORD || 'welcome01',
    searchTerm: 'Pliers',
  },
};
