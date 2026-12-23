<?php
$file = new SplFileObject('php://memory', 'r');
$file->setCsvControl(escape: "");
var_dump($file->fputcsv(['foo', 'bar']));
?>
