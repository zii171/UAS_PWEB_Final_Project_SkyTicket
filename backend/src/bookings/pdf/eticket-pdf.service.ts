import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import * as QRCode from 'qrcode';
import { Booking } from '../entities/booking.entity';

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

@Injectable()
export class ETicketPdfService {
  async generate(booking: Booking): Promise<Buffer> {
    const qrDataUrl = await QRCode.toDataURL(
      `SKYTICKET-BOOKING:${booking.bookingCode}`,
      { margin: 1, width: 160 },
    );
    const qrBuffer = Buffer.from(qrDataUrl.split(',')[1], 'base64');

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      const flight = booking.flight;

      doc
        .fillColor('#024590')
        .fontSize(24)
        .font('Helvetica-Bold')
        .text('SkyTicket', 50, 50);
      doc
        .fillColor('#707577')
        .fontSize(10)
        .font('Helvetica')
        .text('E-Ticket Elektronik / Boarding Pass', 50, 78);

      doc.moveTo(50, 100).lineTo(545, 100).strokeColor('#CDD0D1').stroke();

      doc
        .fillColor('#242628')
        .fontSize(12)
        .font('Helvetica-Bold')
        .text(`Kode Booking: ${booking.bookingCode}`, 50, 115);

      doc
        .fontSize(18)
        .fillColor('#024590')
        .text(
          `${flight.originCity} (${flight.originCode})  ->  ${flight.destinationCity} (${flight.destinationCode})`,
          50,
          140,
        );

      doc
        .fontSize(10)
        .fillColor('#4F5254')
        .font('Helvetica')
        .text(`Maskapai: ${flight.airline} (${flight.flightNumber})`, 50, 168)
        .text(`Tanggal Berangkat: ${flight.departureDate}  Jam: ${flight.departureTime}`, 50, 184)
        .text(`Kelas: ${flight.seatClass}`, 50, 200);

      if (flight.returnDate) {
        doc.text(`Tanggal Kembali: ${flight.returnDate}`, 50, 216);
      }

      doc.image(qrBuffer, 430, 140, { width: 100 });
      doc
        .fontSize(8)
        .fillColor('#A2A6A8')
        .text('QR Code Dummy', 430, 245, { width: 100, align: 'center' });

      doc.moveTo(50, 270).lineTo(545, 270).strokeColor('#CDD0D1').stroke();

      doc
        .fillColor('#242628')
        .font('Helvetica-Bold')
        .fontSize(12)
        .text('Data Penumpang', 50, 285);

      let y = 310;
      (booking.passengers || []).forEach((p, idx) => {
        doc
          .font('Helvetica')
          .fontSize(10)
          .fillColor('#242628')
          .text(`${idx + 1}. ${p.name}`, 50, y)
          .fillColor('#707577')
          .text(`NIK/Paspor: ${p.idNumber}  |  Kewarganegaraan: ${p.nationality}  |  Kursi: ${p.seatPreference}`, 65, y + 14);
        y += 34;
      });

      doc.moveTo(50, y + 10).lineTo(545, y + 10).strokeColor('#CDD0D1').stroke();

      y += 25;
      doc
        .font('Helvetica-Bold')
        .fontSize(12)
        .fillColor('#242628')
        .text('Ringkasan Pembayaran', 50, y);

      y += 22;
      const rows: [string, string][] = [
        ['Subtotal Tiket', formatRupiah(Number(booking.subtotal))],
        ['Pajak & Biaya Layanan', formatRupiah(Number(booking.taxAmount))],
        ['Tambahan (Add-ons)', formatRupiah(Number(booking.addOnsTotal))],
        ['Diskon', `- ${formatRupiah(Number(booking.discountAmount))}`],
      ];
      rows.forEach(([label, value]) => {
        doc.font('Helvetica').fontSize(10).fillColor('#4F5254').text(label, 50, y);
        doc.text(value, 400, y, { width: 145, align: 'right' });
        y += 16;
      });

      doc
        .font('Helvetica-Bold')
        .fontSize(12)
        .fillColor('#024590')
        .text('Total Dibayar', 50, y + 4)
        .text(formatRupiah(Number(booking.totalPrice)), 400, y + 4, { width: 145, align: 'right' });

      doc
        .fontSize(8)
        .fillColor('#A2A6A8')
        .text(
          'E-tiket ini adalah dokumen elektronik hasil pembelajaran (tugas kuliah), bukan tiket penerbangan resmi.',
          50,
          750,
          { width: 495, align: 'center' },
        );

      doc.end();
    });
  }
}