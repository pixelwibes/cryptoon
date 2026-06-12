/*
* Admin Layout (cryptoon)
* @author: Pixelwibes
* @design by: Pixelwibes.
* @event-namespace:cryptoon
* Copyright 2021 Pixelwibes
*/
$("document").ready(()=>{


    if (typeof jQuery === "undefined") {
        throw new Error("jQuery plugins need to be before this file");
    }

    $(function() {
        "use strict";
        // top sparklines
        let     theme = $("body").hasClass("dark") ? "dark" : "light";
        $(".dark-mode-switch").click(()=>{
             theme = $("body").hasClass("dark") ? "dark" : "light";
            chartLoad(theme);
        })
        chartLoad(theme);
    
    
    
        function chartLoad(chartTheme) {
            new TradingView.widget(
                {
                    "autosize": true,
                    "symbol": "BINANCE:BTCUSDT",
                    "interval": "D",
                    "timezone": "Etc/UTC",
                    "theme": chartTheme,
                    "style": "1",
                    "locale": "in",
                    "toolbar_bg": "#f1f3f6",
                    "enable_publishing": false,
                    "allow_symbol_change": true,
                    "container_id": "tradingview_85dc0"
                }
            );
        }
        // project data table
        $(document).ready(function() {
            $('#myProjectTable')
            .addClass( 'nowrap' )
            .dataTable( {
                responsive: true,
                columnDefs: [
                    { targets: [-1, -3], className: 'dt-body-right' }
                ]
            });
            $('#myResult')
            .addClass( 'nowrap' )
            .dataTable( {
                responsive: true,
                columnDefs: [
                    { targets: [-1, -3], className: 'dt-body-right' }
                ]
            });
        });
    
    });
})



