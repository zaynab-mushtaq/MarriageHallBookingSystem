const API = '/api/v1/hall-bookings';
const $ = (id) => document.getElementById(id);
let currentRows = [];

function showAlert(message, type = 'success') {
  const box = $('alertBox'); box.className = `alert alert-${type}`; box.textContent = message;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => box.classList.add('d-none'), 5000);
}
async function request(url, options = {}) {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (response.status === 204) { if (!response.ok) throw new Error('Request failed'); return null; }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function renderRows(rows) {
  currentRows = rows;
  $('recordCount').textContent = `${rows.length} booking${rows.length === 1 ? '' : 's'} found`;
  if (!rows.length) { $('bookingRows').innerHTML = '<tr><td colspan="7" class="empty">No bookings found.</td></tr>'; return; }
  $('bookingRows').innerHTML = rows.map(b => {
    const status = String(b.bookingStatus).toLowerCase();
    return `<tr><td class="fw-semibold">#${b.bookingId}</td><td><div class="fw-semibold">${escapeHtml(b.customerName)}</div><div class="hall-sub">${escapeHtml(b.hallName)}</div></td><td>${escapeHtml(b.eventDate)}</td><td>${b.hallCapacity}</td><td>₹${Number(b.rentAmount).toLocaleString('en-IN',{minimumFractionDigits:2})}</td><td><span class="status status-${status}">${escapeHtml(b.bookingStatus)}</span></td><td class="text-nowrap"><button class="action-btn" onclick="editBooking(${b.bookingId})">Edit</button><button class="action-btn delete" onclick="deleteBooking(${b.bookingId})">Cancel</button></td></tr>`;
  }).join('');
}
async function loadBookings() { try { renderRows(await request(API)); } catch (e) { showAlert(e.message, 'danger'); $('recordCount').textContent = 'Unable to load bookings'; } }
function formPayload() { return { customerName: $('customerName').value.trim(), hallName: $('hallName').value.trim(), eventDate: $('eventDate').value, hallCapacity: Number($('hallCapacity').value), rentAmount: Number($('rentAmount').value), bookingStatus: $('bookingStatus').value }; }
function resetForm() { $('bookingId').value=''; $('bookingForm').reset(); $('bookingStatus').value='PENDING'; $('formTitle').textContent='Add New Booking'; $('saveBtn').textContent='Save Booking'; }
$('bookingForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = $('bookingId').value;
  try {
    await request(id ? `${API}/${id}` : API, { method: id ? 'PUT' : 'POST', body: JSON.stringify(formPayload()) });
    showAlert(id ? 'Booking updated successfully.' : 'Booking created successfully.'); resetForm(); await loadBookings();
  } catch (err) { showAlert(err.message, 'danger'); }
});
$('resetBtn').addEventListener('click', () => setTimeout(resetForm, 0));
window.editBooking = async id => {
  try { const b = await request(`${API}/${id}`); $('bookingId').value=b.bookingId; $('customerName').value=b.customerName; $('hallName').value=b.hallName; $('eventDate').value=b.eventDate; $('hallCapacity').value=b.hallCapacity; $('rentAmount').value=b.rentAmount; $('bookingStatus').value=b.bookingStatus; $('formTitle').textContent=`Edit Booking #${id}`; $('saveBtn').textContent='Update Booking'; window.scrollTo({top:0,behavior:'smooth'}); }
  catch(e) { showAlert(e.message,'danger'); }
};
window.deleteBooking = async id => {
  if (!confirm(`Cancel/delete booking #${id}? This action cannot be undone.`)) return;
  try { await request(`${API}/${id}`, {method:'DELETE'}); showAlert('Booking deleted successfully.'); await loadBookings(); }
  catch(e) { showAlert(e.message,'danger'); }
};
$('showAllBtn').addEventListener('click', loadBookings); $('refreshBtn').addEventListener('click', loadBookings);
$('dateReportBtn').addEventListener('click', async () => {
  const start=$('startDate').value, end=$('endDate').value;
  if (!start || !end) return showAlert('Select both start and end dates.', 'warning');
  const params=new URLSearchParams({start,end});
  try { renderRows(await request(`${API}/reports/dates?${params}`)); } catch(e) { showAlert(e.message,'danger'); }
});
$('capacityReportBtn').addEventListener('click', async () => {
  const minCapacity=$('minCapacity').value; if (!minCapacity || Number(minCapacity)<=50) return showAlert('Enter a minimum capacity greater than 50.','warning');
  const params=new URLSearchParams({minCapacity});
  try { renderRows(await request(`${API}/reports/capacity?${params}`)); } catch(e) { showAlert(e.message,'danger'); }
});
$('statusReportBtn').addEventListener('click', async () => {
  const params=new URLSearchParams({status:$('statusFilter').value});
  try { renderRows(await request(`${API}/reports/status?${params}`)); } catch(e) { showAlert(e.message,'danger'); }
});
$('eventDate').min = new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
loadBookings();
