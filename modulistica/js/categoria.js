/**
 *  This file is part of GestOre
 *  @author     Paolo Scapin <paolo.scapin@gmail.com>
 *  @copyright  (C) 2018 Paolo Scapin
 *  @license    GPL-3.0+ <https://www.gnu.org/licenses/gpl-3.0.html>
 */

function categoriaReadRecords() {
	$.get("categoriaReadRecords.php", {}, function (data, status) {
		$(".records_content").html(data);
	});
}

function categoriaDelete(id, nome) {
    var conf = confirm("Sei sicuro di volere cancellare la categoria " + nome + " ?");
    if (conf == true) {
        $.post("../common/deleteRecord.php", {
				id: id,
				table: 'modulistica_categoria',
				name: "categoria " + nome
            },
            function (data, status) {
                categoriaReadRecords();
            }
        );
    }
}

function categoriaGetDetails(id) {
    $("#hidden_record_id").val(id);
    if (id > 0) {
        $.post("../common/readRecordDetails.php", {
			id: id,
            table: 'modulistica_categoria'
		},
		function (data, status) {
			var record = JSON.parse(data);
			$("#nome").val(record.nome);
			$("#colore").val(record.colore);
			$("#posizione").val(record.posizione);
		});
    } else {
        $("#nome").val("");
        $("#colore").val("");
        $("#posizione").val("");
    }
	$("#update_modal").modal("show");
}

function categoriaSave() {
    $.post("categoriaSave.php", {
        id: $("#hidden_record_id").val(),
        nome: $("#nome").val(),
        colore: $("#colore").val(),
        posizione: $("#posizione").val()
    },
    function (data, status) {
        $("#update_modal").modal("hide");
        categoriaReadRecords();
    });
}

$(document).ready(function () {
    categoriaReadRecords();
});