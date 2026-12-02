const {Router} = require('express');
const adminMiddleware = require('./admin.middleware');
const adminController = require('./admin.controller');



const router = Router();

router.use(adminMiddleware);

router.get('/', adminController.getAdminInfo);
router.put('/', adminController.updateAdminInfo);
router.delete('/', adminController.deleteAdminInfo);

module.exports = router;