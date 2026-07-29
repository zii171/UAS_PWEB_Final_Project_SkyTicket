-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 29 Jul 2026 pada 08.03
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `skyticket_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `flightId` int(11) NOT NULL,
  `adultCount` int(11) NOT NULL DEFAULT 1,
  `childCount` int(11) NOT NULL DEFAULT 0,
  `infantCount` int(11) NOT NULL DEFAULT 0,
  `totalPrice` decimal(12,2) NOT NULL,
  `status` enum('pending','confirmed','paid','expired','cancelled') NOT NULL DEFAULT 'pending',
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `bookingCode` varchar(20) NOT NULL,
  `contactName` varchar(100) DEFAULT NULL,
  `contactPhone` varchar(20) DEFAULT NULL,
  `contactEmail` varchar(150) DEFAULT NULL,
  `extraBaggage` tinyint(4) NOT NULL DEFAULT 0,
  `moneyBackGuarantee` tinyint(4) NOT NULL DEFAULT 0,
  `promoCode` varchar(30) DEFAULT NULL,
  `discountAmount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `subtotal` decimal(12,2) NOT NULL,
  `addOnsTotal` decimal(12,2) NOT NULL DEFAULT 0.00,
  `taxAmount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `paymentMethod` enum('bank_transfer','e_wallet','virtual_account','credit_card') DEFAULT NULL,
  `confirmedAt` timestamp NULL DEFAULT NULL,
  `paymentDeadline` timestamp NULL DEFAULT NULL,
  `paidAt` timestamp NULL DEFAULT NULL,
  `passengers` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`passengers`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `bookings`
--

INSERT INTO `bookings` (`id`, `userId`, `flightId`, `adultCount`, `childCount`, `infantCount`, `totalPrice`, `status`, `createdAt`, `bookingCode`, `contactName`, `contactPhone`, `contactEmail`, `extraBaggage`, `moneyBackGuarantee`, `promoCode`, `discountAmount`, `subtotal`, `addOnsTotal`, `taxAmount`, `paymentMethod`, `confirmedAt`, `paymentDeadline`, `paidAt`, `passengers`) VALUES
(1, 3, 5, 1, 0, 0, 1229000.00, 'paid', '2026-07-29 12:10:52.662381', 'SKY-XPQXK', 'fauzi', '08121314151617', 'fauzi2@gmail.com', 1, 1, '', 0.00, 980000.00, 200000.00, 49000.00, 'bank_transfer', '2026-07-29 05:11:11', '2026-07-29 06:11:11', '2026-07-29 05:12:24', NULL),
(2, 3, 6, 2, 1, 1, 4137500.00, 'paid', '2026-07-29 12:16:28.542757', 'SKY-4J8RJ', 'zan', '0821', 'fauzi@gmail.com', 1, 1, '', 0.00, 3750000.00, 200000.00, 187500.00, 'credit_card', '2026-07-29 05:16:44', '2026-07-29 06:16:44', '2026-07-29 05:18:24', NULL),
(3, 3, 1, 1, 0, 0, 1438676.00, 'confirmed', '2026-07-29 12:56:11.178287', 'SKY-OSKR0', NULL, NULL, NULL, 0, 0, NULL, 0.00, 1370168.00, 0.00, 68508.00, NULL, '2026-07-29 05:56:37', '2026-07-29 06:56:37', NULL, NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `flights`
--

CREATE TABLE `flights` (
  `id` int(11) NOT NULL,
  `airline` varchar(100) NOT NULL,
  `flightNumber` varchar(20) NOT NULL,
  `originCity` varchar(100) NOT NULL,
  `originCode` varchar(10) NOT NULL,
  `destinationCity` varchar(100) NOT NULL,
  `destinationCode` varchar(10) NOT NULL,
  `destinationCountry` varchar(100) NOT NULL,
  `tripType` enum('one_way','round_trip') NOT NULL DEFAULT 'one_way',
  `departureDate` date NOT NULL,
  `departureTime` varchar(10) NOT NULL,
  `returnDate` date DEFAULT NULL,
  `seatClass` enum('Economy','Premium Economy','Business') NOT NULL DEFAULT 'Economy',
  `price` decimal(12,2) NOT NULL,
  `availableSeats` int(11) NOT NULL DEFAULT 50,
  `isDomestic` tinyint(4) NOT NULL DEFAULT 1,
  `isPopular` tinyint(4) NOT NULL DEFAULT 0,
  `imageUrl` varchar(500) NOT NULL,
  `isDirect` tinyint(4) NOT NULL DEFAULT 1,
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `updatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  `durationMinutes` int(11) DEFAULT NULL,
  `refundable` tinyint(4) NOT NULL DEFAULT 0,
  `baggageKg` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `flights`
