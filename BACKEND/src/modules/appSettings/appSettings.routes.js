'use strict';

const router = require('express').Router();
const ctrl = require('./appSettings.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { upsertSettingSchema, bulkUpsertSchema } = require('./appSettings.validation');

router.use(authenticate);
router.use(authorize('Admin'));

router.get('/',              ctrl.getAll);
router.get('/:key',          ctrl.getOne);
router.post('/',             validate(upsertSettingSchema), ctrl.upsert);
router.post('/bulk',         validate(bulkUpsertSchema), ctrl.bulkUpsert);
router.delete('/:key',       ctrl.remove);

module.exports = router;
