
let dataAlat = [
    {
        nama: "Laptop",
        kategori: "Komputer",
        jumlah: 10,
        kondisi: "Baik"
    },
    {
        nama: "Proyektor",
        kategori: "Elektronik",
        jumlah: 5,
        kondisi: "Baik"
    },
    {
        nama: "Mouse",
        kategori: "Komputer",
        jumlah: 20,
        kondisi: "Baik"
    }
];

// Menampilkan data alat
function tampilkanAlat() {

    let tabel = document.getElementById("daftarAlat");
    let keyword = document.getElementById("cari").value.toLowerCase();

    tabel.innerHTML = "";

    let hasil = dataAlat.filter(alat =>
        alat.nama.toLowerCase().includes(keyword)
    );

    hasil.forEach((alat) => {

        let index = dataAlat.indexOf(alat);

        tabel.innerHTML += `
            <tr class="border-b hover:bg-gray-100">
                <td class="p-4">${index + 1}</td>
                <td class="p-4 font-semibold">${alat.nama}</td>
                <td class="p-4">${alat.kategori}</td>
                <td class="p-4">${alat.jumlah}</td>
                <td class="p-4">${alat.kondisi}</td>

                <td class="p-4 text-center whitespace-nowrap">
                    <button onclick="editAlat(${index})"
                        class="bg-yellow-500 text-white px-3 py-1 rounded">
                        Edit
                    </button>

                    <button onclick="hapusAlat(${index})"
                        class="bg-red-500 text-white px-3 py-1 rounded">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    if (hasil.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="6" class="text-center p-6">
                    Data alat tidak ditemukan
                </td>
            </tr>
        `;
    }
}

// Membuka form
function bukaForm() {
    document.getElementById("formAlat").classList.remove("hidden");
    document.getElementById("judulForm").innerText = "Tambah Alat";
    document.getElementById("formInput").reset();
    document.getElementById("indexAlat").value = "";
}

// Menutup form
function tutupForm() {
    document.getElementById("formAlat").classList.add("hidden");
}

// Menambah dan mengedit data
document.getElementById("formInput").addEventListener("submit", function(event) {

    event.preventDefault();

    let index = document.getElementById("indexAlat").value;

    let alat = {
        nama: document.getElementById("nama").value,
        kategori: document.getElementById("kategori").value,
        jumlah: document.getElementById("jumlah").value,
        kondisi: document.getElementById("kondisi").value
    };

    if (index === "") {
        dataAlat.push(alat);
        alert("Alat berhasil ditambahkan!");
    } else {
        dataAlat[index] = alat;
        alert("Data berhasil diubah!");
    }

    tutupForm();
    tampilkanAlat();

});

// Mengedit data
function editAlat(index) {

    let alat = dataAlat[index];

    document.getElementById("formAlat").classList.remove("hidden");
    document.getElementById("judulForm").innerText = "Edit Alat";

    document.getElementById("indexAlat").value = index;
    document.getElementById("nama").value = alat.nama;
    document.getElementById("kategori").value = alat.kategori;
    document.getElementById("jumlah").value = alat.jumlah;
    document.getElementById("kondisi").value = alat.kondisi;

}

// Menghapus data
function hapusAlat(index) {

    if (confirm("Apakah Anda yakin ingin menghapus alat ini?")) {

        dataAlat.splice(index, 1);

        tampilkanAlat();

        alert("Data berhasil dihapus!");
    }

}

// Pencarian
document.getElementById("cari").addEventListener("keyup", tampilkanAlat);

// Menampilkan data pertama kali
tampilkanAlat();