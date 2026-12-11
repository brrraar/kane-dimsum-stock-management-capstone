-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 11, 2026 at 02:23 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kane_dimsum_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `materials`
--

CREATE TABLE `materials` (
  `id` bigint(20) UNSIGNED NOT NULL,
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
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ;

--
-- Dumping data for table `materials`
--

INSERT INTO `materials` (`id`, `material_code`, `name`, `category`, `unit`, `minimum_stock`, `description`, `image`, `is_active`, `deleted_at`, `created_at`, `updated_at`) VALUES
(24, 'BB001', 'Ayam Giling', 'Daging', 'kg', 30.000, NULL, '/uploads/materials/1796990345140-03e13f65-efae-44c4-8d02-3ba1037b379a.jpg', 1, NULL, '2026-12-11 11:59:05', '2026-12-11 11:59:05'),
(25, 'BB002', 'Minyak Wijen', 'Bumbu', 'liter', 20.000, NULL, '/uploads/materials/1796990404951-afefaae8-9cd2-4358-a8b5-9c51cbe23667.jpeg', 1, NULL, '2026-12-11 12:00:04', '2026-12-11 12:00:18'),
(28, 'BB003', 'Kulit Dimsum', 'Tepung', 'kg', 30.000, NULL, '/uploads/materials/1796994711561-a7746868-1dab-4b1f-a737-bee0ec2f65a7.jpg', 1, NULL, '2026-12-11 13:11:51', '2026-12-11 13:12:03');

-- --------------------------------------------------------

--
-- Table structure for table `stock_batches`
--

CREATE TABLE `stock_batches` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `batch_code` varchar(50) DEFAULT NULL,
  `material_id` bigint(20) UNSIGNED NOT NULL,
  `source_transaction_id` bigint(20) UNSIGNED NOT NULL,
  `batch_date` date NOT NULL,
  `expiry_date` date DEFAULT NULL,
  `initial_quantity` decimal(15,3) NOT NULL,
  `remaining_quantity` decimal(15,3) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ;

--
-- Dumping data for table `stock_batches`
--

INSERT INTO `stock_batches` (`id`, `batch_code`, `material_id`, `source_transaction_id`, `batch_date`, `expiry_date`, `initial_quantity`, `remaining_quantity`, `created_at`, `updated_at`) VALUES
(37, 'IN001-01', 28, 47, '2026-12-11', '2026-12-12', 50.000, 20.000, '2026-12-11 13:12:39', '2026-12-11 13:13:12'),
(38, NULL, 24, 49, '2026-12-11', NULL, 10.000, 10.000, '2026-12-11 13:13:50', '2026-12-11 13:13:50'),
(39, NULL, 25, 49, '2026-12-11', NULL, 300.000, 300.000, '2026-12-11 13:13:50', '2026-12-11 13:13:50'),
(40, NULL, 28, 49, '2026-12-11', NULL, 5.000, 5.000, '2026-12-11 13:13:50', '2026-12-11 13:13:50');

-- --------------------------------------------------------

--
-- Table structure for table `stock_opnames`
--

CREATE TABLE `stock_opnames` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `opname_code` varchar(50) NOT NULL,
  `opname_date` datetime NOT NULL DEFAULT current_timestamp(),
  `notes` text DEFAULT NULL,
  `status` enum('DRAFT','CONFIRMED','CANCELLED') NOT NULL DEFAULT 'DRAFT',
  `adjustment_transaction_id` bigint(20) UNSIGNED DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `officer_name` varchar(100) DEFAULT NULL,
  `confirmed_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stock_opnames`
--

INSERT INTO `stock_opnames` (`id`, `opname_code`, `opname_date`, `notes`, `status`, `adjustment_transaction_id`, `user_id`, `officer_name`, `confirmed_at`, `created_at`, `updated_at`) VALUES
(45, 'OPN001', '2026-12-11 00:00:00', NULL, 'CONFIRMED', 49, 4, 'asep', '2026-12-11 20:13:50', '2026-12-11 13:13:23', '2026-12-11 13:13:50');

-- --------------------------------------------------------

--
-- Table structure for table `stock_opname_details`
--

CREATE TABLE `stock_opname_details` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `opname_id` bigint(20) UNSIGNED NOT NULL,
  `material_id` bigint(20) UNSIGNED NOT NULL,
  `system_quantity` decimal(15,3) NOT NULL,
  `physical_quantity` decimal(15,3) DEFAULT NULL,
  `difference_quantity` decimal(15,3) DEFAULT NULL,
  `unit` varchar(20) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `stock_opname_details`
--

INSERT INTO `stock_opname_details` (`id`, `opname_id`, `material_id`, `system_quantity`, `physical_quantity`, `difference_quantity`, `unit`, `notes`, `created_at`) VALUES
(46, 45, 24, 0.000, 10.000, 10.000, 'kg', NULL, '2026-12-11 13:13:23'),
(47, 45, 25, 0.000, 300.000, 300.000, 'liter', NULL, '2026-12-11 13:13:23'),
(48, 45, 28, 20.000, 25.000, 5.000, 'kg', 'kesalahan input', '2026-12-11 13:13:23');

-- --------------------------------------------------------

--
-- Table structure for table `stock_transactions`
--

CREATE TABLE `stock_transactions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transaction_code` varchar(50) NOT NULL,
  `transaction_type` enum('STOCK_IN','STOCK_OUT','ADJUSTMENT') NOT NULL,
  `transaction_date` datetime NOT NULL DEFAULT current_timestamp(),
  `transaction_time` time DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `supplier` varchar(150) DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stock_transactions`
--

INSERT INTO `stock_transactions` (`id`, `transaction_code`, `transaction_type`, `transaction_date`, `transaction_time`, `notes`, `supplier`, `user_id`, `created_at`) VALUES
(47, 'IN001', 'STOCK_IN', '2026-12-11 00:00:00', '20:12:39', NULL, 'jaya jaya', 4, '2026-12-11 13:12:39'),
(48, 'OUT001', 'STOCK_OUT', '2026-12-11 00:00:00', '20:13:12', NULL, NULL, 4, '2026-12-11 13:13:12'),
(49, 'ADJ001', 'ADJUSTMENT', '2026-12-11 00:00:00', '20:13:50', 'Penyesuaian hasil stok opname OPN001', NULL, 4, '2026-12-11 13:13:50');

-- --------------------------------------------------------

--
-- Table structure for table `stock_transaction_details`
--

CREATE TABLE `stock_transaction_details` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transaction_id` bigint(20) UNSIGNED NOT NULL,
  `material_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` decimal(15,3) NOT NULL,
  `unit` varchar(20) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `stock_transaction_details`
--

INSERT INTO `stock_transaction_details` (`id`, `transaction_id`, `material_id`, `batch_id`, `quantity`, `unit`, `notes`, `created_at`) VALUES
(66, 47, 28, 37, 50.000, 'kg', NULL, '2026-12-11 13:12:39'),
(67, 48, 28, 37, 30.000, 'kg', NULL, '2026-12-11 13:13:12'),
(68, 49, 24, 38, 10.000, 'kg', 'Penyesuaian stok lebih dari opname OPN001', '2026-12-11 13:13:50'),
(69, 49, 25, 39, 300.000, 'liter', 'Penyesuaian stok lebih dari opname OPN001', '2026-12-11 13:13:50'),
(70, 49, 28, 40, 5.000, 'kg', 'Penyesuaian stok lebih dari opname OPN001', '2026-12-11 13:13:50');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `username`, `password`, `is_active`, `created_at`, `updated_at`) VALUES
(4, 'Admin Kane Dimsum', 'admin', '$2b$12$uaEM7RdENtZcH73yLI2ymevmcp1sn0MyyU7w.B2xpJ6Jzs4Ki6KkW', 1, '2026-12-09 09:56:03', '2026-12-09 09:56:03'),
(5, 'Pegawai', 'pegawai', '$2b$12$nn/7EDX.aP9eczVpzM.rd.XoqFtWvJA0u1flDXvj/t7cw73W4udK.', 1, '2026-12-09 09:56:33', '2026-12-09 09:56:33'),
(6, 'Dicoding', 'dicoding', '$2b$12$NBaSo0oewTCCmalvIqLHhe4q19Yd2dauY5NFcYvEs9r/XvwbzcyUC', 1, '2026-12-09 09:56:51', '2026-12-09 09:56:51');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `materials`
--
ALTER TABLE `materials`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `material_code` (`material_code`);

