# MoveSmart: system analysis and ERD

## Scope

This model covers the parcel delivery workflow in the Group 4 assignment: authorized staff accounts, drivers and vehicles, parcel registration, dispatch/assignment, delivery progress, public tracking, delivery confirmations and exceptions, and administrative audit history. Dashboards and reports are query results derived from operational records; they do not need their own tables. Daily stand-ups, GitHub tasks, and project assessment are team-process deliverables rather than MoveSmart application data.

## Modeling decisions

- A `User` is an authenticated account. `Role` and `Permission` are separate so staff roles can be assigned and authorization can be maintained without hard-coding role names throughout the application.
- A `Driver` is a profile attached to a user account. Driver availability is kept separate from shipment status. Vehicle assignment is optional and a vehicle can be used by different drivers over time.
- A `Shipment` has sender and recipient contact records, private pickup and destination addresses, and separate general-area labels suitable for public tracking. Public tracking must use a restricted response projection and must never return contact details, full addresses, private instructions, or internal notes.
- `DeliveryAssignment` preserves assignment history, including reassignment, instead of overwriting the only driver reference. At most one assignment should be active for a shipment at a time.
- `ShipmentStatusHistory` is an append-only audit trail for status transitions. Current status is also stored on `Shipment` for efficient list and dashboard queries; both values must be changed in the same transaction.
- `DeliveryException` records an unsuccessful attempt and its follow-up decision. `DeliveryConfirmation` records a successful completion. They are separate because one shipment can have multiple failed attempts before one successful confirmation.
- Tracking references are unique, generated from high-entropy random values, and indexed. Do not use sequential database IDs as public references.
- Password hashes only are stored. Audit logs should avoid secrets and unnecessary personal data.

## Entity inventory

| Entity | Purpose and key data |
|---|---|
| `User` | Staff login, account state, profile, password hash, and account creation metadata. |
| `Role` | Named roles such as administrator, dispatcher, and driver. |
| `Permission` | Fine-grained allowed actions, such as shipment assignment or staff management. |
| `UserRole` | Join between users and roles; supports multiple roles and role assignment history metadata. |
| `RolePermission` | Join between roles and permissions. |
| `Driver` | Driver-specific profile and availability, linked one-to-one with a user. |
| `Vehicle` | Optional vehicle registry and operational status. |
| `DriverVehicle` | Driver/vehicle history with effective start and end times. |
| `ParcelCategory` | Configurable category of parcel. |
| `Shipment` | Core parcel record: tracking reference, sender/recipient, locations, description, category, weight, priority, status, registration, and private delivery instructions. |
| `DeliveryAssignment` | Assignment and reassignment history, driver acknowledgement, assigning user, and active period. |
| `ShipmentStatusHistory` | Previous/new status, event time, actor, and optional note for every status change. |
| `DeliveryException` | Failed delivery attempt, approved reason, optional details, and dispatcher resolution/next action. |
| `DeliveryConfirmation` | Successful delivery time, confirming driver, optional note, and optional proof reference. |
| `AuditLog` | Important administrative and operational actions for review. |

## ER diagram