--

INSERT INTO `flights` (`id`, `airline`, `flightNumber`, `originCity`, `originCode`, `destinationCity`, `destinationCode`, `destinationCountry`, `tripType`, `departureDate`, `departureTime`, `returnDate`, `seatClass`, `price`, `availableSeats`, `isDomestic`, `isPopular`, `imageUrl`, `isDirect`, `createdAt`, `updatedAt`, `durationMinutes`, `refundable`, `baggageKg`) VALUES
(1, 'Garuda Indonesia', 'GA-402', 'Jakarta', 'CGK', 'Bali', 'DPS', 'Indonesia', 'one_way', '2026-09-29', '07:15', NULL, 'Economy', 1370168.00, 42, 1, 0, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', 1, '2026-07-28 22:30:28.100317', '2026-07-28 23:51:38.064682', NULL, 0, NULL),
(2, 'Lion Air', 'JT-780', 'Jakarta', 'CGK', 'Bali', 'DPS', 'Indonesia', 'one_way', '2026-09-15', '10:30', NULL, 'Economy', 1420000.00, 35, 1, 0, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', 1, '2026-07-28 22:30:28.107523', '2026-07-28 23:52:16.983686', NULL, 0, NULL),
(3, 'Citilink', 'QG-934', 'Jakarta', 'CGK', 'Bali', 'DPS', 'Indonesia', 'one_way', '2026-09-25', '14:00', NULL, 'Economy', 1439400.00, 28, 1, 0, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', 1, '2026-07-28 22:30:28.115145', '2026-07-28 23:52:24.516723', NULL, 0, NULL),
(4, 'Batik Air', 'ID-6890', 'Jakarta', 'CGK', 'Bali', 'DPS', 'Indonesia', 'one_way', '2026-07-29', '19:20', NULL, 'Economy', 1444000.00, 50, 1, 0, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', 1, '2026-07-28 22:30:28.116742', '2026-07-28 23:52:31.153764', NULL, 0, NULL),
(5, 'Garuda Indonesia', 'GA-212', 'Jakarta', 'CGK', 'Yogyakarta', 'YIA', 'Indonesia', 'round_trip', '2026-08-12', '08:45', '2026-08-15', 'Economy', 980000.00, 40, 1, 0, 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07', 1, '2026-07-28 22:30:28.118416', '2026-07-28 22:30:28.118416', NULL, 0, NULL),
(6, 'Lion Air', 'JT-330', 'Jakarta', 'CGK', 'Medan', 'KNO', 'Indonesia', 'round_trip', '2026-08-05', '06:00', '2026-08-12', 'Economy', 1250000.00, 33, 1, 0, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRchDGrvMlEmrPoqa6tB0Ul51GII_jDlRsHAgeHi4MP-A&s=10', 1, '2026-07-28 22:30:28.119981', '2026-07-29 12:10:25.000000', NULL, 0, NULL),
(7, 'Scoot', 'TR-188', 'Jakarta', 'CGK', 'Singapore', 'SIN', 'Singapura', 'round_trip', '2026-08-04', '09:10', '2026-08-07', 'Economy', 924310.00, 45, 0, 1, 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd', 1, '2026-07-28 22:30:28.121350', '2026-07-28 22:30:28.121350', NULL, 0, NULL),
(8, 'AirAsia Indonesia', 'QZ-502', 'Jakarta', 'CGK', 'Kuala Lumpur', 'KUL', 'Malaysia', 'round_trip', '2026-08-27', '11:25', '2026-09-01', 'Economy', 886300.00, 38, 0, 1, 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07', 1, '2026-07-28 22:30:28.122433', '2026-07-28 22:30:28.122433', NULL, 0, NULL),
(9, 'AirAsia Indonesia', 'QZ-780', 'Jakarta', 'CGK', 'Penang', 'PEN', 'Malaysia', 'round_trip', '2026-08-30', '13:15', '2026-09-06', 'Economy', 1146500.00, 30, 0, 1, 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3', 1, '2026-07-28 22:30:28.124350', '2026-07-28 22:30:28.124350', NULL, 0, NULL),
(10, 'Thai Lion Air', 'SL-206', 'Jakarta', 'CGK', 'Bangkok', 'DMK', 'Thailand', 'round_trip', '2026-08-19', '15:40', '2026-08-22', 'Economy', 3948489.00, 25, 0, 1, 'https://images.unsplash.com/photo-1508009603885-50cf7c579365', 0, '2026-07-28 22:30:28.125928', '2026-07-28 22:30:28.125928', NULL, 0, NULL),
(11, 'Korean Air', 'KE-628', 'Jakarta', 'CGK', 'Seoul', 'SEOA', 'Korea Selatan', 'round_trip', '2026-08-03', '23:15', '2026-08-07', 'Economy', 4391210.00, 20, 0, 1, 'https://images.unsplash.com/photo-1517154421773-0529f29ea451', 1, '2026-07-28 22:30:28.127008', '2026-07-28 22:30:28.127008', NULL, 0, NULL),
(12, 'Scoot', 'TR-899', 'Jakarta', 'CGK', 'Singapore', 'SIN', 'Singapura', 'one_way', '2026-08-05', '17:00', NULL, 'Economy', 2511400.00, 40, 0, 1, 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd', 1, '2026-07-28 22:30:28.127857', '2026-07-28 22:30:28.127857', NULL, 0, NULL),
(13, 'Eurowings', 'IATA EW-110', 'Jakarta', 'CGK', 'Frankfurt', 'FRA ', 'Jerman', 'one_way', '2026-08-01', '03:00', NULL, 'Business', 5200000.00, 50, 1, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-c4qsFCLS8sedqah9_H_jnbAQoaUgaV6OPj8rF56nFw&s=10', 1, '2026-07-29 12:59:34.497025', '2026-07-29 12:59:55.000000', NULL, 0, NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `promo_codes`
--

CREATE TABLE `promo_codes` (
  `id` int(11) NOT NULL,
  `code` varchar(30) NOT NULL,
  `description` varchar(150) NOT NULL,
  `discountType` enum('percentage','fixed') NOT NULL DEFAULT 'percentage',
  `discountValue` decimal(12,2) NOT NULL,
  `maxDiscount` decimal(12,2) DEFAULT NULL,
  `isActive` tinyint(4) NOT NULL DEFAULT 1,
  `expiresAt` date DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `promo_codes`
--

INSERT INTO `promo_codes` (`id`, `code`, `description`, `discountType`, `discountValue`, `maxDiscount`, `isActive`, `expiresAt`, `createdAt`) VALUES
(1, 'SKYHEMAT10', 'Diskon 10% untuk semua penerbangan (maks Rp150.000)', 'percentage', 10.00, 150000.00, 1, NULL, '2026-07-29 10:25:36.694695'),
(2, 'SKYFLAT50K', 'Potongan langsung Rp50.000', 'fixed', 50000.00, NULL, 1, NULL, '2026-07-29 10:25:36.698364');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `createdAt`) VALUES
(1, 'Admin SkyTicket', 'admin@skyticket.com', '$2b$10$Vp8ItXMUatsccmVIeVD4I.02vdMzTH8GuqQlOT71xYtM2KYuxuV7W', 'admin', '2026-07-28 22:30:28.187981'),
(3, 'fauzi', 'fauzi2@gmail.com', '$2b$10$VRMxo40NcS6snL1eABstc.xbicUJFm.A5Pv0E7j0nFkQ7pbtKaLB2', 'user', '2026-07-28 22:34:58.519856');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDX_4518ea74b559982127da726e89` (`bookingCode`),
  ADD KEY `FK_38a69a58a323647f2e75eb994de` (`userId`),
  ADD KEY `FK_8e34040f209418864d80f64d5fa` (`flightId`);

--
-- Indeks untuk tabel `flights`
--
ALTER TABLE `flights`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `promo_codes`
--
ALTER TABLE `promo_codes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDX_2f096c406a9d9d5b8ce204190c` (`code`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `IDX_97672ac88f789774dd47f7c8be` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT untuk tabel `flights`
--
ALTER TABLE `flights`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT untuk tabel `promo_codes`
--
ALTER TABLE `promo_codes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `FK_38a69a58a323647f2e75eb994de` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_8e34040f209418864d80f64d5fa` FOREIGN KEY (`flightId`) REFERENCES `flights` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
