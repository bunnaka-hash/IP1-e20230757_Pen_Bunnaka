# GMMS – API Contract

**Project:** Gym Management System (GMMS)  
**Version:** 1.0  
**Frontend:** Vue 3 + TypeScript  
**Backend:** NestJS  
**Database:** PostgreSQL (Week 7)  
**Authentication:** JWT (planned for Week 8)

---

## 1. General API Rules

### Base URL

`http://localhost:3000/api`

### Response format

- JSON for successful GET, POST and PATCH requests.
- HTTP 204 with no response body for successful DELETE requests.
- Error responses contain a status code and message.

### Common HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted successfully |
| 400 | Invalid input |
| 401 | Authentication required or invalid credentials |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Duplicate data or conflicting operation |
| 500 | Internal server error |

---

## 2. Resources and Fields

### 2.1 Users

Represents administrators and staff members.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated, required |
| fullName | string | 2–100 characters, required |
| email | string | Valid email, unique, required |
| password | string | 8–72 characters, required when creating |
| role | enum | ADMIN or STAFF, required |
| isActive | boolean | Required, default true |

Additional rules:
- Email must be unique.
- Password must be hashed before storage.
- Password must never be included in API responses.
- Only ADMIN can create, update or delete users.

### 2.2 Members

Represents registered gym members.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| memberCode | string | Auto-generated, unique |
| fullName | string | 2–100 characters, required |
| email | string | Valid email, unique, required |
| phone | string | 8–15 characters, required |
| gender | enum | Male or Female, required |
| dateOfBirth | string | Valid date (YYYY-MM-DD), before today |
| address | string | 1–255 characters, required |
| registeredAt | string | Date (YYYY-MM-DD), server-generated |
| registeredBy | number | Existing user ID, server-generated |

Additional rules:
- Member email must be unique.
- Member code must be unique.
- `registeredBy` comes from the authenticated user.
- Members cannot be created with an arbitrary member code.

### 2.3 Membership Plans

Represents the available gym subscription plans.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| name | string | 2–100 characters, required |
| price | number | Greater than 0, required |
| durationDays | number | Integer from 1–3650, required |
| description | string | Optional, maximum 500 characters |
| isActive | boolean | Required, default true |

Additional rules:
- Price cannot be negative or zero.
- Duration must be a positive whole number.
- Only ADMIN can create, update or delete plans.

### 2.4 Memberships

Represents a member's subscription to a membership plan.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| memberId | number | Existing member ID, required |
| planId | number | Existing plan ID, required |
| startDate | string | Valid date (YYYY-MM-DD), required |
| expiryDate | string | Valid date, after startDate |
| status | enum | ACTIVE, PENDING, EXPIRED, CANCELLED |

Additional rules:
- The referenced member and plan must exist.
- The selected plan must be active when creating a membership.
- Expiry date must be later than start date.
- Membership status must be one of the defined values.

### 2.5 Payments

Represents payments made by gym members.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| memberId | number | Existing member ID, required |
| membershipId | number | Existing membership ID, required |
| amount | number | Greater than 0, required |
| paymentMethod | enum | CASH or ABA, required |
| paymentDate | string | Valid date (YYYY-MM-DD), required |
| status | enum | PAID, PENDING, FAILED |
| recordedBy | number | Existing user ID, server-generated |

Additional rules:
- Member and membership must exist.
- Payment amount must be positive.
- `recordedBy` comes from the authenticated user.

### 2.6 Instructors

Represents gym instructors.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| fullName | string | 2–100 characters, required |
| phone | string | 8–15 characters, required |
| specialization | string | 2–100 characters, required |

### 2.7 Training Classes

Represents scheduled gym training classes.

| Field | Type | Rules |
|---|---|---|
| id | number | Auto-generated |
| name | string | 2–100 characters, required |
| description | string | Optional, maximum 500 characters |
| instructorId | number | Existing instructor ID, required |
| startTime | string | Valid ISO 8601 datetime, required |
| endTime | string | Valid ISO 8601 datetime, after startTime |
| capacity | number | Integer from 1–100, required |
| status | enum | SCHEDULED, COMPLETED, CANCELLED |

Additional rules:
- The instructor must exist.
- End time must be later than start time.
- Capacity must be a positive whole number.

---

## 3. API Endpoints

All endpoints except `POST /api/auth/login` require authentication.

### 3.1 Authentication

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| POST | /api/auth/login | email, password | 200 | 400, 401 |

### 3.2 Users

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/users | None | 200 | 401, 403 |
| GET | /api/users/:id | None | 200 | 401, 403, 404 |
| POST | /api/users | CreateUserDto | 201 | 400, 401, 403, 409 |
| PATCH | /api/users/:id | UpdateUserDto | 200 | 400, 401, 403, 404, 409 |
| DELETE | /api/users/:id | None | 204 | 401, 403, 404 |

### 3.3 Members

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/members | None | 200 | 401, 403 |
| GET | /api/members/:id | None | 200 | 401, 403, 404 |
| POST | /api/members | CreateMemberDto | 201 | 400, 401, 403, 409 |
| PATCH | /api/members/:id | UpdateMemberDto | 200 | 400, 401, 403, 404, 409 |
| DELETE | /api/members/:id | None | 204 | 401, 403, 404, 409 |