```mermaid
erDiagram
    USER {
        bigint id PK
        string full_name
        string email UK
        string phone
        string password_hash
        string account_status
        datetime created_at
        bigint created_by_user_id FK
    }
    ROLE {
        bigint id PK
        string name UK
        string description
    }
    PERMISSION {
        bigint id PK
        string code UK
        string description
    }
    USER_ROLE {
        bigint user_id PK,FK
        bigint role_id PK,FK
        bigint granted_by_user_id FK
        datetime granted_at
        datetime revoked_at
    }
    ROLE_PERMISSION {
        bigint role_id PK,FK
        bigint permission_id PK,FK
    }
    DRIVER {
        bigint id PK
        bigint user_id UK,FK
        string availability_status
        string license_reference
    }
    VEHICLE {
        bigint id PK
        string registration UK
        string description
        string status
    }
    DRIVER_VEHICLE {
        bigint id PK
        bigint driver_id FK
        bigint vehicle_id FK
        datetime assigned_at
        datetime unassigned_at
    }
    PARCEL_CATEGORY {
        bigint id PK
        string name UK
        string description
        boolean active
    }
    SHIPMENT {
        bigint id PK
        string tracking_reference UK
        bigint sender_contact_id FK
        bigint recipient_contact_id FK
        string sender_name
        string sender_phone
        string recipient_name
        string recipient_phone
        string pickup_address
        string pickup_public_area
        string destination_address
        string destination_public_area
        string parcel_description
        bigint category_id FK
        decimal weight
        string priority
        string current_status
        string private_instructions
        datetime registered_at
        bigint registered_by_user_id FK
    }
    DELIVERY_ASSIGNMENT {
        bigint id PK
        bigint shipment_id FK
        bigint driver_id FK
        bigint assigned_by_user_id FK
        datetime assigned_at
        datetime acknowledged_at
        datetime ended_at
        string end_reason
    }
    SHIPMENT_STATUS_HISTORY {
        bigint id PK
        bigint shipment_id FK
        string previous_status
        string new_status
        datetime changed_at
        bigint changed_by_user_id FK
        string note
    }
    DELIVERY_EXCEPTION {
        bigint id PK
        bigint shipment_id FK
        bigint assignment_id FK
        bigint reported_by_user_id FK
        string reason_code
        string details
        datetime reported_at
        bigint resolved_by_user_id FK
        string resolution
        datetime resolved_at
    }
    DELIVERY_CONFIRMATION {
        bigint id PK
        bigint shipment_id UK,FK
        bigint assignment_id FK
        bigint confirmed_by_user_id FK
        datetime delivered_at
        string note
        string proof_reference
    }
    AUDIT_LOG {
        bigint id PK
        bigint actor_user_id FK
        string action
        string entity_type
        bigint entity_id
        datetime occurred_at
        string metadata
    }

    USER ||--o{ USER_ROLE : has
    ROLE ||--o{ USER_ROLE : granted_as
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : included_in
    USER ||--o| DRIVER : has_profile
    DRIVER ||--o{ DRIVER_VEHICLE : uses
    VEHICLE ||--o{ DRIVER_VEHICLE : assigned_over_time
    PARCEL_CATEGORY ||--o{ SHIPMENT : classifies
    USER ||--o{ SHIPMENT : registers
    USER ||--o{ USER : creates_account
    SHIPMENT ||--o{ DELIVERY_ASSIGNMENT : assigned_through
    DRIVER ||--o{ DELIVERY_ASSIGNMENT : receives
    USER ||--o{ DELIVERY_ASSIGNMENT : assigns
    SHIPMENT ||--o{ SHIPMENT_STATUS_HISTORY : has_history
    USER ||--o{ SHIPMENT_STATUS_HISTORY : changes_status
    SHIPMENT ||--o{ DELIVERY_EXCEPTION : may_have
    DELIVERY_ASSIGNMENT ||--o{ DELIVERY_EXCEPTION : attempt_on
    USER ||--o{ DELIVERY_EXCEPTION : reports
    USER ||--o{ DELIVERY_EXCEPTION : resolves
    SHIPMENT ||--o| DELIVERY_CONFIRMATION : completed_by
    DELIVERY_ASSIGNMENT ||--o| DELIVERY_CONFIRMATION : confirms_assignment
    USER ||--o{ DELIVERY_CONFIRMATION : confirms
    USER ||--o{ AUDIT_LOG : performs
```

> The conceptual diagram above shows the relationships. In the physical schema, sender and recipient contact data may be embedded in `Shipment` as shown in its attributes, or moved to a `ShipmentContact` table if the application needs a consistent way to represent multiple contact fields. The two `sender_contact_id` and `recipient_contact_id` entries are placeholders for that optional normalized design; choose one approach rather than storing duplicate copies.

## Important constraints and workflow rules

1. `Shipment.tracking_reference` must be unique and unguessable. Public lookup is rate-limited and returns only status, public area labels, and allowed milestone timestamps.
2. Enforce one active assignment per shipment with a transaction and a database constraint/index where supported. Reassignment closes the prior assignment and creates a new row.
3. A driver can read or change a shipment only when the driver has its active assignment, unless an explicit elevated permission applies.
4. Validate status transitions in backend business logic. For example, `Delivered` requires the permitted delivery steps and a matching active assignment; `Cancelled` cannot return to the normal delivery flow without an authorized correction process.
5. A status change updates `Shipment.current_status` and inserts `ShipmentStatusHistory` atomically. The actor and timestamp are required.
6. Driver availability is independent from delivery status. Update availability as assignments begin/end, but do not infer it solely from one shipment's status.
7. A successful confirmation is unique per shipment in the MVP. Failed attempts can be multiple and each should point to the relevant assignment where available.
8. Account deactivation, assignment changes, status changes, exception resolution, and confirmation should create audit records.
9. Use fictional names, contact details, and locations in development and demonstrations, as required by the brief.

## Suggested implementation notes

- Core tables for the MVP: `User`, `Role`, `Permission`, `UserRole`, `RolePermission`, `Driver`, `ParcelCategory`, `Shipment`, `DeliveryAssignment`, `ShipmentStatusHistory`, `DeliveryException`, `DeliveryConfirmation`, and `AuditLog`. Add `Vehicle`/`DriverVehicle` when vehicle management is in scope.
- Treat role/permission checks and public tracking field selection as backend responsibilities; hiding a UI control is not authorization.
- Dashboard counts and analytics should be calculated from indexed shipment, assignment, status-history, and exception records. Add reporting tables only if measured performance later requires them.
- Suggested indexes: unique `User.email`, unique `Shipment.tracking_reference`, and composite indexes for shipment status/date, assignment driver/ended time, status history shipment/time, and exception shipment/reported time.
