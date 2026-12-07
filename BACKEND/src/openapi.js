'use strict';

// OpenAPI 3.0 description for the routes mounted in src/app.js.
const definitions = [
  ['POST /auth/login', 'Sign in and receive access and refresh tokens', 'Authentication', false, true],
  ['POST /auth/refresh', 'Refresh an access token', 'Authentication', false, true],
  ['POST /auth/change-password', 'Change the signed-in user password', 'Authentication', true, true],
  ['GET /auth/me', 'Get the signed-in user', 'Authentication', true],
  ['POST /auth/forgot-password', 'Request a password reset', 'Authentication', false, true],
  ['POST /auth/reset-password', 'Reset a password with a reset token', 'Authentication', false, true],
  ['GET /users', 'List users (Admin)', 'Users', true], ['GET /users/{id}', 'Get a user', 'Users', true],
  ['POST /users', 'Create a user (Admin)', 'Users', true, true], ['PUT /users/{id}', 'Update a user (Admin)', 'Users', true, true],
  ['PATCH /users/{id}/deactivate', 'Deactivate a user (Admin)', 'Users', true],
  ['GET /roles', 'List roles (Admin)', 'Roles', true], ['GET /roles/{id}', 'Get a role (Admin)', 'Roles', true],
  ['POST /roles', 'Create a role (Admin)', 'Roles', true, true], ['PUT /roles/{id}', 'Update a role (Admin)', 'Roles', true, true], ['DELETE /roles/{id}', 'Delete an unused role (Admin)', 'Roles', true],
  ['GET /drivers', 'List drivers', 'Drivers', true], ['GET /drivers/me', 'Get the signed-in driver profile', 'Drivers', true], ['GET /drivers/{id}', 'Get a driver', 'Drivers', true],
  ['POST /drivers', 'Create a driver (Admin)', 'Drivers', true, true], ['PUT /drivers/{id}', 'Update a driver (Admin)', 'Drivers', true, true], ['DELETE /drivers/{id}', 'Delete a driver (Admin)', 'Drivers', true],
  ['GET /vehicles', 'List vehicles', 'Vehicles', true], ['GET /vehicles/{id}', 'Get a vehicle', 'Vehicles', true], ['POST /vehicles', 'Create a vehicle (Admin)', 'Vehicles', true, true], ['PUT /vehicles/{id}', 'Update a vehicle (Admin)', 'Vehicles', true, true], ['DELETE /vehicles/{id}', 'Delete an unused vehicle (Admin)', 'Vehicles', true],
  ['GET /parcels', 'List parcels', 'Parcels', true], ['GET /parcels/track/{trackingRef}', 'Track a parcel by reference', 'Parcels', true], ['GET /parcels/{id}', 'Get a parcel', 'Parcels', true], ['POST /parcels', 'Register a parcel', 'Parcels', true, true], ['PUT /parcels/{id}', 'Update a parcel', 'Parcels', true, true], ['PATCH /parcels/{id}/status', 'Update parcel status', 'Parcels', true, true],
  ['GET /parcel-categories', 'List parcel categories', 'Parcel categories', true], ['GET /parcel-categories/{id}', 'Get a parcel category', 'Parcel categories', true], ['POST /parcel-categories', 'Create a category (Admin)', 'Parcel categories', true, true], ['PUT /parcel-categories/{id}', 'Update a category (Admin)', 'Parcel categories', true, true], ['DELETE /parcel-categories/{id}', 'Delete an unused category (Admin)', 'Parcel categories', true],
  ['GET /assignments', 'List assignments', 'Assignments', true], ['GET /assignments/my', 'List the signed-in driver assignments', 'Assignments', true], ['GET /assignments/{id}', 'Get an assignment', 'Assignments', true], ['POST /assignments', 'Assign a parcel to a driver', 'Assignments', true, true], ['PUT /assignments/{id}', 'Update an assignment', 'Assignments', true, true], ['PATCH /assignments/{id}/acknowledge', 'Acknowledge an assignment', 'Assignments', true],
  ['GET /confirmations', 'List delivery confirmations', 'Confirmations', true], ['GET /confirmations/parcel/{parcelId}', 'Get confirmation by parcel', 'Confirmations', true], ['GET /confirmations/{id}', 'Get a confirmation', 'Confirmations', true], ['POST /confirmations', 'Submit delivery confirmation', 'Confirmations', true, true],
  ['GET /exceptions', 'List delivery exceptions', 'Exceptions', true], ['GET /exceptions/{id}', 'Get an exception', 'Exceptions', true], ['POST /exceptions', 'Report a delivery exception', 'Exceptions', true, true], ['PUT /exceptions/{id}', 'Update an exception', 'Exceptions', true, true], ['PATCH /exceptions/{id}/resolve', 'Resolve an exception', 'Exceptions', true, true],
  ['GET /exception-reasons', 'List exception reasons', 'Exception reasons', true], ['GET /exception-reasons/{id}', 'Get an exception reason', 'Exception reasons', true], ['POST /exception-reasons', 'Create an exception reason (Admin)', 'Exception reasons', true, true], ['PUT /exception-reasons/{id}', 'Update an exception reason (Admin)', 'Exception reasons', true, true], ['DELETE /exception-reasons/{id}', 'Delete an unused exception reason (Admin)', 'Exception reasons', true],
  ['GET /status-history', 'List status history', 'Status history', true], ['GET /status-history/parcel/{parcelId}', 'Get status history for a parcel', 'Status history', true],
  ['GET /status-transitions', 'List permitted status transitions', 'Status transitions', true], ['GET /status-transitions/{id}', 'Get a status transition (Admin)', 'Status transitions', true], ['POST /status-transitions', 'Create a status transition (Admin)', 'Status transitions', true, true], ['PUT /status-transitions/{id}', 'Update a status transition (Admin)', 'Status transitions', true, true], ['DELETE /status-transitions/{id}', 'Delete a status transition (Admin)', 'Status transitions', true],
  ['GET /audit-logs', 'List audit log entries (Admin)', 'Audit logs', true], ['GET /audit-logs/{id}', 'Get an audit log entry (Admin)', 'Audit logs', true],
  ['GET /app-settings', 'List application settings (Admin)', 'Application settings', true], ['GET /app-settings/{key}', 'Get an application setting (Admin)', 'Application settings', true], ['POST /app-settings', 'Create or update a setting (Admin)', 'Application settings', true, true], ['POST /app-settings/bulk', 'Create or update settings in bulk (Admin)', 'Application settings', true, true], ['DELETE /app-settings/{key}', 'Delete a setting (Admin)', 'Application settings', true],
  ...['overview','today','parcel-trend','delivery-performance','top-drivers','area-stats','by-category','exceptions-by-reason','active-by-priority','recent-activity'].map((p) => [`GET /dashboard/${p}`, `Get dashboard ${p.replaceAll('-', ' ')}`, 'Dashboard', true]),
  ['GET /notifications', 'List the signed-in user notifications', 'Notifications', true], ['PATCH /notifications/{id}/read', 'Mark a notification as read', 'Notifications', true], ['PATCH /notifications/read-all', 'Mark all notifications as read', 'Notifications', true], ['DELETE /notifications/{id}', 'Delete a notification', 'Notifications', true],
  ['POST /driver-locations/me', 'Update the signed-in driver location', 'Driver locations', true, true], ['GET /driver-locations/active', 'List active driver locations', 'Driver locations', true], ['GET /driver-locations/{driverId}/latest', 'Get the latest driver location', 'Driver locations', true], ['GET /driver-locations/{driverId}/history', 'Get driver location history', 'Driver locations', true],
  ['GET /reports/parcels', 'Export parcel report (CSV)', 'Reports', true], ['GET /reports/driver-performance', 'Export driver performance report (CSV)', 'Reports', true], ['GET /reports/exceptions', 'Export exception report (CSV)', 'Reports', true],
];

