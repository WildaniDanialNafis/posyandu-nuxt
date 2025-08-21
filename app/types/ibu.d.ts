// types/ibu.d.ts
export interface IbuIdentitas {
  id: number
  ibu_id: number
  pendidikan?: string
  pekerjaan?: string
  agama?: string
  golongan_darah?: string
  status_perkawinan?: string
  jumlah_anak?: number
}

export interface Ibu {
  id: number
  nama: string
  nik: string
  tanggal_lahir: string
  alamat: string
  no_hp: string
  identitas?: IbuIdentitas
}
