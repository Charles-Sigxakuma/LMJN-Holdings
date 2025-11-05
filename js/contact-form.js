$(document).ready(function() {
    $('#contactForm').on('submit', function(e) {
        e.preventDefault(); // Prevent default form submission

        const form = $(this);
        const formMessage = $('.form-message');
        const toast = $('#toast');

        // Clear previous messages
        formMessage.text('');
        toast.removeClass('show');

        // Send AJAX request
        $.ajax({
            url: form.attr('action'),
            type: form.attr('method'),
            data: form.serialize(),
            dataType: 'json',
            success: function(response) {
                if (response.status === 'success') {
                    // Show toast notification
                    toast.text(response.message);
                    toast.addClass('show');
                    setTimeout(function() {
                        toast.removeClass('show');
                    }, 3000); // Hide toast after 3 seconds
                    form[0].reset(); // Reset form
                } else {
                    // Show error message
                    formMessage.text(response.message);
                    formMessage.removeClass('text-success').addClass('text-danger');
                    setTimeout(function() {
                        formMessage.text('');
                    }, 5000); // Hide error message after 5 seconds
                }
            },
            error: function() {
                // Handle AJAX error
                formMessage.text('An error occurred. Please try again.');
                formMessage.removeClass('text-success').addClass('text-danger');
                setTimeout(function() {
                    formMessage.text('');
                }, 5000);
            }
        });
    });
});