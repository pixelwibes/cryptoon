/*
* Admin Layout (cryptoon)
* @author: Pixelwibes
* @design by: Pixelwibes.
* @event-namespace:cryptoon
* Copyright 2021 Pixelwibes
*/

if (typeof jQuery === "undefined") {
    throw new Error("jQuery plugins need to be before this file");
}
$(function() {
    "use strict";
    // top sparklines
    let theme;
    let themevalue;
    $(".dark-mode-switch").click(()=>{
        theme = $("body").hasClass("dark");
        if(theme){
            themevalue = 'dark'
        }else{
                themevalue = 'light'
        }
        chartLoad(themevalue);
    })

    chartLoad(themevalue);


 
    function chartLoad(themevalue) {
        //chart
        new TradingView.widget(
            {
                "autosize": true,
                "symbol": "SOL",
                "interval": "D",
                "timezone": "Etc/UTC",
                "theme": themevalue,
                "style": "1",
                "locale": "in",
                "toolbar_bg": "#f1f3f6",
                "enable_publishing": false,
                "allow_symbol_change": true,
                "container_id": "tradingview_85dc0"
            }
        );
    }

});

$(document).ready(function () {
    const tableIds = [".custome-table"];

    function initializeDataTables() {
        tableIds.forEach(function (id) {
            if ($.fn.DataTable.isDataTable(id)) {
                $(id).DataTable().destroy(); // Destroy existing instance if it exists
            }
            $(id).DataTable({
                responsive: true, // Enable responsive feature
                searching: false,
                paging: false,
                info: false,
            });
        });
    }

    // Initialize DataTables on page load
    initializeDataTables();

    // Reinitialize DataTables when a tab is shown
    $("button[role='tab']").on('click', function () {
        setTimeout(initializeDataTables, 1); // Wait for the tab content to be displayed
    });

    // Use debounce for window resize to optimize performance
    let resizeTimeout;
    $(window).resize(function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(initializeDataTables, 200); // Delay reinitialization to optimize performance
    });

    // Handle window load event
    window.onload = function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(initializeDataTables, 0.1); 
    };
});

            


