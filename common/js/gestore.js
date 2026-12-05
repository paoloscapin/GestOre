/**
 *  This file is part of GestOre
 *  @author     Paolo Scapin <paolo.scapin@gmail.com>
 *  @copyright  (C) 2018 Paolo Scapin
 *  @license    GPL-3.0+ <https://www.gnu.org/licenses/gpl-3.0.html>
 */

$(function() {
    function aggiornaPosizioneIntestazioneTabella() {
        var $navbar = $('.navbar-fixed-top');
        var $panelHeading = $('.panel > .panel-heading');
        var $tableHead = $('.table-wrapper table thead th');

        if ($panelHeading.length) {
            var navHeight = $navbar.length ? $navbar.outerHeight() : 50;
            $panelHeading.css('top', navHeight + 'px');

            if ($tableHead.length) {
                var topTabella = navHeight + $panelHeading.outerHeight();
                $tableHead.css('top', topTabella + 'px');
            }
        }
    }

    // 1. All'avvio della pagina
    aggiornaPosizioneIntestazioneTabella();

    // 2. Quando la finestra cambia dimensione (es. da schermo intero a finestra ridotta)
    $(window).on('resize', aggiornaPosizioneIntestazioneTabella);

    // 3. Ogni volta che una chiamata AJAX popola o aggiorna .records_content
    $(document).ajaxComplete(function() {
        aggiornaPosizioneIntestazioneTabella();
    });
});
