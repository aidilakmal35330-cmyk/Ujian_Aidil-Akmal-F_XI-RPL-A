
// Mengambil data dari localStorage
let dataPeminjaman = JSON.parse(localStorage.getItem("dataPeminjaman")) || [];

// Menyimpan data
function simpanStorage() {
    localStorage.setItem(
        "dataPeminjaman",
        JSON.stringify(dataPeminjaman)
    );
}

// Menampilkan data peminjaman
function tampilkanPeminjaman() {

    let tabel = document.getElementById("daftarPeminjaman");

    tabel.innerHTML = "";

    dataPeminjaman.forEach((pinjam, index) => {

        tabel.innerHTML += `
            <tr class="border-b hover:bg-gray-100">

                <td class="p-4">${index + 1}</td>
                <td class="p-4">${pinjam.namaPeminjam}</td>
                <td class="p-4">${pinjam.kelas}</td>
                <td class="p-4">${pinjam.jumlah}</td>
                <td class="p-4">${pinjam.tanggalPinjam}</td>
                <td class="p-4">${pinjam.tanggalKembali}</td>

                <td class="p-4">
                    <span class="px-3 py-1 rounded-lg text-sm ${
                        pinjam.status === "Dipinjam"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }">
                        ${pinjam.status}
                    </span>
                </td>

                <td class="p-4 text-center whitespace-nowrap">

                    <button onclick="editPeminjaman(${index})"
                        class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">
                        Edit
                    </button>

                    <button onclick="hapusPeminjaman(${index})"
                        class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                        Hapus
                    </button>

                </td>

            </tr>
        `;
    });

    if (dataPeminjaman.length === 0) {

        tabel.innerHTML = `
            <tr>
                <td colspan="8" class="text-center p-6">
                    Belum ada data peminjaman
                </td>
            </tr>
        `;

    }
}

// Membuka form
function bukaForm() {

    document.getElementById("formPeminjaman").classList.remove("hidden");

    document.getElementById("judulForm").innerText = "Tambah Peminjaman";

    document.getElementById("formInput").reset();

    document.getElementById("indexPeminjaman").value = "";

}

// Menutup form
function tutupForm() {

    document.getElementById("formPeminjaman").classList.add("hidden");

}

// Tambah dan edit data
document.getElementById("formInput").addEventListener("submit", function(event) {

    event.preventDefault();

    let index = document.getElementById("indexPeminjaman").value;

    let tanggalPinjam = document.getElementById("tanggalPinjam").value;
    let tanggalKembali = document.getElementById("tanggalKembali").value;

    if (tanggalKembali < tanggalPinjam) {
        alert("Tanggal kembali tidak boleh sebelum tanggal pinjam!");
        return;
    }

    let pinjam = {

        namaPeminjam: document.getElementById("namaPeminjam").value,

        kelas: document.getElementById("kelas").value,

        jumlah: document.getElementById("jumlah").value,

        tanggalPinjam: tanggalPinjam,

        tanggalKembali: tanggalKembali,

        status: document.getElementById("status").value

    };

    if (index === "") {

        dataPeminjaman.push(pinjam);

        alert("Peminjaman berhasil ditambahkan!");

    } else {

        dataPeminjaman[index] = pinjam;

        alert("Data peminjaman berhasil diubah!");

    }

    simpanStorage();

    tutupForm();

    tampilkanPeminjaman();

});

// Edit peminjaman
function editPeminjaman(index) {

    let pinjam = dataPeminjaman[index];

    document.getElementById("formPeminjaman").classList.remove("hidden");

    document.getElementById("judulForm").innerText = "Edit Peminjaman";

    document.getElementById("indexPeminjaman").value = index;

    document.getElementById("namaPeminjam").value = pinjam.namaPeminjam;

    document.getElementById("kelas").value = pinjam.kelas;

    document.getElementById("jumlah").value = pinjam.jumlah;

    document.getElementById("tanggalPinjam").value = pinjam.tanggalPinjam;

    document.getElementById("tanggalKembali").value = pinjam.tanggalKembali;

    document.getElementById("status").value = pinjam.status;

}

// Hapus peminjaman
function hapusPeminjaman(index) {

    if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {

        dataPeminjaman.splice(index, 1);

        simpanStorage();

        tampilkanPeminjaman();

        alert("Data peminjaman berhasil dihapus!");

    }

}

// Menampilkan data pertama kali
tampilkanPeminjaman();