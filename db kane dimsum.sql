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

-- Dumping data for table kane_dimsum_db.materials: ~5 rows (approximately)
INSERT INTO `materials` (`id`, `material_code`, `name`, `category`, `unit`, `minimum_stock`, `description`, `image`, `is_active`, `deleted_at`, `created_at`, `updated_at`) VALUES
	(24, 'BB001', 'Ayam Giling', 'Daging', 'kg', 30.000, NULL, '/uploads/materials/1796990345140-03e13f65-efae-44c4-8d02-3ba1037b379a.jpg', 1, NULL, '2026-12-11 11:59:05', '2026-12-11 11:59:05'),
	(25, 'BB002', 'Minyak Wijen', 'Bumbu', 'liter', 20.000, NULL, '/uploads/materials/1796990404951-afefaae8-9cd2-4358-a8b5-9c51cbe23667.jpeg', 1, NULL, '2026-12-11 12:00:04', '2026-12-11 12:00:18'),
	(28, 'BB003', 'Kulit Dimsum', 'Tepung', 'kg', 30.000, NULL, '/uploads/materials/1796994711561-a7746868-1dab-4b1f-a737-bee0ec2f65a7.jpg', 1, NULL, '2026-12-11 13:11:51', '2026-12-11 13:12:03'),
	(29, 'BB004', 'Saus Mentai', 'Bumbu', 'liter', 50.000, NULL, '/uploads/materials/1797052265650-ae851e13-f95b-4106-99c4-fa4d80798df9.jpeg', 1, NULL, '2026-12-12 05:11:05', '2026-12-12 05:11:05'),
	(30, 'BB005', 'anjay', 'Daging', 'kg', 1.000, NULL, NULL, 0, '2026-12-12 16:48:06', '2026-12-12 09:48:00', '2026-12-12 09:48:06');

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

-- Dumping data for table kane_dimsum_db.stock_batches: ~5 rows (approximately)
INSERT INTO `stock_batches` (`id`, `batch_code`, `material_id`, `source_transaction_id`, `batch_date`, `expiry_date`, `initial_quantity`, `remaining_quantity`, `created_at`, `updated_at`) VALUES
	(1, 'BATCH-202612-001', 24, 104, '2026-12-10', '2027-01-10', 50.000, 22.000, '2026-12-13 15:16:56', '2026-12-13 15:16:56'),
	(2, 'BATCH-202612-002', 25, 106, '2026-12-10', '2027-01-10', 35.000, 25.000, '2026-12-13 15:16:56', '2026-12-13 15:16:56'),
	(3, 'BATCH-202612-003', 28, 108, '2026-12-10', '2027-01-10', 60.000, 18.000, '2026-12-13 15:16:56', '2026-12-13 15:16:56'),
	(4, 'BATCH-202612-004', 29, 110, '2026-12-10', '2027-01-10', 70.000, 55.000, '2026-12-13 15:16:56', '2026-12-13 15:16:56'),
	(5, 'BATCH-202612-005', 30, 112, '2026-12-10', '2027-01-10', 5.000, 4.000, '2026-12-13 15:16:56', '2026-12-13 15:16:56');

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

-- Dumping data for table kane_dimsum_db.stock_opnames: ~1 rows (approximately)
INSERT INTO `stock_opnames` (`id`, `opname_code`, `opname_date`, `notes`, `status`, `adjustment_transaction_id`, `user_id`, `officer_name`, `confirmed_at`, `created_at`, `updated_at`) VALUES
	(65, 'OPN-202612-001', '2026-12-13 08:00:00', 'Stok opname mingguan dapur', 'CONFIRMED', NULL, 4, 'Admin Kane Dimsum', '2026-12-13 08:30:00', '2026-12-13 15:16:56', '2026-12-13 15:16:56');

-- Dumping structure for table kane_dimsum_db.stock_opname_details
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

-- Dumping data for table kane_dimsum_db.stock_opname_details: ~5 rows (approximately)
INSERT INTO `stock_opname_details` (`id`, `opname_id`, `material_id`, `system_quantity`, `physical_quantity`, `difference_quantity`, `unit`, `notes`, `created_at`) VALUES
	(1, 65, 24, 22.000, 22.000, 0.000, 'kg', 'Sesuai fisik', '2026-12-13 15:16:56'),
	(2, 65, 25, 25.000, 25.000, 0.000, 'liter', 'Sesuai fisik', '2026-12-13 15:16:56'),
	(3, 65, 28, 18.000, 18.000, 0.000, 'kg', 'Sesuai fisik', '2026-12-13 15:16:56'),
	(4, 65, 29, 55.000, 55.000, 0.000, 'liter', 'Sesuai fisik', '2026-12-13 15:16:56'),
	(5, 65, 30, 4.000, 4.000, 0.000, 'kg', 'Sesuai fisik', '2026-12-13 15:16:56');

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

