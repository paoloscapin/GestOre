<?php

/**
 *  This file is part of GestOre
 *  @author     Paolo Scapin <paolo.scapin@gmail.com>
 *  @copyright  (C) 2018 Paolo Scapin
 *  @license    GPL-3.0+ <https://www.gnu.org/licenses/gpl-3.0.html>
 */

require_once '../common/checkSession.php';

// Design initial table header
$data = '<div class="table-wrapper"><table class="table table-bordered table-striped table-green"><thead>
					<tr>
						<th>Nome</th>
						<th>Colore</th>
						<th>Posizione</th>
						<th>Modifica</th>
					</tr></thead><tbody>';

$query = "	SELECT * FROM modulistica_categoria order by posizione ; ";

foreach(dbGetAll($query) as $row) {
	$colore = !empty($row['colore']) ? htmlspecialchars($row['colore'], ENT_QUOTES, 'UTF-8') : '#ffffff'; 
	$data .= '<tr>
		<td>'.$row['nome'].'</td>
		<td><span style="display: inline-block; width: 24px; height: 24px; background-color: ' . $colore . '; border: 1px solid #ccc; border-radius: 4px; vertical-align: middle;" title="' . $colore . '"></span></td>
		<td>'.$row['posizione'].'</td>';

	$data .='
		<td>
			<button onclick="categoriaGetDetails('.$row['id'].')" class="btn btn-warning btn-xs"><span class="glyphicon glyphicon-pencil"></button>
			<button onclick="categoriaDelete('.$row['id'].', \''.$row['nome'].'\')" class="btn btn-danger btn-xs"><span class="glyphicon glyphicon-trash"></button>
		</td>
		</tr>';
}

$data .= '</tbody></table></div>';
echo $data;
?>
