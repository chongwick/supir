<?php
foreach (['UTF-8', 'utf-8', 'uTf-8', 'UTF8', 'UTF-', 'UTF-8 ', 'UTF-88', 'UTF_8'] as $charset) {
    $escaped = htmlspecialchars("\xC3\xA9<", ENT_QUOTES, $charset);
    echo var_export($charset, true), ": $escaped\n";
}

ini_set('default_charset', 'uTF-8');
echo htmlspecialchars("\xC3\xA9<", ENT_QUOTES), "\n";
?>
