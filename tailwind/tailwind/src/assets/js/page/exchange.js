

if (typeof jQuery === "undefined") {
    throw new Error("jQuery plugins need to be before this file");
}

$(function() {
    "use strict";

    // Function to load the chart with the current theme
    function chartLoad() {
        const chartTheme = $('body').hasClass('dark') ? 'dark' : 'light'; 

        new TradingView.widget({
            "autosize": true, 
            "symbol": "BITSTAMP:BTCUSD",
            "interval": "D",
            "timezone": "Etc/UTC",
            "theme": chartTheme, // Use the current theme
            "style": "1",
            "locale": "in",
            "toolbar_bg": "#f1f3f6",
            "enable_publishing": false,
            "withdateranges": true,
            "hide_side_toolbar": false,
            "allow_symbol_change": true,
            "details": true,
            "hotlist": true,
            "calendar": true,
            "container_id": "tradingview_e05b7"
        });
    }

    // Initial chart setup
    setTimeout(() => {
        chartLoad();
    }, 100);
  
    $(".dark-mode-switch").click(function() {
      setTimeout(() => {
        chartLoad();
      }, 100);
    });
    $(document).ready(function () {
        const tableIds = [
            ".custome-table",
        ];
    
        function initializeDataTables() {
            tableIds.forEach(function (id) {
                if ($.fn.DataTable.isDataTable(id)) {
                    $(id).DataTable().destroy(); // Destroy existing instance if it exists
                }
                $(id).DataTable({
                    responsive: true ,// Enable responsive feature
                    searching: false,
                    paging: false,
                    info: false,
                });
            });
        }
    
        // Initialize DataTables on page load
        setTimeout(initializeDataTables, 1000); 
    
        // Reinitialize DataTables when a tab is shown
        $("button[role='tab']").on('click', function () {
            setTimeout(initializeDataTables, 1); // Wait for the tab content to be displayed
        });
        $(window).resize(function() {
            setTimeout(initializeDataTables, 1); 
            // console.log("Window resized");
        });
    });
});

