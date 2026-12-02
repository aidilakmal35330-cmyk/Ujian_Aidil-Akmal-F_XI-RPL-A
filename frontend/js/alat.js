async function loadAlat() {
    try {
        const response = await fetch('http://localhost:5000/api/alat');
        const result = await response.json();
        console.log(result);
        const alatList.InnerHTML = '';
        if (result && result.length > 0) {
            let no = 1;
            result.forEach(alat => {
                const row =`
                <tr class="hover:bg-gray-100">`
            })
        }
    } catch (error) {
        console.error('Error fetching alat data:', error);
    }
} 