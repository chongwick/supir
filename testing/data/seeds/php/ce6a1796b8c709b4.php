<?php
ini_set('internal_encoding', 'utf-8');
for($ch = 1; $ch < 80000; $ch++) {
    $str = mb_chr($ch);
    if (false === $str) {
        echo "ERROR($ch)\n";
        continue;
    }
    if ($ch != mb_ord($str)) {
        echo "REAL ERROR($ch)\n";
    }
}
echo 'OK';
?>
