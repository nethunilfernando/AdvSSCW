-- Alumni Influencer Platform Database Setup
-- Execute this script to create all necessary tables

-- Create database
CREATE DATABASE IF NOT EXISTS alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE alumni_platform;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY COMMENT 'UUID',
  email VARCHAR(255) NOT NULL UNIQUE COMMENT 'University email',
  password_hash VARCHAR(255) NOT NULL COMMENT 'Bcrypted password',
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  is_email_verified BOOLEAN DEFAULT FALSE,
  email_verification_token VARCHAR(500),
  email_verification_token_expiry DATETIME,
  password_reset_token VARCHAR(500),
  password_reset_token_expiry DATETIME,
  sponsorship_balance DECIMAL(10, 2) DEFAULT 0,
  last_login_at DATETIME,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_is_email_verified (is_email_verified),
  INDEX idx_created_at (created_at),
  
  COMMENT='User accounts table'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL UNIQUE,
  biography LONGTEXT,
  linkedin_url VARCHAR(500),
  profile_image_url VARCHAR(500),
  profile_image_key VARCHAR(500),
  total_bids_won INT DEFAULT 0,
  bids_won_this_month INT DEFAULT 0,
  has_special_event_participation BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  
  COMMENT='User profile information'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Degrees Table
CREATE TABLE IF NOT EXISTS degrees (
  id CHAR(36) PRIMARY KEY,
  profile_id CHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL COMMENT 'Degree title',
  university_url VARCHAR(500) NOT NULL COMMENT 'University website URL',
  completion_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
  INDEX idx_profile_id (profile_id),
  
  COMMENT='User degrees'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Certifications Table
CREATE TABLE IF NOT EXISTS certifications (
  id CHAR(36) PRIMARY KEY,
  profile_id CHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL COMMENT 'Certification title',
  course_url VARCHAR(500) NOT NULL COMMENT 'Course/Certification URL',
  completion_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
  INDEX idx_profile_id (profile_id),
  
  COMMENT='Professional certifications'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Licenses Table
CREATE TABLE IF NOT EXISTS licenses (
  id CHAR(36) PRIMARY KEY,
  profile_id CHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL COMMENT 'License title',
  issuer_url VARCHAR(500) NOT NULL COMMENT 'License issuer URL',
  completion_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
  INDEX idx_profile_id (profile_id),
  
  COMMENT='Professional licenses'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Short Courses Table
CREATE TABLE IF NOT EXISTS short_courses (
  id CHAR(36) PRIMARY KEY,
  profile_id CHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  course_url VARCHAR(500) NOT NULL,
  completion_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
  INDEX idx_profile_id (profile_id),
  
  COMMENT='Short courses and training'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Employment History Table
CREATE TABLE IF NOT EXISTS employment_history (
  id CHAR(36) PRIMARY KEY,
  profile_id CHAR(36) NOT NULL,
  company VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current_position BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
  INDEX idx_profile_id (profile_id),
  
  COMMENT='Employment history'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bids Table
CREATE TABLE IF NOT EXISTS bids (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  bid_amount DECIMAL(10, 2) NOT NULL,
  bid_date DATE NOT NULL COMMENT 'Date when bid was placed',
  bid_status ENUM('pending', 'won', 'lost') DEFAULT 'pending',
  bid_round INT DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  
  UNIQUE KEY uq_user_bid_date (user_id, bid_date),
  INDEX idx_user_id (user_id),
  INDEX idx_bid_date (bid_date),
  INDEX idx_bid_status (bid_status),
  
  COMMENT='Blind bidding records'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- API Tokens Table
CREATE TABLE IF NOT EXISTS api_tokens (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  token VARCHAR(500) NOT NULL UNIQUE COMMENT 'API token (64 hex chars)',
  name VARCHAR(255) NOT NULL COMMENT 'Token name/description',
  last_used_at DATETIME,
  revoked_at DATETIME,
  expires_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  
  INDEX idx_user_id (user_id),
  INDEX idx_token (token),
  INDEX idx_revoked_at (revoked_at),
  
  COMMENT='API tokens for external integrations'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create views for analytics

-- Monthly bidding stats view
CREATE VIEW bid_monthly_stats AS
SELECT 
  YEAR(b.bid_date) as year,
  MONTH(b.bid_date) as month,
  b.user_id,
  u.email,
  COUNT(*) as total_bids,
  SUM(CASE WHEN b.bid_status = 'won' THEN 1 ELSE 0 END) as wins,
  MAX(b.bid_amount) as highest_bid,
  AVG(b.bid_amount) as avg_bid
FROM bids b
JOIN users u ON b.user_id = u.id
GROUP BY YEAR(b.bid_date), MONTH(b.bid_date), b.user_id, u.email;

-- Top bidders view
CREATE VIEW top_bidders AS
SELECT 
  p.user_id,
  u.email,
  u.first_name,
  u.last_name,
  p.total_bids_won,
  COUNT(b.id) as lifetime_bids,
  MAX(b.bid_amount) as max_bid_amount,
  AVG(b.bid_amount) as avg_bid_amount
FROM profiles p
JOIN users u ON p.user_id = u.id
LEFT JOIN bids b ON u.id = b.user_id
GROUP BY p.user_id, u.email, u.first_name, u.last_name
ORDER BY p.total_bids_won DESC;

-- Procedures

DELIMITER //

-- Procedure to reset monthly bid counts
CREATE PROCEDURE reset_monthly_bid_counts()
BEGIN
  UPDATE profiles 
  SET bids_won_this_month = 0;
END//

-- Procedure to select daily winner
CREATE PROCEDURE select_daily_winner(IN bid_date_input DATE)
BEGIN
  DECLARE winner_id CHAR(36);
  
  -- Get the highest bidder for the day
  SELECT user_id INTO winner_id
  FROM bids
  WHERE bid_date = bid_date_input 
    AND bid_status = 'pending'
  ORDER BY bid_amount DESC
  LIMIT 1;
  
  -- If winner found, update statuses
  IF winner_id IS NOT NULL THEN
    -- Mark winner
    UPDATE bids
    SET bid_status = 'won'
    WHERE bid_date = bid_date_input
      AND user_id = winner_id;
    
    -- Mark losers
    UPDATE bids
    SET bid_status = 'lost'
    WHERE bid_date = bid_date_input
      AND user_id != winner_id
      AND bid_status = 'pending';
    
    -- Update profile stats
    UPDATE profiles
    SET total_bids_won = total_bids_won + 1,
        bids_won_this_month = bids_won_this_month + 1
    WHERE user_id = winner_id;
  END IF;
END//

DELIMITER ;

-- Indexes for performance
CREATE INDEX idx_user_created_at ON users(created_at DESC);
CREATE INDEX idx_bid_date_status ON bids(bid_date DESC, bid_status);
CREATE INDEX idx_profile_total_wins ON profiles(total_bids_won DESC);

-- Sample data (optional)
-- INSERT INTO users VALUES 
-- ('550e8400-e29b-41d4-a716-446655440000', 'student@iit.edu', '$2a$10$...', 'John', 'Doe', 1, NULL, NULL, NULL, NULL, 1000.00, NULL, 1, NOW(), NOW());

-- Grant permissions (adjust username as needed)
-- GRANT ALL PRIVILEGES ON alumni_platform.* TO 'alumni_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Display table information
SELECT 'Database setup complete!' as status;
SELECT COUNT(*) as table_count FROM information_schema.tables WHERE table_schema = 'alumni_platform';
