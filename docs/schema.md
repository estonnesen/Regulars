# DATA MODEL

## users
- id: UUID
- firstName: varChar(64)
- lastName: varChar(64)
- email: varChar(255) UNIQUE NOT NULL
- passwordHash: varChar(255)
- addressId: UUID → addresses.id
- createdAt: TIMESTAMP

## restaurants
- id: UUID
- name: varChar(255)
- ownerId: UUID → users.id
- addressId: UUID → addresses.id
- createdAt: TIMESTAMP

## addresses
- id: UUID
- street1: varChar(128)
- street2: varChar(128)
- city: varChar(64)
- state: varChar(64)
- zip: varChar(16)
- country: varChar(64)
- notes: TEXT

## tiers
- id: UUID
- restaurantId: UUID → restaurants.id
- name: varChar(64)
- visitThreshold: INT
- windowDays: INT  -- nullable = all-time count; e.g. 30 = rolling 30-day window

## statuses
- id: UUID
- userId: UUID → users.id
- restaurantId: UUID → restaurants.id
- tierId: UUID → tiers.id
- earnedAt: TIMESTAMP

## checkIns
- id: UUID
- userId: UUID → users.id
- restaurantId: UUID → restaurants.id
- checkInTime: TIMESTAMP

## qrCodes
- id: UUID  -- the scannable token
- restaurantId: UUID → restaurants.id
- date: DATE
- expiresAt: TIMESTAMP