const paths = {};
const text = (maxLength, nullable = false) => ({ type: 'string', ...(maxLength ? { maxLength } : {}), ...(nullable ? { nullable: true } : {}) });
const positiveId = { type: 'integer', minimum: 1 };
const schemas = {
  Login: { type: 'object', required: ['email','password'], properties: { email: { type: 'string', format: 'email' }, password: { type: 'string', minLength: 6 } } },
  RefreshToken: { type: 'object', required: ['refreshToken'], properties: { refreshToken: text() } },
  ChangePassword: { type: 'object', required: ['currentPassword','newPassword'], properties: { currentPassword: text(), newPassword: { type: 'string', minLength: 8, pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)' } } },
  ForgotPassword: { type: 'object', required: ['email'], properties: { email: { type: 'string', format: 'email' } } },
  ResetPassword: { type: 'object', required: ['token','newPassword'], properties: { token: text(), newPassword: { type: 'string', minLength: 8, pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)' } } },
  CreateUser: { type: 'object', required: ['role_id','full_name','email','password'], properties: { role_id: positiveId, full_name: text(160), email: { type: 'string', format: 'email' }, phone: text(30,true), password: { type: 'string', minLength: 8 }, account_status: { type: 'string', enum: ['active','suspended','inactive'], default: 'active' } } },
  UpdateUser: { type: 'object', minProperties: 1, properties: { full_name: text(160), phone: text(30,true), account_status: { type: 'string', enum: ['active','suspended','inactive'] }, role_id: positiveId, is_active: { type: 'boolean' } } },
  CreateRole: { type: 'object', required: ['name'], properties: { name: text(100), description: text(500,true) } },
  UpdateRole: { type: 'object', minProperties: 1, properties: { name: text(100), description: text(500,true) } },
  CreateDriver: { type: 'object', required: ['user_id','license_number'], properties: { user_id: positiveId, license_number: text(80), vehicle_id: { ...positiveId, nullable: true }, driver_status: { type: 'string', enum: ['available','on_delivery','off_duty'], default: 'available' } } },
  UpdateDriver: { type: 'object', minProperties: 1, properties: { license_number: text(80), vehicle_id: { ...positiveId, nullable: true }, driver_status: { type: 'string', enum: ['available','on_delivery','off_duty'] }, is_active: { type: 'boolean' } } },
  CreateVehicle: { type: 'object', required: ['plate_number','vehicle_type','capacity_kg'], properties: { plate_number: text(30), vehicle_type: text(80), capacity_kg: { type: 'number', minimum: 0, exclusiveMinimum: true }, is_active: { type: 'boolean', default: true } } },
  UpdateVehicle: { type: 'object', minProperties: 1, properties: { plate_number: text(30), vehicle_type: text(80), capacity_kg: { type: 'number', minimum: 0, exclusiveMinimum: true }, is_active: { type: 'boolean' } } },
  CreateParcel: { type: 'object', required: ['category_id','sender_name','sender_phone','recipient_name','recipient_phone','pickup_address','destination_address','pickup_area','destination_area','weight_kg'], properties: { category_id: positiveId, sender_name: text(160), sender_phone: text(30), sender_email: { type: 'string', format: 'email', nullable: true }, recipient_name: text(160), recipient_phone: text(30), pickup_address: text(), destination_address: text(), pickup_area: text(160), destination_area: text(160), weight_kg: { type: 'number', minimum: 0, exclusiveMinimum: true }, priority: { type: 'string', enum: ['low','normal','high','urgent'], default: 'normal' }, description: text(undefined,true), delivery_instructions: text(undefined,true), internal_notes: text(undefined,true) } },
  UpdateParcel: { type: 'object', minProperties: 1, properties: { category_id: positiveId, sender_name: text(160), sender_phone: text(30), sender_email: { type: 'string', format: 'email', nullable: true }, recipient_name: text(160), recipient_phone: text(30), pickup_address: text(), destination_address: text(), pickup_area: text(160), destination_area: text(160), weight_kg: { type: 'number', minimum: 0, exclusiveMinimum: true }, priority: { type: 'string', enum: ['low','normal','high','urgent'] }, description: text(undefined,true), delivery_instructions: text(undefined,true), internal_notes: text(undefined,true) } },
  UpdateParcelStatus: { type: 'object', required: ['new_status'], properties: { new_status: text(60), remarks: text(500,true) } },
  CreateCategory: { type: 'object', required: ['name'], properties: { name: text(100), description: text(500,true), is_active: { type: 'boolean', default: true } } },
  UpdateCategory: { type: 'object', minProperties: 1, properties: { name: text(100), description: text(500,true), is_active: { type: 'boolean' } } },
  CreateAssignment: { type: 'object', required: ['parcel_id','driver_id'], properties: { parcel_id: positiveId, driver_id: positiveId, reassign_reason: text(500,true) } },
  UpdateAssignment: { type: 'object', minProperties: 1, properties: { assignment_status: { type: 'string', enum: ['assigned','acknowledged','in_progress','completed','cancelled'] }, reassign_reason: text(500,true), is_active: { type: 'boolean' } } },
  CreateConfirmation: { type: 'object', required: ['parcel_id'], properties: { parcel_id: positiveId, delivered_at: { type: 'string', format: 'date-time', nullable: true }, delivery_note: text(500,true) } },
  CreateException: { type: 'object', required: ['parcel_id','reason_id'], properties: { parcel_id: positiveId, reason_id: positiveId, details: text(1000,true), next_action: text(500,true) } },
  UpdateException: { type: 'object', minProperties: 1, properties: { exception_status: { type: 'string', enum: ['open','in_review','resolved','closed'] }, next_action: text(500,true), details: text(1000,true) } },
  ResolveException: { type: 'object', properties: { next_action: text(500,true), details: text(1000,true) } },
  CreateExceptionReason: { type: 'object', required: ['label'], properties: { label: text(120), description: text(500,true), is_active: { type: 'boolean', default: true } } },
  UpdateExceptionReason: { type: 'object', minProperties: 1, properties: { label: text(120), description: text(500,true), is_active: { type: 'boolean' } } },
  CreateStatusTransition: { type: 'object', required: ['from_status','to_status','allowed_role'], properties: { from_status: text(60), to_status: text(60), allowed_role: text(100), description: text(500,true) } },
  UpdateStatusTransition: { type: 'object', minProperties: 1, properties: { from_status: text(60), to_status: text(60), allowed_role: text(100), description: text(500,true) } },
  UpsertSetting: { type: 'object', required: ['setting_key'], properties: { setting_key: text(120), setting_value: text(undefined,true) } },
  BulkSettings: { type: 'object', required: ['settings'], properties: { settings: { type: 'array', minItems: 1, items: { $ref: '#/components/schemas/UpsertSetting' } } } },
  UpdateLocation: { type: 'object', required: ['latitude','longitude'], properties: { latitude: { type: 'number', minimum: -90, maximum: 90 }, longitude: { type: 'number', minimum: -180, maximum: 180 }, accuracy_m: { type: 'number', minimum: 0, exclusiveMinimum: true, nullable: true } } },
};
const bodySchemas = {
  'POST /auth/login': 'Login', 'POST /auth/refresh': 'RefreshToken', 'POST /auth/change-password': 'ChangePassword', 'POST /auth/forgot-password': 'ForgotPassword', 'POST /auth/reset-password': 'ResetPassword',
  'POST /users': 'CreateUser', 'PUT /users/{id}': 'UpdateUser', 'POST /roles': 'CreateRole', 'PUT /roles/{id}': 'UpdateRole', 'POST /drivers': 'CreateDriver', 'PUT /drivers/{id}': 'UpdateDriver', 'POST /vehicles': 'CreateVehicle', 'PUT /vehicles/{id}': 'UpdateVehicle',
  'POST /parcels': 'CreateParcel', 'PUT /parcels/{id}': 'UpdateParcel', 'PATCH /parcels/{id}/status': 'UpdateParcelStatus', 'POST /parcel-categories': 'CreateCategory', 'PUT /parcel-categories/{id}': 'UpdateCategory',
  'POST /assignments': 'CreateAssignment', 'PUT /assignments/{id}': 'UpdateAssignment', 'POST /confirmations': 'CreateConfirmation', 'POST /exceptions': 'CreateException', 'PUT /exceptions/{id}': 'UpdateException', 'PATCH /exceptions/{id}/resolve': 'ResolveException',
  'POST /exception-reasons': 'CreateExceptionReason', 'PUT /exception-reasons/{id}': 'UpdateExceptionReason', 'POST /status-transitions': 'CreateStatusTransition', 'PUT /status-transitions/{id}': 'UpdateStatusTransition', 'POST /app-settings': 'UpsertSetting', 'POST /app-settings/bulk': 'BulkSettings', 'POST /driver-locations/me': 'UpdateLocation',
};
const queryFields = {
  '/api/v1/users': ['page','limit','search','role_id'], '/api/v1/drivers': ['page','limit','driver_status','is_active'],
  '/api/v1/vehicles': ['page','limit','is_active'], '/api/v1/parcels': ['page','limit','status','priority','search','area'],
  '/api/v1/parcel-categories': ['active'], '/api/v1/assignments': ['page','limit','driver_id','assignment_status','parcel_id'],
  '/api/v1/assignments/my': ['page','limit','assignment_status'], '/api/v1/confirmations': ['page','limit'],
  '/api/v1/exceptions': ['page','limit','exception_status','driver_id','parcel_id'], '/api/v1/status-history': ['page','limit','new_status'],
  '/api/v1/audit-logs': ['page','limit','entity_type','entity_id','user_id','action'], '/api/v1/notifications': ['page','limit','unread'],
  '/api/v1/driver-locations/{driverId}/history': ['limit','since'],
  '/api/v1/dashboard/parcel-trend': ['days'], '/api/v1/dashboard/delivery-performance': ['days'],
  '/api/v1/dashboard/top-drivers': ['limit','days'], '/api/v1/dashboard/area-stats': ['limit'], '/api/v1/dashboard/recent-activity': ['limit'],
  '/api/v1/reports/parcels': ['date_from','date_to','status','priority','format'],
  '/api/v1/reports/driver-performance': ['date_from','date_to','format'], '/api/v1/reports/exceptions': ['date_from','date_to','exception_status','format'],
};
for (const [definition, summary, tag, secured, hasBody] of definitions) {
  const [method, path] = definition.split(' ');
  const parameters = [...path.matchAll(/\{([^}]+)\}/g)].map(([, name]) => ({
    name, in: 'path', required: true,
    schema: ['id','parcelId','driverId'].includes(name) ? { type: 'integer', minimum: 1 } : { type: 'string' },
  }));
  for (const name of queryFields[`/api/v1${path}`] || []) {
    parameters.push({ name, in: 'query', required: false, schema: { type: 'string' } });
  }
  const operation = {
    tags: [tag], summary, parameters,
    ...(secured ? { security: [{ bearerAuth: [] }] } : {}),
    ...(hasBody ? { requestBody: { required: true, content: { 'application/json': { schema: { $ref: `#/components/schemas/${bodySchemas[`${method} ${path}`]}` } } } } : {}),
    responses: {
      '200': { description: 'Request completed successfully.' },
      '400': { description: 'Invalid request or validation error.' },
      ...(hasBody ? { '422': { description: 'Request body failed Joi validation.' } } : {}),
      ...(secured ? { '401': { description: 'Missing or invalid access token.' }, '403': { description: 'Insufficient role permissions.' } } : {}),
      '404': { description: 'Resource or route not found.' },
      '429': { description: 'Request rate limit exceeded.' },
    },
  };
  paths[`/api/v1${path}`] ??= {};
  paths[`/api/v1${path}`][method.toLowerCase()] = operation;
}

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'MoveSmart API', version: '1.0.0',
    description: 'Transport and parcel delivery management API. Protected endpoints require a bearer access token. All request and response payloads use JSON unless an export endpoint returns CSV.',
  },
  servers: [{ url: '/', description: 'Current server' }],
  tags: [...new Set(definitions.map(([, , tag]) => tag))].map((name) => ({ name })),
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } }, schemas },
  paths,
};
