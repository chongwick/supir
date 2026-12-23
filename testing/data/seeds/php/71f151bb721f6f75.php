<?php
foreach (['WINDOWS-1252', 'wInDoWs-1252', 'MACROMAN', 'Windows-12520', 'MacRoman-but-longer'] as $charset) {
    $decoded = html_entity_decode('&eacute;', ENT_QUOTES, $charset);
    echo var_export($charset, true), ': ', bin2hex($decoded), "\n";
}
?>
