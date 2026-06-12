$(document).ready(function() {
    // Configure Tailwind to use class-based dark mode


    // Check local storage for dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        $('body').removeClass('light').addClass('dark'); // Set dark class if dark mode is enabled
        $("#toggleDarkMode").attr("checked",true)
    } else {
        $('body').addClass('light'); // Default to light mode
        // $("#toggleDarkMode").attr("checked",false)
    }

    // Toggle dark mode on button click
    $(".dark-mode-switch").click(function() {
        if ($('body').hasClass('light')) {
            $('body').removeClass('light').addClass('dark'); 
            localStorage.setItem('darkMode', 'enabled'); 
        } else {
            $('body').removeClass('dark').addClass('light'); 
            localStorage.removeItem('darkMode'); 
        }
    });
});

$(document).ready(function() {
    let theme = localStorage.getItem('theme') || 'theme-orange';
    if (theme) {
        document.documentElement.setAttribute('data-theme', theme);
        $(`#change-thame input[type="checkbox"][value="${theme}"]`).prop('checked', true);
    }
    $('#change-thame input[type="checkbox"]').on('change', function() {

        // remove selected color
        var elements = document.querySelectorAll('html');
        elements.forEach(function(element) {
            element.style.removeProperty('--primary-color');
            element.style.removeProperty('--secondary-color');
            element.style.removeProperty('--chart-color1');
            element.style.removeProperty('--chart-color2');
            element.style.removeProperty('--chart-color3');
            element.style.removeProperty('--chart-color4');
            element.style.removeProperty('--chart-color4');
        });
        // set cheked color
        if ($(this).is(':checked')) {
            $('#change-thame input[type="checkbox"]').not(this).prop('checked', false);
            theme = $(this).val();
            localStorage.setItem('theme', theme);
          
        } else {
            theme = '';
            localStorage.removeItem('theme');
        }
        document.documentElement.setAttribute('data-theme', theme);


    });  
});

//theme color change
$(document).ready(() => {
    //primary color
$(".get-primary-color").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--primary-color', selectedColor);
 console.log(selectedColor)
});
          //secondary color
          $(".get-secondary-color").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--secondary-color', selectedColor);
 console.log(selectedColor)
});
// chart-color1
          $(".chart-color1").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--chart-color1', selectedColor);
 console.log(selectedColor)
});
// chart-color2
   $(".chart-color2").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--chart-color2', selectedColor);
 console.log(selectedColor)
});
// chart-color3
$(".chart-color3").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--chart-color3', selectedColor);
 console.log(selectedColor)
});
// chart-color4
      $(".chart-color4").on("change", (event) => {
 const selectedColor = $(event.target).val();
 document.documentElement.style.setProperty('--chart-color4', selectedColor);
 console.log(selectedColor)
});
 // chart-color5
      $(".chart-color5").on("change", (event) => {
        const selectedColor = $(event.target).val();
        document.documentElement.style.setProperty('--chart-color5', selectedColor);
        console.log(selectedColor)
       });
});

// change font
$(document).ready(() => {
    // Function to set the font styles based on local storage values
    function applySavedFonts() {
        // Get saved font preferences from local storage
        let headingFont = localStorage.getItem('heading-font');
        let paragraphFont = localStorage.getItem('paragraph-font');

        // Apply saved fonts if they exist
        if (headingFont) {
            document.documentElement.style.setProperty('--heading-font', headingFont);
            // Auto-check the corresponding checkbox for heading font
            $(`#${headingFont}`).prop('checked', true);
        }

        if (paragraphFont) {
            document.documentElement.style.setProperty('--peragraf-font', paragraphFont);
            // Auto-check the corresponding checkbox for paragraph font
            $(`#${paragraphFont}`).prop('checked', true);
        }
    }

    // Apply saved fonts when the page loads
    applySavedFonts();

    let font;
    // Event listeners for heading font changes
    $("#montserrat").click(() => {
        font = "montserrat"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--heading-font', font);
        localStorage.setItem('heading-font', font); // Save to local storage
    });

    $("#Playfair-Display").click(() => {
        font = "Playfair-Display"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--heading-font', font);
        localStorage.setItem('heading-font', font); // Save to local storage
    });

    $("#Lora").click(() => {
        font = "Lora"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--heading-font', font);
        localStorage.setItem('heading-font', font); // Save to local storage
        console.log($('#Lora').is(':checked'))
    });

    let fontTwo;
    // Event listeners for paragraph font changes
    $("#Georgian").click(() => {
        fontTwo = "Georgian"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--peragraf-font', fontTwo);
        localStorage.setItem('paragraph-font', fontTwo); // Save to local storage
    });

    $("#Roboto").click(() => {
        fontTwo = "Roboto"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--peragraf-font', fontTwo);
        localStorage.setItem('paragraph-font', fontTwo); // Save to local storage
    });

    $("#Open-Sans").click(() => {
        fontTwo = "Open-Sans"; // The value should be the ID or name of the checkbox
        document.documentElement.style.setProperty('--peragraf-font', fontTwo);
        localStorage.setItem('paragraph-font', fontTwo); // Save to local storage
    });
});



  //toggle-rtl-ltr
  $(document).ready(function() {
    // Check if the direction is saved in local storage
    if (localStorage.getItem('dir') === 'rtl') {
        $('html').attr('dir', 'rtl');
        $("#toggle-rtl-ltr").prop("checked", true); // Ensure the toggle is checked
    } else {
        $('html').attr('dir', 'ltr');
        $("#toggle-rtl-ltr").prop("checked", false); // Ensure the toggle is unchecked
    }

    $('#toggle-rtl-ltr').click(function() {
        // Check current direction
        if ($('html').attr('dir') === 'rtl') {
            // Change to LTR
            $('html').attr('dir', 'ltr');
            localStorage.setItem('dir', 'ltr'); // Save the direction in local storage
            $("#toggle-rtl-ltr").prop("checked", false);
        } else {
            // Change to RTL
            $('html').attr('dir', 'rtl');
            localStorage.setItem('dir', 'rtl'); // Save the direction in local storage
            $("#toggle-rtl-ltr").prop("checked", true);
        }
    });
});


//   $(document).ready(() => {
//     $(".hello").css("max-height", "216px");
//   });
  