### 3.4 Membership Plans

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/membership-plans | None | 200 | 401, 403 |
| GET | /api/membership-plans/:id | None | 200 | 401, 403, 404 |
| POST | /api/membership-plans | CreatePlanDto | 201 | 400, 401, 403 |
| PATCH | /api/membership-plans/:id | UpdatePlanDto | 200 | 400, 401, 403, 404 |
| DELETE | /api/membership-plans/:id | None | 204 | 401, 403, 404, 409 |

### 3.5 Memberships

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/memberships | None | 200 | 401, 403 |
| GET | /api/memberships/:id | None | 200 | 401, 403, 404 |
| POST | /api/memberships | CreateMembershipDto | 201 | 400, 401, 403, 404 |
| PATCH | /api/memberships/:id | UpdateMembershipDto | 200 | 400, 401, 403, 404 |
| DELETE | /api/memberships/:id | None | 204 | 401, 403, 404, 409 |

### 3.6 Payments

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/payments | None | 200 | 401, 403 |
| GET | /api/payments/:id | None | 200 | 401, 403, 404 |
| POST | /api/payments | CreatePaymentDto | 201 | 400, 401, 403, 404 |
| PATCH | /api/payments/:id | UpdatePaymentDto | 200 | 400, 401, 403, 404 |
| DELETE | /api/payments/:id | None | 204 | 401, 403, 404 |

### 3.7 Instructors

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/instructors | None | 200 | 401, 403 |
| GET | /api/instructors/:id | None | 200 | 401, 403, 404 |
| POST | /api/instructors | CreateInstructorDto | 201 | 400, 401, 403 |
| PATCH | /api/instructors/:id | UpdateInstructorDto | 200 | 400, 401, 403, 404 |
| DELETE | /api/instructors/:id | None | 204 | 401, 403, 404, 409 |

### 3.8 Training Classes

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | /api/training-classes | None | 200 | 401, 403 |
| GET | /api/training-classes/:id | None | 200 | 401, 403, 404 |
| POST | /api/training-classes | CreateClassDto | 201 | 400, 401, 403, 404 |
| PATCH | /api/training-classes/:id | UpdateClassDto | 200 | 400, 401, 403, 404 |
| DELETE | /api/training-classes/:id | None | 204 | 401, 403, 404 |

---

## 4. Authentication and Authorization

The system uses role-based access control (RBAC).

Two roles are defined:

- ADMIN
- STAFF

| Resource / Action | ADMIN | STAFF |
|---|---|---|
| View dashboard | Yes | Yes |
| Manage users | Yes | No |
| View members | Yes | Yes |
| Create members | Yes | Yes |
| Update members | Yes | Yes |
| Delete members | Yes | No |
| View membership plans | Yes | Yes |
| Manage membership plans | Yes | No |
| Manage memberships | Yes | Yes |
| Manage payments | Yes | Yes |
| View instructors | Yes | Yes |
| Manage instructors | Yes | No |
| View training classes | Yes | Yes |
| Manage training classes | Yes | No |

### Authentication rules

1. Users must log in using their email and password.
2. The backend verifies the credentials.
3. The backend returns a JWT access token.
4. Protected requests must include the token in the Authorization header.
5. ADMIN and STAFF permissions are checked on the server.
6. Inactive accounts cannot access protected resources.

Example:

`Authorization: Bearer <access_token>`

---

## 5. Validation and Error Handling

The backend uses NestJS ValidationPipe and class-validator.

- Reject invalid input with HTTP 400.
- Reject unauthenticated requests with HTTP 401.
- Reject unauthorized roles with HTTP 403.
- Return HTTP 404 when a requested resource does not exist.
- Return HTTP 409 when an operation conflicts with existing data.
- Never trust client-side validation alone.

The backend is responsible for validating all incoming requests.

---

## 6. Implementation Plan
| Week | Tasks |
|---|---|
| Week 6 (M1) | Define API contract and implement first NestJS module with in-memory data |
| Week 7 (M2) | Design PostgreSQL tables, create Prisma schema and connect the backend to the database |
| Week 8 | Implement JWT authentication and role-based authorization |
| Week 9 onwards | Implement remaining resources, relationships and frontend-backend integration |

**Important:** The API contract is the specification for the backend. The frontend and backend must follow the same resource structures and validation rules.

**Implementation note:** During Week 6, authentication is not implemented yet.
The in-memory Members API is temporarily accessible without a JWT.
JWT authentication and protected routes will be implemented in Week 8.

## 7. Current Implementation Status

| Feature | Status |
|---|---|
| API contract | Completed |
| NestJS project setup | Completed |
| Members GET all | Completed |
| Members GET by ID | Completed |
| Members POST with validation | Completed |
| Members PATCH | Tested |
| Members DELETE | Completed |
| In-memory storage | Completed |
| PostgreSQL integration | Planned for Week 7 |
| JWT authentication | Planned for Week 8 |
| Other resource modules | Planned |