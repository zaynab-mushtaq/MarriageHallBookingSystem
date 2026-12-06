
// ==========================================
// 1. API URL AND GLOBAL VARIABLES
// ==========================================

const API = '/api/v1/hall-bookings';

const $ = (id) => document.getElementById(id);

let currentRows = [];


// ==========================================
// 2. HOME DASHBOARD NAVIGATION
// ==========================================

function showHomePage() {

    $('homeScreen').classList.remove('d-none');
    $('appContent').classList.add('d-none');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}


// BOOKING MANAGEMENT PAGE

function showBookingPage() {

    $('homeScreen').classList.add('d-none');
    $('appContent').classList.remove('d-none');

    $('bookingFormSection').classList.remove('d-none');
    $('reportFiltersSection').classList.add('d-none');
    $('bookingRecordsSection').classList.remove('d-none');

    // Restore original two-column layout
    $('bookingRecordsColumn').classList.remove('col-12');
    $('bookingRecordsColumn').classList.add('col-lg-8');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    loadBookings();

}


// BOOKING REPORTS PAGE

function showReportsPage() {

    $('homeScreen').classList.add('d-none');
    $('appContent').classList.remove('d-none');

    $('bookingFormSection').classList.add('d-none');
    $('reportFiltersSection').classList.remove('d-none');
    $('bookingRecordsSection').classList.remove('d-none');

    // Expand reports and records to full width
    $('bookingRecordsColumn').classList.remove('col-lg-8');
    $('bookingRecordsColumn').classList.add('col-12');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    loadBookings();

}


// DASHBOARD BUTTON EVENTS

$('openBookingBtn').addEventListener('click', showBookingPage);
$('openReportsBtn').addEventListener('click', showReportsPage);
$('homeBtn').addEventListener('click', showHomePage);

$('brandHome').addEventListener('click', function (event) {
    event.preventDefault();
    showHomePage();
});


// ==========================================
// 3. CUSTOMER NAME VALIDATION
// ==========================================

$('customerName').addEventListener('input', function () {

    const cleanedName = this.value.replace(/[^A-Za-z]/g, '');

    if (this.value !== cleanedName) {
        this.value = cleanedName;
    }

    this.setCustomValidity('');

});


// ==========================================
// 4. ALERT MESSAGE
// ==========================================

function showAlert(message, type = 'success') {

    const box = $('alertBox');

    box.className = `alert alert-${type}`;
    box.textContent = message;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    setTimeout(() => {
        box.classList.add('d-none');
    }, 5000);

}


// ==========================================
// 5. API REQUEST FUNCTION
// ==========================================

async function request(url, options = {}) {

    const requestHeaders = {
        ...(options.headers || {})
    };

    if (options.body) {
        requestHeaders['Content-Type'] = 'application/json';
    }

    const response = await fetch(url, {
        ...options,
        headers: requestHeaders
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message ||
            data.error ||
            `Request failed (${response.status})`
        );
    }

    return data;

}


// ==========================================
// 6. HTML ESCAPE FUNCTION
// ==========================================

function escapeHtml(value) {

    return String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

}


// ==========================================
// 7. DISPLAY BOOKING RECORDS
// ==========================================

function renderRows(rows) {

    currentRows = rows;

    $('recordCount').textContent =
        `${rows.length} booking${rows.length === 1 ? '' : 's'} found`;

    if (!rows.length) {

        $('bookingRows').innerHTML = `
            <tr>
                <td colspan="7" class="empty">
                    No bookings found.
                </td>
            </tr>
        `;

        return;

    }

    $('bookingRows').innerHTML = rows.map(b => {

        const status = String(b.bookingStatus).toLowerCase();

        return `
            <tr>

                <td class="fw-semibold">
                    #${b.bookingId}
                </td>

                <td>
                    <div class="fw-semibold">
                        ${escapeHtml(b.customerName)}
                    </div>

                    <div class="hall-sub">
                        ${escapeHtml(b.hallName)}
                    </div>
                </td>

                <td>
                    ${escapeHtml(b.eventDate)}
                </td>

                <td>
                    ${b.hallCapacity}
                </td>

                <td>
                    ₹${Number(b.rentAmount).toLocaleString('en-IN', {
                        minimumFractionDigits: 2
                    })}
                </td>

                <td>
                    <span class="status status-${status}">
                        ${escapeHtml(b.bookingStatus)}
                    </span>
                </td>

                <td class="text-nowrap">

                    <button class="action-btn"
                            onclick="editBooking(${b.bookingId})">
                        Edit
                    </button>

                    <button class="action-btn delete"
                            onclick="deleteBooking(${b.bookingId})">
                        Cancel
                    </button>

                </td>

            </tr>
        `;

    }).join('');

}


// ==========================================
// 8. LOAD ALL BOOKINGS
// ==========================================

async function loadBookings() {

    try {

        const rows = await request(API);

        renderRows(rows);

    } catch (error) {

        showAlert(error.message, 'danger');

        $('recordCount').textContent = 'Unable to load bookings';

    }

}


// ==========================================
// 9. GET FORM DATA
// ==========================================

