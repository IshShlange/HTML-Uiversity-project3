// script.js - jQuery Implementation for DigitalReads

$(document).ready(function(){
    console.log("jQuery is ready!");
    
    // Task 1: Real-time Search and Live Filter
    function implementSearchFilter() {
        $('.search-section input').on('keyup', function() {
            const searchText = $(this).val().toLowerCase();
            
            $('.card').each(function() {
                const cardText = $(this).text().toLowerCase();
                if (cardText.indexOf(searchText) > -1) {
                    $(this).parent().show();
                } else {
                    $(this).parent().hide();
                }
            });
        });
    }
    
    // Task 2: Autocomplete Search Suggestions
    function implementAutocomplete() {
        const bookTitles = [
            "JavaScript: The Good Parts",
            "Clean Code",
            "Design Patterns",
            "Python Crash Course",
            "Effective Java",
            "You Don't Know JS",
            "HTML & CSS: Design",
            "Learning React",
            "Java: A Beginner's Guide"
        ];
        
        $('.search-section input').on('keyup', function() {
            const input = $(this).val().toLowerCase();
            let suggestions = '';
            
            if (input.length > 0) {
                bookTitles.forEach(title => {
                    if (title.toLowerCase().includes(input)) {
                        suggestions += `<div class="autocomplete-suggestion">${title}</div>`;
                    }
                });
            }
            
            // Remove existing suggestions
            $('.autocomplete-suggestions').remove();
            
            // Add new suggestions if any
            if (suggestions) {
                $(this).after(`<div class="autocomplete-suggestions">${suggestions}</div>`);
                
                // Handle suggestion click
                $('.autocomplete-suggestion').on('click', function() {
                    $('.search-section input').val($(this).text());
                    $('.autocomplete-suggestions').remove();
                    // Trigger search
                    $('.search-section input').trigger('keyup');
                });
            }
        });
        
        // Hide suggestions when clicking elsewhere
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.search-section').length) {
                $('.autocomplete-suggestions').remove();
            }
        });
    }
    
    // Task 3: Search Highlighting
    function implementSearchHighlighting() {
        $('#searchHighlight').on('keyup', function() {
            const searchTerm = $(this).val();
            $('.accordion-content').each(function() {
                const content = $(this).text();
                const highlighted = content.replace(
                    new RegExp(searchTerm, 'gi'),
                    match => `<span class="highlight">${match}</span>`
                );
                $(this).html(highlighted);
            });
        });
    }
    
    // Task 4: Scroll Progress Bar
    function implementScrollProgress() {
        // Create progress bar element
        $('body').prepend('<div class="scroll-progress"><div class="scroll-progress-bar"></div></div>');
        
        $(window).on('scroll', function() {
            const windowHeight = $(window).height();
            const documentHeight = $(document).height();
            const scrollTop = $(window).scrollTop();
            const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
            
            $('.scroll-progress-bar').css('width', progress + '%');
        });
    }
    
    // Task 5: Animated Number Counter
    function implementNumberCounter() {
        $('.counter').each(function() {
            const $this = $(this);
            const target = parseInt($this.text());
            const duration = 2000; // 2 seconds
            
            $({ count: 0 }).animate({ count: target }, {
                duration: duration,
                step: function() {
                    $this.text(Math.floor(this.count) + "+");
                },
                complete: function() {
                    $this.text(target + "+");
                }
            });
        });
    }
    
    // Task 6: Loading Spinner on Submit
    function implementLoadingSpinner() {
        $('form').on('submit', function(e) {
            e.preventDefault();
            
            const $form = $(this);
            const $submitBtn = $form.find('button[type="submit"]');
            const originalText = $submitBtn.text();
            
            // Show loading state
            $submitBtn.html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Please wait...');
            $submitBtn.prop('disabled', true);
            
            // Simulate server call
            setTimeout(function() {
                // Show success notification
                showNotification('Form submitted successfully!', 'success');
                
                // Reset button
                $submitBtn.text(originalText);
                $submitBtn.prop('disabled', false);
                
                // Reset form
                $form[0].reset();
            }, 2000);
        });
    }
    
    // Task 7: Notification System
    function showNotification(message, type = 'info') {
        const notification = $(`
            <div class="notification notification-${type}">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `);
        
        $('body').append(notification);
        
        // Animate in
        notification.css({
            'bottom': '-100px',
            'opacity': '0'
        }).animate({
            'bottom': '20px',
            'opacity': '1'
        }, 300);
        
        // Auto remove after 3 seconds
        setTimeout(function() {
            notification.animate({
                'bottom': '-100px',
                'opacity': '0'
            }, 300, function() {
                $(this).remove();
            });
        }, 3000);
        
        // Manual close
        notification.find('.notification-close').on('click', function() {
            notification.animate({
                'bottom': '-100px',
                'opacity': '0'
            }, 300, function() {
                $(this).remove();
            });
        });
    }
    
    // Task 8: Copied to Clipboard Button
    function implementCopyToClipboard() {
        $('.copy-btn').on('click', function() {
            const $btn = $(this);
            const textToCopy = $btn.siblings('.copy-text').text();
            
            navigator.clipboard.writeText(textToCopy).then(function() {
                // Show success feedback
                const originalHtml = $btn.html();
                $btn.html('<i class="bi bi-check"></i> Copied!');
                
                // Show tooltip
                $btn.attr('title', 'Copied to clipboard!');
                
                // Reset after 2 seconds
                setTimeout(function() {
                    $btn.html(originalHtml);
                    $btn.removeAttr('title');
                }, 2000);
                
                // Show notification
                showNotification('Text copied to clipboard!', 'success');
            }).catch(function(err) {
                console.error('Failed to copy: ', err);
                showNotification('Failed to copy text', 'error');
            });
        });
    }
    
    // Task 9: Image Lazy Loading
    function implementLazyLoading() {
        const lazyImages = $('img[data-src]');
        
        function loadImage(img) {
            const src = img.getAttribute('data-src');
            if (!src) return;
            
            img.src = src;
            img.removeAttribute('data-src');
            img.classList.remove('lazy');
        }
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        lazyImages.each(function() {
            imageObserver.observe(this);
        });
    }
    
    // Initialize features based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    // Common features for all pages
    implementScrollProgress();
    
    // Page-specific implementations
    if (currentPage === 'catalog.html') {
        implementSearchFilter();
        implementAutocomplete();
        implementLazyLoading();
        
        // Add notifications for "Read Now" buttons
        $('.btn-success').on('click', function(e) {
            e.preventDefault();
            const bookTitle = $(this).closest('.card').find('.card-title').text();
            showNotification(`Opening "${bookTitle}" for reading`, 'info');
        });
    }
    
    if (currentPage === 'about.html') {
        // Add search highlighting input
        $('.accordion-section').prepend(`
            <div class="mb-3">
                <input type="text" id="searchHighlight" class="form-control" placeholder="Search in FAQs...">
            </div>
        `);
        implementSearchHighlighting();
        
        // Add number counter
        $('.list-group-item:first').html('✔️ <span class="counter">1000</span> Books in multiple categories');
        implementNumberCounter();
        
        // Add copy to clipboard functionality
        $('.about-footer').append('<button class="btn btn-sm btn-outline-secondary copy-btn mt-2">Copy</button>');
        $('.about-footer p').wrap('<div class="copy-text"></div>');
        implementCopyToClipboard();
    }
    
    if (currentPage === 'contact.html') {
        implementLoadingSpinner();
    }
    
    if (currentPage === 'events.html') {
        implementLazyLoading();
        
        // Add notifications for event registration
        $('.btn-outline-primary').on('click', function(e) {
            e.preventDefault();
            const eventTitle = $(this).closest('.card').find('.card-title').text();
            showNotification(`Registered for ${eventTitle}`, 'success');
        });
    }
    
    if (currentPage === 'index.html') {
        // Add notification for catalog button
        $('.btn-light').on('click', function(e) {
            e.preventDefault();
            showNotification('Opening book catalog...', 'info');
            setTimeout(() => {
                window.location.href = 'catalog.html';
            }, 500);
        });
    }
});