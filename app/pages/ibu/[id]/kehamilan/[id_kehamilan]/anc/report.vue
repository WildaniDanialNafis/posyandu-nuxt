<template>
  <div class="kartu-pemeriksaan-container">
    <div class="label-kanan-vertikal">
      <span class="highlight-red">Diisi langkah 1</span>
      <span class="highlight-orange">Diisi langkah 2</span>
      <span class="highlight-yellow">Diisi langkah 3</span>
      <span class="highlight-purple">Diisi langkah 4</span>
      <span class="highlight-blue">Diisi langkah 5</span>
    </div>

    <div class="header">
      KARTU BANTU PEMERIKSAAN IBU HAMIL/NIFAS/MENYUSUI<br>POSYANDU
    </div>

    <div class="section">
      <div>
        Nama: {{ ibu.nama || '' }}<br>
        NIK: {{ ibu.nik || '' }}<br>
        Tanggal Lahir / Umur:
        {{ ibu.tanggal_lahir ? formatTanggal(ibu.tanggal_lahir) : '-' }}
        / {{ ibu.umur ? ibu.umur + ' tahun' : '-' }}<br>
        Nama Suami: {{ ibu.nama_suami || '' }}<br>
        Alamat: Sidomukti RT 07 RW 2<br>
        No. HP: {{ ibu.no_hp || '' }}<br>
        <strong>I. Ibu Hamil</strong><br>
        Jarak anak sebelumnya dengan kehamilan saat ini: {{ kehamilan.jarak_kehamilan_bulan }}<br>
        Berat Badan: {{ kehamilan.berat_badan }} Kg
      </div>
      <div>
        Dusun/RT/RW: {{ ibu.dusun || '' }} / {{ ibu.rt || '' }} / {{ ibu.rw || '' }}<br>
        Desa/Kelurahan: {{ ibu.desa_kelurahan_nagari || '' }}<br>
        Kecamatan: {{ ibu.kecamatan || '' }}<br>
        Hamil anak ke: {{ kehamilan.hamil_anak_ke || '' }}<br>
        Tinggi Badan: {{ kehamilan.tinggi_badan || '' }} cm
      </div>
    </div>

    <div v-if="loading" class="loading">
      <p>Memuat data pemeriksaan...</p>
    </div>

    <table v-else>
      <thead>
        <!-- Header tingkat 1 -->
        <tr>
          <th rowspan="4" class="highlight-red">Waktu ke Posyandu<br>(tanggal/bulan/tahun)</th>
          <th rowspan="4" class="highlight-red">Usia Kehamilan<br>(Minggu ke..)</th>

          <th colspan="10" class="highlight-gray">
            Hasil Penimbangan/Pengukuran/Pemeriksaan
          </th>

          <th colspan="4" class="highlight-gray">
            Pemberian TTD & MT Bumil KEK
          </th>

          <th colspan="1" rowspan="2" class="highlight-gray">Kelas Ibu hamil</th>
          <th rowspan="4" class="highlight-blue">Edukasi yang<br>Diberikan</th>
          <th rowspan="4" class="highlight-blue">Rujuk<br>Pustu/<br>Puskesmas/<br>Rumah Sakit</th>
        </tr>

        <!-- Header tingkat 2 (sekarang menjadi kategori pengukuran) -->
        <tr>
          <th colspan="2" class="highlight-gray">Pengukuran Berat Badan</th>
          <th colspan="2" class="highlight-gray">Pengukuran LILA</th>
          <th colspan="2" class="highlight-gray">Pengukuran Tekanan Darah</th>
          <th colspan="4" class="highlight-gray">Skrining TBC</th>
          <th colspan="2" class="highlight-gray">Tablet Tambah Darah</th>
          <th colspan="2" class="highlight-gray">Makanan Tambahan KEK</th>
        </tr>

        <!-- Header tingkat 3 (sekarang menjadi instruksi/keterangan) -->
        <tr>
          <th colspan="6" class="highlight-gray" style="font-style: italic; font-size: 8pt;">
            (Jika hasil: <b>tidak/merah</b> maka rujuk ke Pustu / Puskesmas)
          </th>
          <th colspan="4" class="highlight-gray" style="font-style: italic; font-size: 8pt;">
            (Jika <b>2 gejala</b> terpenuhi maka <b>rujuk ke Pustu/Puskesmas</b>)
          </th>
          <th colspan="4" class="highlight-gray" style="font-style: italic; font-size: 8pt;">
            (Jika konsumsi <b>tidak setiap hari</b> maka berikan <u>edukasi</u>)
          </th>
          <th class="highlight-gray" style="font-style: italic; font-size: 8pt;">Jika <b>Tidak</b> berikan</th>
        </tr>

        <!-- Header tingkat 4 -->
        <tr class="number-row">
          <th class="highlight-orange">BB (Kg)</th>
          <th class="highlight-yellow">Sesuai kurva<br>Buku KIA<br><br>Ya<br>(hijau)/<br>Tidak<br>(merah)</th>
          <th class="highlight-orange">LILA<br>(cm)</th>
          <th class="highlight-yellow">&gt;23.5cm<br>(hijau) /<br>&lt;23.5cm<br>(merah)</th>
          <th class="highlight-orange">Sistole/<br>Diastole<br>(mm/Hg)</th>
          <th class="highlight-yellow">Sesuai kurva<br>Buku KIA<br><br>Ya<br>(hijau)/<br>Tidak<br>(merah)</th>

          <th class="highlight-blue">Batuk terus<br>menerus<br><br>Ya /<br>Tidak</th>
          <th class="highlight-blue">Demam<br>lebih dari<br>≥2 minggu<br><br>Ya /<br>Tidak</th>
          <th class="highlight-blue">BB tidak naik<br>atau turun<br>dalam 2 bulan<br>berturut-turut<br><br>Ya
            /<br>Tidak</th>
          <th class="highlight-blue">Kontak erat<br>dengan<br>Pasien TBC<br><br>Ya /<br>Tidak</th>

          <th class="highlight-blue">Jika nakes<br>memberikan<br>TTD<br><br>Tuliskan<br>jumlah tablet</th>
          <th class="highlight-blue">Konsumsi<br>Tablet<br>Tambah<br>Darah<br><br>Setiap hari /<br>Tidak
            setiap<br>hari</th>
          <th class="highlight-blue">Jika nakes<br>memberikan<br>MT Bumil<br>KEK,<br><br>Tuliskan<br>komposisi<br>dan
            jumlah<br>porsi</th>
          <th class="highlight-blue">Konsumsi<br>MT Bumil<br>KEK<br><br>Setiap hari /<br>Tidak Setiap<br>hari</th>

          <th class="highlight-blue">Mengikuti<br>kelas<br>Ibu<br><br>Ya /<br>Tidak</th>
        </tr>
        <tr class="number-row">
          <td class="highlight-gray">1</td>
          <td class="highlight-gray">2</td>
          <td class="highlight-gray">3</td>
          <td class="highlight-gray">4</td>
          <td class="highlight-gray">5</td>
          <td class="highlight-gray">6</td>
          <td class="highlight-gray">7</td>
          <td class="highlight-gray">8</td>
          <td class="highlight-gray">9</td>
          <td class="highlight-gray">10</td>
          <td class="highlight-gray">11</td>
          <td class="highlight-gray">12</td>
          <td class="highlight-gray">13</td>
          <td class="highlight-gray">14</td>
          <td class="highlight-gray">15</td>
          <td class="highlight-gray">16</td>
          <td class="highlight-gray">17</td>
          <td class="highlight-gray">18</td>
          <td class="highlight-gray">19</td>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pemeriksaan in pemeriksaanAnc" :key="pemeriksaan.id">
          <td>{{ pemeriksaan.tanggal ? formatTanggal(pemeriksaan.tanggal) : '-' }}</td>
          <td>{{ pemeriksaan.usia_kehamilan_minggu || '' }} minggu</td>
          <td>{{ pemeriksaan.bb || '' }}</td>
          <td>{{ pemeriksaan.bb_status || '' }}</td>
          <td>{{ pemeriksaan.lila || '' }}</td>
          <td>{{ pemeriksaan.lila_status || '' }}</td>
          <td>{{ pemeriksaan.tekanan_darah_sistolik || '' }} /
            {{ pemeriksaan.tekanan_darah_diastolik || '' }}</td>
          <td>{{ pemeriksaan.td_status || '' }}</td>
          <td>
            {{ pemeriksaan.batuk_terus === null ? '' : (pemeriksaan.batuk_terus ? 'Ya' : 'Tidak') }}
          </td>
          <td>
            {{ pemeriksaan.demam_2minggu === null ? '' : (pemeriksaan.demam_2minggu ? 'Ya' : 'Tidak') }}
          </td>
          <td>
            {{ pemeriksaan.bb_naik_turun === null ? '' : (pemeriksaan.bb_naik_turun ? 'Ya' : 'Tidak') }}
          </td>
          <td>
            {{ pemeriksaan.kontak_tbc === null ? '' : (pemeriksaan.kontak_tbc ? 'Ya' : 'Tidak') }}
          </td>
          <td>{{ pemeriksaan.jumlah_ttd || '' }}</td>
          <td>
            {{ pemeriksaan.konsumsi_ttd === null ? '' : (pemeriksaan.konsumsi_ttd ? 'Rutin' : 'Tidak Rutin') }}
          </td>
          <td>{{ pemeriksaan.komposisi_kek || '' }}</td>
          <td>
            {{ pemeriksaan.konsumsi_kek === null ? '' : (pemeriksaan.konsumsi_kek ? 'Setiap Hari' : 'Tidak Setiap Hari') }}
          </td>
          <td>
            {{ pemeriksaan.ikut_kelas_ibu === null ? '' : (pemeriksaan.ikut_kelas_ibu ? 'Ya' : 'Tidak') }}
          </td>
          <td>{{ pemeriksaan.edukasi || '' }}</td>
          <td>{{ pemeriksaan.rujukan || '' }}</td>
        </tr>

        <tr v-if="pemeriksaanAnc.length === 0">
          <td>.. ... 20..</td>
          <td>...... minggu</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'KartuPemeriksaanIbuHamil',
  props: {
    ibu: {
      type: Object,
      default: () => ({})
    },
    kehamilan: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      pemeriksaanAnc: [],
      loading: false,
      error: null
    }
  },
  async mounted() {
    await this.loadPemeriksaanData();
  },
  methods: {
    async loadPemeriksaanData() {
      this.loading = true;
      this.error = null;
      
      try {
        // Mengambil data pemeriksaan dari API
        const response = await this.$api.get(`/ibu/${this.$route.params.id}/kehamilan/${this.$route.params.id_kehamilan}/pemeriksaananc`);
        this.pemeriksaanAnc = response.data;
      } catch (err) {
        console.error('Gagal memuat data pemeriksaan:', err);
        this.error = 'Gagal memuat data pemeriksaan';
      } finally {
        this.loading = false;
      }
    },
    
    formatTanggal(tanggal) {
      if (!tanggal) return '-';
      
      const options = { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
      };
      
      return new Date(tanggal).toLocaleDateString('id-ID', options);
    }
  }
}
</script>

