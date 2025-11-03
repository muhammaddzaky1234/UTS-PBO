// Superclass: Jenis Cuti
class Cuti {
  constructor(nama, maxKuota) {
    this.nama = nama;
    this.maxKuota = maxKuota;
  }

  ajukanCuti(hari) {
    if (hari > this.maxKuota) {
      return `Kuota anda tidak cukup untuk mengajukan ${this.nama} (${hari} hari diminta, max ${this.maxKuota} hari)`;
    } else {
      return `Pengajuan ${this.nama} selama ${hari} hari disetujui.`;
    }
  }
}

// Subclass: jenis-jenis cuti
class CutiTahunan extends Cuti {
  constructor() {
    super("Cuti Tahunan", 12);
  }
}

class CutiSakit extends Cuti {
  constructor() {
    super("Cuti Sakit", 2);
  }
}

class CutiMelahirkan extends Cuti {
  constructor() {
    super("Cuti Melahirkan", 90);
  }
}

// Contoh penggunaan sistem
console.log("=== Sistem Pengajuan Cuti Karyawan ===\n");

// Membuat objek cuti
const cutiTahunan = new CutiTahunan();
const cutiSakit = new CutiSakit();
const cutiMelahirkan = new CutiMelahirkan();

// Simulasi pengajuan cuti
console.log(cutiTahunan.ajukanCuti(5));    // valid
console.log(cutiTahunan.ajukanCuti(15));   // melebihi kuota
console.log(cutiSakit.ajukanCuti(1));      // valid
console.log(cutiSakit.ajukanCuti(3));      // melebihi kuota
console.log(cutiMelahirkan.ajukanCuti(90)); // valid
console.log(cutiMelahirkan.ajukanCuti(100)); // melebihi kuota
