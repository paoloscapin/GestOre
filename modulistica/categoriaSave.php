<?php

/**
 *  This file is part of GestOre
 *  @author     Paolo Scapin <paolo.scapin@gmail.com>
 *  @copyright  (C) 2018 Paolo Scapin
 *  @license    GPL-3.0+ <https://www.gnu.org/licenses/gpl-3.0.html>
 */

require_once '../common/checkSession.php';
ruoloRichiesto('modulistica');

$tableName = "modulistica_categoria";
if(isset($_POST)) {
	$id = $_POST['id'];
    $nome = escapePost('nome');
	$colore = escapePost('colore');
	$posizione = escapePost('posizione');

    if ($id > 0) {
        $query = "UPDATE $tableName SET nome = '$nome', colore = '$colore', posizione = '$posizione' WHERE id = '$id'";
        dbExec($query);
        info("aggiornato $tableName id=$id nome=$nome colore=$colore posizione=$posizione");
    } else {
        $query = "INSERT INTO $tableName(nome, colore, posizione) VALUES('$nome', '$colore', '$posizione')";
        dbExec($query);
        $id = dblastId();
        info("aggiunto $tableName id=$id nome=$nome colore=$colore posizione=$posizione");    
    }
}
?>