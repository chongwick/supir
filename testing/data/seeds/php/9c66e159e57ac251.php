<?php
$abbrevs = ['', 'l', 'g', 'e', '!', 'n'];
foreach ($abbrevs as $op) {
    try {
        version_compare('1', '2', $op);
        echo "'$op' succeeded\n";
    } catch (ValueError $err) {
        echo "'$op' failed\n";
    }
}
?>