-- Dumping data for table kane_dimsum_db.stock_transactions: ~10 rows (approximately)
INSERT INTO `stock_transactions` (`id`, `transaction_code`, `transaction_type`, `transaction_date`, `transaction_time`, `notes`, `supplier`, `user_id`, `created_at`) VALUES
	(104, 'IN-202612-001', 'STOCK_IN', '2026-12-10 09:00:00', '09:00:00', 'Restock awal Ayam Giling', 'PT Ayam Segar Abadi', 4, '2026-12-13 15:16:56'),
	(105, 'OUT-202612-001', 'STOCK_OUT', '2026-12-12 14:30:00', '14:30:00', 'Produksi Dimsum Ayam & Mentai', NULL, 4, '2026-12-13 15:16:56'),
	(106, 'IN-202612-002', 'STOCK_IN', '2026-12-10 09:00:00', '09:00:00', 'Restock awal Minyak Wijen', 'CV Sumber Minyak', 4, '2026-12-13 15:16:56'),
	(107, 'OUT-202612-002', 'STOCK_OUT', '2026-12-12 14:30:00', '14:30:00', 'Bumbu Adonan Dimsum', NULL, 4, '2026-12-13 15:16:56'),
	(108, 'IN-202612-003', 'STOCK_IN', '2026-12-10 09:00:00', '09:00:00', 'Restock awal Kulit Dimsum', 'Toko Kulit Jaya', 4, '2026-12-13 15:16:56'),
	(109, 'OUT-202612-003', 'STOCK_OUT', '2026-12-12 14:30:00', '14:30:00', 'Produksi Harian Dimsum', NULL, 4, '2026-12-13 15:16:56'),
	(110, 'IN-202612-004', 'STOCK_IN', '2026-12-10 09:00:00', '09:00:00', 'Restock awal Saus Mentai', 'PT Saus Nusantara', 4, '2026-12-13 15:16:56'),
	(111, 'OUT-202612-004', 'STOCK_OUT', '2026-12-12 14:30:00', '14:30:00', 'Topping Dimsum Mentai', NULL, 4, '2026-12-13 15:16:56'),
	(112, 'IN-202612-005', 'STOCK_IN', '2026-12-10 09:00:00', '09:00:00', 'Restock awal anjay', 'Supplier Umum', 4, '2026-12-13 15:16:56'),
	(113, 'OUT-202612-005', 'STOCK_OUT', '2026-12-12 14:30:00', '14:30:00', 'Pemakaian Dapur', NULL, 4, '2026-12-13 15:16:56');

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

-- Dumping data for table kane_dimsum_db.stock_transaction_details: ~10 rows (approximately)
INSERT INTO `stock_transaction_details` (`id`, `transaction_id`, `material_id`, `batch_id`, `quantity`, `unit`, `notes`, `created_at`) VALUES
	(1, 104, 24, 1, 50.000, 'kg', 'Penerimaan Ayam Giling', '2026-12-13 15:16:56'),
	(2, 105, 24, 1, 28.000, 'kg', 'Produksi Dimsum Ayam & Mentai', '2026-12-13 15:16:56'),
	(3, 106, 25, 2, 35.000, 'liter', 'Penerimaan Minyak Wijen', '2026-12-13 15:16:56'),
	(4, 107, 25, 2, 10.000, 'liter', 'Bumbu Adonan Dimsum', '2026-12-13 15:16:56'),
	(5, 108, 28, 3, 60.000, 'kg', 'Penerimaan Kulit Dimsum', '2026-12-13 15:16:56'),
	(6, 109, 28, 3, 42.000, 'kg', 'Produksi Harian Dimsum', '2026-12-13 15:16:56'),
	(7, 110, 29, 4, 70.000, 'liter', 'Penerimaan Saus Mentai', '2026-12-13 15:16:56'),
	(8, 111, 29, 4, 15.000, 'liter', 'Topping Dimsum Mentai', '2026-12-13 15:16:56'),
	(9, 112, 30, 5, 5.000, 'kg', 'Penerimaan anjay', '2026-12-13 15:16:56'),
	(10, 113, 30, 5, 1.000, 'kg', 'Pemakaian Dapur', '2026-12-13 15:16:56');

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