--
-- Indexes for table `stock_batches`
--
ALTER TABLE `stock_batches`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `batch_code` (`batch_code`),
  ADD KEY `fk_batch_transaction` (`source_transaction_id`),
  ADD KEY `idx_batch_fifo` (`material_id`,`batch_date`,`id`),
  ADD KEY `idx_batch_expiry` (`expiry_date`);

--
-- Indexes for table `stock_opnames`
--
ALTER TABLE `stock_opnames`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `opname_code` (`opname_code`),
  ADD KEY `fk_opname_user` (`user_id`),
  ADD KEY `fk_opname_adjustment` (`adjustment_transaction_id`),
  ADD KEY `idx_opname_date` (`opname_date`),
  ADD KEY `idx_opname_status` (`status`);

--
-- Indexes for table `stock_opname_details`
--
ALTER TABLE `stock_opname_details`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_opname_material` (`opname_id`,`material_id`),
  ADD KEY `idx_opname_detail_material` (`material_id`);

--
-- Indexes for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaction_code` (`transaction_code`),
  ADD KEY `idx_transaction_type` (`transaction_type`),
  ADD KEY `idx_transaction_date` (`transaction_date`),
  ADD KEY `idx_transaction_user` (`user_id`);

--
-- Indexes for table `stock_transaction_details`
--
ALTER TABLE `stock_transaction_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_detail_transaction` (`transaction_id`),
  ADD KEY `idx_detail_material` (`material_id`),
  ADD KEY `idx_detail_batch` (`batch_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `unique_users_username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `materials`
--
ALTER TABLE `materials`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stock_batches`
--
ALTER TABLE `stock_batches`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stock_opnames`
--
ALTER TABLE `stock_opnames`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `stock_opname_details`
--
ALTER TABLE `stock_opname_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50;

--
-- AUTO_INCREMENT for table `stock_transaction_details`
--
ALTER TABLE `stock_transaction_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `stock_batches`
--
ALTER TABLE `stock_batches`
  ADD CONSTRAINT `fk_batch_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_batch_transaction` FOREIGN KEY (`source_transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `stock_opnames`
--
ALTER TABLE `stock_opnames`
  ADD CONSTRAINT `fk_opname_adjustment` FOREIGN KEY (`adjustment_transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_opname_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `stock_opname_details`
--
ALTER TABLE `stock_opname_details`
  ADD CONSTRAINT `fk_opname_detail_header` FOREIGN KEY (`opname_id`) REFERENCES `stock_opnames` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_opname_detail_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  ADD CONSTRAINT `fk_transaction_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `stock_transaction_details`
--
ALTER TABLE `stock_transaction_details`
  ADD CONSTRAINT `fk_detail_batch` FOREIGN KEY (`batch_id`) REFERENCES `stock_batches` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detail_material` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detail_transaction` FOREIGN KEY (`transaction_id`) REFERENCES `stock_transactions` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