<style scoped>
/* Reset untuk iframe */
.kartu-pemeriksaan-container {
  margin: 0;
  padding: 20px;
  width: 100%;
  overflow-x: hidden;
  font-family: Arial, sans-serif;
  font-size: 10pt;
  position: relative;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
  box-sizing: border-box;
}

.header {
  text-align: center;
  font-weight: bold;
  font-size: 12pt;
  margin-bottom: 8px;
  page-break-after: avoid;
}

.section {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  page-break-inside: avoid;
}

.section div {
  width: 49%;
  line-height: 1.6;
}

.label-kanan-vertikal {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  page-break-inside: avoid;
}

.label-kanan-vertikal span {
  padding: 2px 6px;
  font-size: 9pt;
  border-radius: 3px;
}

/* Warna sesuai instruksi */
.highlight-red {
  background-color: #f8d7da;
}

.highlight-orange {
  background-color: #ffe5b4;
}

.highlight-yellow {
  background-color: #fff9c4;
}

.highlight-purple {
  background-color: #ede7f6;
}

.highlight-blue {
  background-color: #d3e5f2;
}

.highlight-gray {
  background-color: #e3e7ea;
}

table {
  border-collapse: separate;
  width: 100%;
  table-layout: fixed;
  border-spacing: 2px;
  page-break-inside: avoid;
  max-width: 100%;
}

th, td {
  border: 1px solid black;
  padding: 4px;
  text-align: center;
  vertical-align: middle;
  font-size: 9pt;
  height: 28px;
  word-break: break-word;
  background-clip: padding-box;
  page-break-inside: avoid;
}

.number-row th {
  font-weight: normal;
}

.loading {
  text-align: center;
  padding: 20px;
  font-style: italic;
  color: #666;
}

/* Tambahan untuk memastikan tampilan di iframe */
@media screen {
  .kartu-pemeriksaan-container {
    zoom: 1;
    transform-origin: 0 0;
  }
}

@media print {
  .kartu-pemeriksaan-container {
    width: 100%;
    margin: 0;
    padding: 0;
  }
  
  .label-kanan-vertikal {
    position: absolute;
    top: 5px;
    right: 5px;
  }
}
</style>