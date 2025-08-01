document.addEventListener('DOMContentLoaded', function () {
  const deleteForms = document.querySelectorAll('form[action^="/admin/delete-offer/"]');

  deleteForms.forEach(form => {
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // Prevent default form submission

      // Show confirmation dialog using SweetAlert2
      Swal.fire({
        title: 'Are you sure?',
        text: 'This offer will be permanently deleted!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!',
      }).then((result) => {
        if (result.isConfirmed) {
          // Perform AJAX request to delete the offer
          const actionUrl = form.getAttribute('action');

          fetch(actionUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
          })
            .then(response => {
              if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
              }
              return response.json();
            })
            .then(data => {
              if (data.success) {
                // Show success notification using Toastify
                Toastify({
                  text: data.message || 'Offer deleted successfully!',
                  duration: 3000,
                  gravity: 'top',
                  position: 'right',
                  backgroundColor: '#28a745',
                }).showToast();

                // Remove the table row from the DOM
                const tableRow = form.closest('tr');
                if (tableRow) {
                  tableRow.remove();
                } else {
                  console.error('Table row not found for removal');
                }
              } else {
                // Show error notification
                Toastify({
                  text: data.message || 'Failed to delete offer!',
                  duration: 3000,
                  gravity: 'top',
                  position: 'right',
                  backgroundColor: '#dc3545',
                }).showToast();
              }
            })
            .catch(error => {
              // Handle network or other errors
              console.error('Error deleting offer:', error);
              Toastify({
                text: 'An error occurred while deleting the offer!',
                duration: 3000,
                gravity: 'top',
                position: 'right',
                backgroundColor: '#dc3545',
              }).showToast();
            });
        }
      });
    });
  });
});