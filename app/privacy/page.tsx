import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { email } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy notice — Nabil Adib",
  description: "How this site collects and uses personal data, under Malaysia's Personal Data Protection Act 2010.",
  alternates: { canonical: "/privacy" },
};

// Written to the notice requirements of section 7 of the Personal Data Protection Act 2010 (PDPA),
// which asks for the notice in both Bahasa Malaysia and English. Keep both versions in step.
const UPDATED = "30 December 2026";

export default function Privacy() {
  const mail = <a href={`mailto:${email}`}>{email}</a>;
  return (
    <Legal title="Privacy notice" updated={UPDATED}>
      <p className="lang">English · <a href="#bm">Bahasa Malaysia</a></p>

      <h2>Who I am</h2>
      <p>This website (nabiladib.vercel.app) is the personal portfolio of Nabil Adib, a full stack developer based in Selangor, Malaysia. I am responsible for the personal data collected here. Contact me at {mail}.</p>

      <h2>What I collect</h2>
      <ul>
        <li><b>Contact form.</b> Your first name, last name, email address, phone number, the service you are interested in, and your message.</li>
        <li><b>Visitor count.</b> A single running total of visits. No personal data is stored with it. Your browser keeps a small marker for the current tab, so the same visit is not counted twice; it is deleted when you close the tab.</li>
        <li><b>Analytics.</b> Vercel Web Analytics and Speed Insights record anonymous, aggregated information such as pages viewed, country, device type and page speed. They do not use cookies and do not identify you.</li>
      </ul>
      <p>This site does not use advertising or tracking cookies.</p>

      <h2>Why I collect it</h2>
      <p>I use your contact details and message only to reply to your enquiry and to discuss possible work with you. Visit numbers and analytics help me understand how the site is used and keep it fast.</p>

      <h2>Required and optional information</h2>
      <p>First name, email address and message are required to send the form. Without them I cannot reply to you. Everything else is optional. You can also email me directly instead of using the form.</p>

      <h2>Who your data is shared with</h2>
      <p>I do not sell, rent or share your personal data for marketing. To run the site, it passes through these service providers, which may process it outside Malaysia, including in the United States:</p>
      <ul>
        <li><b>Vercel</b> hosts the website and provides the analytics.</li>
        <li><b>Resend</b> delivers contact form messages to my email inbox.</li>
        <li><b>Google (Gmail)</b> holds my email inbox.</li>
      </ul>
      <p>I may also disclose personal data if the law requires it.</p>

      <h2>How long I keep it</h2>
      <p>I keep enquiries for as long as needed to respond and for any work that follows, and delete them within 24 months of our last contact unless you ask me to delete them sooner.</p>

      <h2>How it is protected</h2>
      <p>The site is served over HTTPS, and access to messages and accounts is limited to me. No method of sending or storing data is completely secure, but I take reasonable steps to protect it.</p>

      <h2>Your rights</h2>
      <p>Under the PDPA you can ask to see the personal data I hold about you, correct it, withdraw your consent, or ask me to delete it. Email {mail} and I will respond within 21 days. I may need to confirm who you are first.</p>

      <h2>Changes</h2>
      <p>I may update this notice. The date at the top shows the latest version.</p>

      <hr />

      <section id="bm" lang="ms">
        <h2 className="ms">Notis privasi (Bahasa Malaysia)</h2>

        <h3>Siapa saya</h3>
        <p>Laman web ini (nabiladib.vercel.app) ialah portfolio peribadi Nabil Adib, pembangun full stack yang berpangkalan di Selangor, Malaysia. Saya bertanggungjawab ke atas data peribadi yang dikumpul di sini. Hubungi saya di {mail}.</p>

        <h3>Data yang dikumpul</h3>
        <ul>
          <li><b>Borang hubungan.</b> Nama pertama, nama akhir, alamat e-mel, nombor telefon, perkhidmatan yang diminati dan mesej anda.</li>
          <li><b>Kiraan pelawat.</b> Satu jumlah keseluruhan lawatan. Tiada data peribadi disimpan bersamanya. Pelayar anda menyimpan satu penanda kecil untuk tab semasa supaya lawatan yang sama tidak dikira dua kali; ia dipadam apabila tab ditutup.</li>
          <li><b>Analitik.</b> Vercel Web Analytics dan Speed Insights merekod maklumat tanpa nama dan agregat seperti halaman yang dilihat, negara, jenis peranti dan kelajuan halaman. Ia tidak menggunakan kuki dan tidak mengenal pasti anda.</li>
        </ul>
        <p>Laman ini tidak menggunakan kuki pengiklanan atau penjejakan.</p>

        <h3>Tujuan pengumpulan</h3>
        <p>Butiran hubungan dan mesej anda hanya digunakan untuk membalas pertanyaan anda dan membincangkan kerja yang berkaitan. Jumlah lawatan dan analitik membantu saya memahami penggunaan laman dan memastikannya pantas.</p>

        <h3>Maklumat wajib dan pilihan</h3>
        <p>Nama pertama, alamat e-mel dan mesej wajib diisi untuk menghantar borang. Tanpanya saya tidak dapat membalas anda. Maklumat lain adalah pilihan. Anda juga boleh menghubungi saya terus melalui e-mel.</p>

        <h3>Pihak yang menerima data</h3>
        <p>Saya tidak menjual, menyewa atau berkongsi data peribadi anda untuk pemasaran. Untuk mengendalikan laman ini, data melalui pembekal perkhidmatan berikut yang mungkin memprosesnya di luar Malaysia, termasuk di Amerika Syarikat:</p>
        <ul>
          <li><b>Vercel</b> mengehos laman web dan menyediakan analitik.</li>
          <li><b>Resend</b> menghantar mesej borang hubungan ke peti e-mel saya.</li>
          <li><b>Google (Gmail)</b> menyimpan peti e-mel saya.</li>
        </ul>
        <p>Saya juga mungkin mendedahkan data peribadi jika dikehendaki oleh undang-undang.</p>

        <h3>Tempoh penyimpanan</h3>
        <p>Pertanyaan disimpan selama yang diperlukan untuk membalas dan untuk sebarang kerja yang menyusul, dan dipadam dalam tempoh 24 bulan dari hubungan terakhir kita, melainkan anda meminta ia dipadam lebih awal.</p>

        <h3>Perlindungan data</h3>
        <p>Laman ini menggunakan HTTPS, dan akses kepada mesej dan akaun dihadkan kepada saya sahaja. Tiada kaedah penghantaran atau penyimpanan data yang selamat sepenuhnya, tetapi saya mengambil langkah yang munasabah untuk melindunginya.</p>

        <h3>Hak anda</h3>
        <p>Di bawah Akta Perlindungan Data Peribadi 2010, anda boleh meminta untuk melihat data peribadi anda yang saya simpan, membetulkannya, menarik balik persetujuan, atau meminta ia dipadam. E-mel {mail} dan saya akan membalas dalam tempoh 21 hari. Saya mungkin perlu mengesahkan identiti anda terlebih dahulu.</p>

        <h3>Perubahan</h3>
        <p>Notis ini mungkin dikemas kini. Tarikh di bahagian atas menunjukkan versi terkini.</p>
        <p className="note">Sekiranya terdapat percanggahan antara versi Bahasa Inggeris dan Bahasa Malaysia, versi Bahasa Inggeris akan diguna pakai.</p>
      </section>
    </Legal>
  );
}
