-- Aviorr MySQL Database Schema
-- Import this into MySQL / phpMyAdmin when ready to switch from JSON mock storage.

CREATE DATABASE IF NOT EXISTS aviorr_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aviorr_db;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(140) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO categories (name, slug) VALUES
('Car Diffusers', 'car-diffusers'),
('Fragrances', 'fragrances');

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(180) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  name_ar VARCHAR(255) DEFAULT NULL,
  category VARCHAR(120) NOT NULL,
  notes VARCHAR(255) DEFAULT '',
  notes_ar VARCHAR(255) DEFAULT NULL,
  price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  original_price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  discount_label VARCHAR(64) DEFAULT '',
  offer_line VARCHAR(255) DEFAULT '',
  image VARCHAR(500) NOT NULL,
  gallery JSON DEFAULT NULL,
  sizes JSON DEFAULT NULL,
  description TEXT,
  description_ar TEXT,
  bullets JSON DEFAULT NULL,
  specs JSON DEFAULT NULL,
  stock INT NOT NULL DEFAULT 50,
  sold_qty INT NOT NULL DEFAULT 0,
  rating DECIMAL(2, 1) NOT NULL DEFAULT 4.5,
  enable_review TINYINT(1) NOT NULL DEFAULT 1,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_popular TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('Active', 'Draft') NOT NULL DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  country_code VARCHAR(10) DEFAULT '+971',
  phone VARCHAR(40) NOT NULL,
  country VARCHAR(100) DEFAULT 'United Arab Emirates',
  city VARCHAR(100) DEFAULT '',
  zip_code VARCHAR(30) DEFAULT '',
  full_address TEXT,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(64) PRIMARY KEY,
  user_email VARCHAR(190) NOT NULL,
  customer_name VARCHAR(190) NOT NULL,
  items JSON NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(80) DEFAULT 'Card',
  status ENUM('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  setting_key VARCHAR(100) PRIMARY KEY,
  setting_value JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
