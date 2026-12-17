-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               10.4.32-MariaDB - mariadb.org binary distribution
-- Server OS:                    Win64
-- HeidiSQL Version:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for kane_dimsum_db
DROP DATABASE IF EXISTS `kane_dimsum_db`;
CREATE DATABASE IF NOT EXISTS `kane_dimsum_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;
USE `kane_dimsum_db`;

-- Dumping structure for table kane_dimsum_db.materials
DROP TABLE IF EXISTS `materials`;
CREATE TABLE IF NOT EXISTS `materials` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `material_code` varchar(30) NOT NULL,
  `name` varchar(100) NOT NULL,
  `category` varchar(100) NOT NULL,
  `unit` varchar(20) NOT NULL,
  `minimum_stock` decimal(15,3) NOT NULL DEFAULT 0.000,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `deleted_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `material_code` (`material_code`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Dumping structure for table kane_dimsum_db.notification_reads
DROP TABLE IF EXISTS `notification_reads`;
CREATE TABLE IF NOT EXISTS `notification_reads` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `notification_key` varchar(100) NOT NULL,
  `read_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_notification` (`user_id`,`notification_key`),
  KEY `idx_notification_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table kane_dimsum_db.notification_reads: ~0 rows (approximately)

-- Dumping structure for table kane_dimsum_db.stock_batches
DROP TABLE IF EXISTS `stock_batches`;
CREATE TABLE IF NOT EXISTS `stock_batches` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `batch_code` varchar(50) DEFAULT NULL,
  `material_id` bigint(20) unsigned NOT NULL,
  `source_transaction_id` bigint(20) unsigned NOT NULL,
  `batch_date` date NOT NULL,
  `expiry_date` date DEFAULT NULL,
  `initial_quantity` decimal(15,3) NOT NULL,
  `remaining_quantity` decimal(15,3) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `batch_code` (`batch_code`),
  KEY `fk_batch_transaction` (`source_transaction_id`),
  KEY `idx_batch_fifo` (`material_id`,`batch_date`,`id`),
  KEY `idx_batch_expiry` (`expiry_date`),
  CONSTRAINT `fk_batch_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_batch_transaction` FOREIGN KEY (`source_transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping structure for table kane_dimsum_db.stock_opnames
DROP TABLE IF EXISTS `stock_opnames`;
CREATE TABLE IF NOT EXISTS `stock_opnames` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `opname_code` varchar(50) NOT NULL,
  `opname_date` datetime NOT NULL DEFAULT current_timestamp(),
  `notes` text DEFAULT NULL,
  `status` enum('DRAFT','CONFIRMED','CANCELLED') NOT NULL DEFAULT 'DRAFT',
  `adjustment_transaction_id` bigint(20) unsigned DEFAULT NULL,
  `user_id` bigint(20) unsigned NOT NULL,
  `officer_name` varchar(100) DEFAULT NULL,
  `confirmed_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `opname_code` (`opname_code`),
  KEY `fk_opname_user` (`user_id`),
  KEY `fk_opname_adjustment` (`adjustment_transaction_id`),
  KEY `idx_opname_date` (`opname_date`),
  KEY `idx_opname_status` (`status`),
  CONSTRAINT `fk_opname_adjustment` FOREIGN KEY (`adjustment_transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_opname_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


DROP TABLE IF EXISTS `stock_opname_details`;
CREATE TABLE IF NOT EXISTS `stock_opname_details` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `opname_id` bigint(20) unsigned NOT NULL,
  `material_id` bigint(20) unsigned NOT NULL,
  `system_quantity` decimal(15,3) NOT NULL,
  `physical_quantity` decimal(15,3) DEFAULT NULL,
  `difference_quantity` decimal(15,3) DEFAULT NULL,
  `unit` varchar(20) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_opname_material` (`opname_id`,`material_id`),
  KEY `idx_opname_detail_material` (`material_id`),
  CONSTRAINT `fk_opname_detail_header` FOREIGN KEY (`opname_id`) REFERENCES `stock_opnames` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_opname_detail_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Dumping structure for table kane_dimsum_db.stock_transactions
DROP TABLE IF EXISTS `stock_transactions`;
CREATE TABLE IF NOT EXISTS `stock_transactions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `transaction_code` varchar(50) NOT NULL,
  `transaction_type` enum('STOCK_IN','STOCK_OUT','ADJUSTMENT') NOT NULL,
  `transaction_date` datetime NOT NULL DEFAULT current_timestamp(),
  `transaction_time` time DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `supplier` varchar(150) DEFAULT NULL,
  `user_id` bigint(20) unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `transaction_code` (`transaction_code`),
  KEY `idx_transaction_type` (`transaction_type`),
  KEY `idx_transaction_date` (`transaction_date`),
  KEY `idx_transaction_user` (`user_id`),
  CONSTRAINT `fk_transaction_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=114 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


-- Dumping structure for table kane_dimsum_db.stock_transaction_details
DROP TABLE IF EXISTS `stock_transaction_details`;
CREATE TABLE IF NOT EXISTS `stock_transaction_details` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `transaction_id` bigint(20) unsigned NOT NULL,
  `material_id` bigint(20) unsigned NOT NULL,
  `batch_id` bigint(20) unsigned DEFAULT NULL,
  `quantity` decimal(15,3) NOT NULL,
  `unit` varchar(20) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_detail_transaction` (`transaction_id`),
  KEY `idx_detail_material` (`material_id`),
  KEY `idx_detail_batch` (`batch_id`),
  CONSTRAINT `fk_detail_batch` FOREIGN KEY (`batch_id`) REFERENCES `stock_batches` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_detail_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_detail_transaction` FOREIGN KEY (`transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping structure for table kane_dimsum_db.users
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `unique_users_username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table kane_dimsum_db.users: ~3 rows (approximately)
INSERT INTO `users` (`id`, `name`, `username`, `password`, `is_active`, `created_at`, `updated_at`) VALUES
	(4, 'Admin Kane Dimsum', 'admin', '$2b$12$uWqaMxdexuRUmv/qQo4BxuOR5tVqNkolmWIbe..PMSFAwOzVBhJvO', 1, '2026-12-09 09:56:03', '2026-12-13 13:41:01'),
	(5, 'Pegawai', 'pegawai', '$2b$12$nn/7EDX.aP9eczVpzM.rd.XoqFtWvJA0u1flDXvj/t7cw73W4udK.', 1, '2026-12-09 09:56:33', '2026-12-09 09:56:33'),
	(6, 'Dicoding', 'dicoding', '$2b$12$NBaSo0oewTCCmalvIqLHhe4q19Yd2dauY5NFcYvEs9r/XvwbzcyUC', 1, '2026-12-09 09:56:51', '2026-12-09 09:56:51');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
