# Community Platform - Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.

2. As a visitor, I want to search communities by name so that I can quickly find a specific community.

3. As a registered user, I want to create a community so that people with similar interests can connect.

4. As a registered user, I want to view community details so that I can understand its purpose.

5. As a community owner, I want to manage my community so that it remains useful and organized.

6. As a community member, I want to join communities so that I can participate in discussions.

7. As a community moderator, I want to moderate posts and comments so that the community remains respectful.

## 2. Roles

### Platform-Level Roles

- Platform Admin: Manages the entire platform, oversees users and communities, and handles platform-wide issues.
- Platform User: Registers, discovers communities, creates communities, and participates in the platform.

### Community-Level Roles

- Owner: Creates and manages a community and assigns moderators.
- Moderator: Helps manage community activities and moderates posts and comments.
- Member: Joins a community and participates in discussions.

## 3. Entities

### 1. User

- id: Unique user identifier.
- name: User's full name.
- email: User's email address.
- password: Hashed password.
- platformRole: User's platform-level role.
- createdAt: Date the account was created.

### 2. Community

- id: Unique community identifier.
- name: Name of the community.
- description: Description of the community.
- type: Category or type of community.
- createdAt: Date the community was created.

### 3. Membership

- id: Unique membership identifier.
- userId: Identifier of the user.
- communityId: Identifier of the community.
- role: User's role within the community.
- joinedAt: Date the user joined.

### 4. Post

- id: Unique post identifier.
- communityId: Identifier of the community.
- userId: Identifier of the author.
- content: Text content of the post.
- createdAt: Date the post was created.

### 5. Comment

- id: Unique comment identifier.
- postId: Identifier of the post.
- userId: Identifier of the author.
- content: Text content of the comment.
- createdAt: Date the comment was created.

## 4. API

| Method | Endpoint | Description | Success Response |
|---|---|---|---|
| GET | /api/communities | Retrieve all communities | 200 OK |
| GET | /api/communities?search=name | Search communities by name | 200 OK |
| GET | /api/communities/:id | Retrieve one community by ID | 200 OK |
| POST | /api/communities | Create a new community | 201 Created |

### API Error Responses

- 404 Not Found: Returned when a community with the requested ID does not exist.
- 400 Bad Request: Returned when the submitted request body is invalid.

### Community Data Structure

A community contains:

- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### Storage

Communities are currently stored in an in-memory array inside CommunitiesService.

Data is lost whenever the server restarts. In a future implementation, MongoDB will replace the in-memory storage without requiring changes to the controller.
