let dataSiswa = [];
let indexEdit = null;

// Simpan atau Update Data
function simpanData() {
    const nama = document.getElementById("nama").value;
    const kelas = document.getElementById("kelas").value;
    const umur = document.getElementById("umur").value;
    const jk = document.getElementById("jenisKelamin").value;
    const tanggal = document.getElementById("tanggal").value;

    if (nama === "" || kelas === "" || umur === "" || jk === "" || tanggal === "") {
        alert("Semua data wajib diisi!");
        return;
    }

    const siswa = { nama, kelas, umur, jk, tanggal };

    if (indexEdit === null) {
        dataSiswa.push(siswa);
    } else {
        dataSiswa[indexEdit] = siswa;
        indexEdit = null;
    }

    resetForm();
    tampilkanData();
}

// Tampilkan Data ke Tabel
function tampilkanData() {
    const tabel = document.getElementById("tabelSiswa");
    tabel.innerHTML = "";

    if (dataSiswa.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="6" class="p-3 text-gray-500">Belum ada data</td>
            </tr>`;
        return;
    }

    dataSiswa.forEach((siswa, index) => {
        tabel.innerHTML += `
        <tr>
            <td class="border p-2">${siswa.nama}</td>
            <td class="border p-2">${siswa.kelas}</td>
            <td class="border p-2">${siswa.umur}</td>
            <td class="border p-2">${siswa.jk}</td>
            <td class="border p-2">${siswa.tanggal}</td>
            <td class="border p-2">
                <button onclick="editData(${index})"
                    class="bg-yellow-400 px-2 py-1 rounded text-sm">Edit</button>
                <button onclick="hapusData(${index})"
                    class="bg-red-500 text-white px-2 py-1 rounded text-sm">Hapus</button>
            </td>
        </tr>`;
    });
}

// Edit Data
function editData(index) {
    const siswa = dataSiswa[index];

    document.getElementById("nama").value = siswa.nama;
    document.getElementById("kelas").value = siswa.kelas;
    document.getElementById("umur").value = siswa.umur;
    document.getElementById("jenisKelamin").value = siswa.jk;
    document.getElementById("tanggal").value = siswa.tanggal;

    indexEdit = index;
}

// Hapus Data
function hapusData(index) {
    if (confirm("Yakin ingin menghapus data?")) {
        dataSiswa.splice(index, 1);
        tampilkanData();
    }
}

// Reset Form
function resetForm() {
    document.getElementById("nama").value = "";
    document.getElementById("kelas").value = "";
    document.getElementById("umur").value = "";
    document.getElementById("jenisKelamin").value = "";
    document.getElementById("tanggal").value = "";
}
