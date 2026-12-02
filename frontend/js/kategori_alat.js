
// Mengambil data kategori dari localStorage
let dataKategori = JSON.parse(localStorage.getItem("dataKategori")) || [
    {
        nama: "Komputer",
        keterangan: "Peralatan komputer"
    },
    {
        nama: "Elektronik",
        keterangan: "Peralatan elektronik"
    },
    {
        nama: "Peralatan Praktik",
        keterangan: "Alat untuk kegiatan praktik"
    }
];

// Menyimpan data
function simpanStorage() {
    localStorage.setItem("dataKategori", JSON.stringify(dataKategori));
}

// Menampilkan kategori
function tampilkanKategori() {

    let tabel = document.getElementById("daftarKategori");

    tabel.innerHTML = "";

    dataKategori.forEach((kategori, index) => {

        tabel.innerHTML += `
            <tr class="border-b hover:bg-gray-100">
                <td class="p-4">${index + 1}</td>
                <td class="p-4 font-semibold">${kategori.nama}</td>
                <td class="p-4">${kategori.keterangan}</td>

                <td class="p-4 text-center whitespace-nowrap">
                    <button onclick="editKategori(${index})"
                        class="bg-yellow-500 text-white px-3 py-1 rounded">
                        Edit
                    </button>

                    <button onclick="hapusKategori(${index})"
                        class="bg-red-500 text-white px-3 py-1 rounded">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    if (dataKategori.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="4" class="text-center p-6">
                    Belum ada kategori
                </td>
            </tr>
        `;
    }
}

// Membuka form
function bukaForm() {

    document.getElementById("formKategori").classList.remove("hidden");

    document.getElementById("judulForm").innerText = "Tambah Kategori";

    document.getElementById("formInput").reset();

    document.getElementById("indexKategori").value = "";
}

// Menutup form
function tutupForm() {
    document.getElementById("formKategori").classList.add("hidden");
}

// Menambah dan mengedit kategori
document.getElementById("formInput").addEventListener("submit", function(event) {

    event.preventDefault();

    let index = document.getElementById("indexKategori").value;

    let kategori = {
        nama: document.getElementById("namaKategori").value,
        keterangan: document.getElementById("keterangan").value
    };

    if (index === "") {

        dataKategori.push(kategori);

        alert("Kategori berhasil ditambahkan!");

    } else {

        dataKategori[index] = kategori;

        alert("Kategori berhasil diubah!");

    }

    simpanStorage();

    tutupForm();

    tampilkanKategori();

});

// Edit kategori
function editKategori(index) {

    let kategori = dataKategori[index];

    document.getElementById("formKategori").classList.remove("hidden");

    document.getElementById("judulForm").innerText = "Edit Kategori";

    document.getElementById("indexKategori").value = index;

    document.getElementById("namaKategori").value = kategori.nama;

    document.getElementById("keterangan").value = kategori.keterangan;

}

// Hapus kategori
function hapusKategori(index) {

    if (confirm("Yakin ingin menghapus kategori ini?")) {

        dataKategori.splice(index, 1);

        simpanStorage();

        tampilkanKategori();

        alert("Kategori berhasil dihapus!");

    }

}

// Menampilkan data pertama kali
tampilkanKategori();