-- Education Portal Database Schema - Simplified

CREATE DATABASE IF NOT EXISTS education_portal;
USE education_portal;

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Applications table (stores form submissions)
CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    institute VARCHAR(255) NULL,
    marks VARCHAR(100) NULL,
    college_name VARCHAR(255) NULL,
    subject VARCHAR(255) NOT NULL,
    criteria_title VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_by INT NULL,
    reviewed_at TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_subject (subject),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- Sessions table for admin login tracking
CREATE TABLE IF NOT EXISTS admin_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT NOT NULL,
    session_token VARCHAR(500) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admin_id (admin_id),
    INDEX idx_expires_at (expires_at)
);

-- System settings table
CREATE TABLE IF NOT EXISTS system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT NULL,
    description VARCHAR(255) NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default super admin user (password: admin123456)
INSERT IGNORE INTO admin_users (name, email, password, role) VALUES
('Super Admin', 'admin@educationportal.com', 'admin123456', 'super_admin');

-- Insert default system settings
INSERT IGNORE INTO system_settings (setting_key, setting_value, description) VALUES
('site_name', 'Education Portal Admin', 'Website name'),
('max_file_size', '5242880', 'Maximum file upload size in bytes (5MB)'),
('session_timeout', '3600', 'Session timeout in seconds (1 hour)'),
('email_notifications', 'true', 'Enable email notifications');
