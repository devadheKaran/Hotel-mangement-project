const hotelDataKey = 'shivneri_bookings_v1';

const getBookings = () => {
    return JSON.parse(localStorage.getItem(hotelDataKey)) || [];
};

const saveBookings = (data) => {
    localStorage.setItem(hotelDataKey, JSON.stringify(data));
};

const getRoomPrice = (roomName) => {
    if(roomName === 'Peshwai Suite') return 12000;
    if(roomName === 'Sahyadri View') return 8500;
    if(roomName === 'Maratha Classic') return 5000;
    return 0;
};

const urlParams = new URLSearchParams(window.location.search);
const preselectRoom = urlParams.get('room');
if (preselectRoom && document.getElementById('roomType')) {
    document.getElementById('roomType').value = preselectRoom;
}

const bookingForm = document.getElementById('reservation-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('guestName').value;
        const phone = document.getElementById('guestPhone').value;
        const room = document.getElementById('roomType').value;
        const date = document.getElementById('checkIn').value;
        
        const newBooking = {
            id: 'SHV' + Math.floor(Math.random() * 10000),
            name: name,
            phone: phone,
            room: room,
            date: date,
            price: getRoomPrice(room)
        };
        
        const bookings = getBookings();
        bookings.push(newBooking);
        saveBookings(bookings);
        
        document.getElementById('booking-msg').innerText = "Booking Confirmed! redirecting...";
        bookingForm.reset();
        
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
    });
}

const renderAdminTable = () => {
    const tableBody = document.getElementById('admin-table-body');
    if (!tableBody) return;
    
    const bookings = getBookings();
    tableBody.innerHTML = '';
    
    let totalRev = 0;

    if (bookings.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No active bookings found.</td></tr>';
    } else {
        bookings.forEach((b, index) => {
            totalRev += b.price;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${b.id}</td>
                <td>${b.name}</td>
                <td>${b.phone}</td>
                <td>${b.room}</td>
                <td>${b.date}</td>
                <td><button class="delete-btn" onclick="deleteBooking(${index})">Cancel</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    document.getElementById('total-bookings').innerText = bookings.length;
    document.getElementById('total-revenue').innerText = totalRev.toLocaleString('en-IN');
};

window.deleteBooking = (index) => {
    if(confirm("Are you sure you want to cancel this booking?")) {
        const bookings = getBookings();
        bookings.splice(index, 1);
        saveBookings(bookings);
        renderAdminTable();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    renderAdminTable();
});