function formPayload() {

    return {

        customerName: $('customerName').value.trim(),

        hallName: $('hallName').value.trim(),

        eventDate: $('eventDate').value,

        hallCapacity: Number($('hallCapacity').value),

        rentAmount: Number($('rentAmount').value),

        bookingStatus: $('bookingStatus').value

    };

}


// ==========================================
// 10. RESET BOOKING FORM
// ==========================================

function resetForm() {

    $('bookingId').value = '';

    $('bookingForm').reset();

    $('customerName').setCustomValidity('');

    $('bookingStatus').value = 'PENDING';

    $('formTitle').textContent = 'Add New Booking';

    $('saveBtn').textContent = 'Save Booking';

}


// ==========================================
// 11. ADD AND UPDATE BOOKING
// ==========================================

$('bookingForm').addEventListener('submit', async event => {

    event.preventDefault();

    const id = $('bookingId').value;
    const isEditing = Boolean(id);

    const payload = formPayload();

    try {

        await request(
            isEditing ? `${API}/${id}` : API,
            {
                method: isEditing ? 'PUT' : 'POST',
                body: JSON.stringify(payload)
            }
        );

        showAlert(
            isEditing
                ? 'Booking updated successfully.'
                : 'Booking created successfully.'
        );

        resetForm();

        await loadBookings();

    } catch (error) {

        showAlert(error.message, 'danger');

    }

});


// ==========================================
// 12. CLEAR BUTTON
// ==========================================

$('resetBtn').addEventListener('click', () => {

    setTimeout(resetForm, 0);

});


// ==========================================
// 13. EDIT BOOKING
// ==========================================

window.editBooking = async function (id) {

    try {

        showBookingPage();

        const b = await request(`${API}/${id}`);

        $('bookingId').value = b.bookingId;

        $('customerName').value = b.customerName;


        // HALL DROPDOWN FIX

        const hallSelect = $('hallName');

        const hallExists = [...hallSelect.options].some(
            option => option.value === b.hallName
        );

        if (!hallExists && b.hallName) {

            const option = new Option(
                b.hallName,
                b.hallName
            );

            hallSelect.add(option);

        }

        hallSelect.value = b.hallName;


        // FILL REMAINING DETAILS

        $('eventDate').value = b.eventDate;

        $('hallCapacity').value = b.hallCapacity;

        $('rentAmount').value = b.rentAmount;

        $('bookingStatus').value = b.bookingStatus;


        $('formTitle').textContent = `Edit Booking #${id}`;

        $('saveBtn').textContent = 'Update Booking';


        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (error) {

        showAlert(error.message, 'danger');

    }

};


// ==========================================
// 14. DELETE BOOKING
// ==========================================

window.deleteBooking = async function (id) {

    if (!confirm(
        `Cancel/delete booking #${id}? This action cannot be undone.`
    )) {
        return;
    }

    try {

        await request(`${API}/${id}`, {
            method: 'DELETE'
        });

        showAlert('Booking deleted successfully.');

        await loadBookings();

    } catch (error) {

        showAlert(error.message, 'danger');

    }

};


// ==========================================
// 15. REFRESH AND SHOW ALL
// ==========================================

$('showAllBtn').addEventListener('click', loadBookings);

$('refreshBtn').addEventListener('click', loadBookings);


// ==========================================
// 16. DATE RANGE REPORT
// ==========================================

$('dateReportBtn').addEventListener('click', async () => {

    const start = $('startDate').value;
    const end = $('endDate').value;

    if (!start || !end) {

        return showAlert(
            'Select both start and end dates.',
            'warning'
        );

    }

    if (start > end) {

        return showAlert(
            'Start date cannot be after end date.',
            'warning'
        );

    }

    const params = new URLSearchParams({
        start,
        end
    });

    try {

        const rows = await request(
            `${API}/reports/dates?${params}`
        );

        renderRows(rows);

    } catch (error) {

        showAlert(error.message, 'danger');

    }

});


// ==========================================
// 17. CAPACITY REPORT
// ==========================================

$('capacityReportBtn').addEventListener('click', async () => {

    const minCapacity = $('minCapacity').value;

    if (!minCapacity || Number(minCapacity) <= 50) {

        return showAlert(
            'Enter a minimum capacity greater than 50.',
            'warning'
        );

    }

    const params = new URLSearchParams({
        minCapacity
    });

    try {

        const rows = await request(
            `${API}/reports/capacity?${params}`
        );

        renderRows(rows);

    } catch (error) {

        showAlert(error.message, 'danger');

    }

});


// ==========================================
// 18. BOOKING STATUS REPORT
// ==========================================

$('statusReportBtn').addEventListener('click', async () => {

    const params = new URLSearchParams({
        status: $('statusFilter').value
    });

    try {

        const rows = await request(
            `${API}/reports/status?${params}`
        );

        renderRows(rows);

    } catch (error) {

        showAlert(error.message, 'danger');

    }

});


// ==========================================
// 19. PREVENT PAST EVENT DATES
// ==========================================

$('eventDate').min = new Date(

    Date.now() - new Date().getTimezoneOffset() * 60000

).toISOString().slice(0, 10);


// ==========================================
// 20. START APPLICATION
// ==========================================

showHomePage();

loadBookings();
