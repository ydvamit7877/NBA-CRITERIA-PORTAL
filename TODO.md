# Admin Password Plain Text Update - TODO

## Completed Tasks
- [x] Update database schema: Rename `password_hash` column to `password` in admin_users table
- [x] Update AdminUser model: Change INSERT query to use `password` column in create method
- [x] Update AdminUser model: Change UPDATE query to use `password` column in changePassword method
- [x] Update authController: Change password validation to use `admin.password` instead of `admin.password_hash`

## Summary
All backend code has been updated to store and compare admin passwords in plain text format. The database column has been renamed from `password_hash` to `password` for clarity. Login and password change functionality now works without any hashing or encryption.
