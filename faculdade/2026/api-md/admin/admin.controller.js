const adminController = {
  getAdminInfo: async (req, res) => {
    res.send('Admin Info');
  },
  updateAdminInfo: async (req, res) => {
    res.send('Admin Info Updated');
  },
  deleteAdminInfo: async (req, res) => {
    res.send('Admin Info Deleted');
  }
};


module.exports = adminController;