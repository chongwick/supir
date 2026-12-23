<?php
var_dump(mb_strpos("AA\xf0\x90", "xyz", 3));
var_dump(mb_strpos("AA\xf0\x90", "x", 3));
var_dump(mb_strrpos("AA\xf0\x90", "A", 3));
var_dump(mb_strrpos("AA\xf0\x90", "A", -1));
try {
    mb_strpos("AA\xf0\x90", "xyz", 4);
} catch (ValueError $e) {
    echo $e->getMessage(), "\n";
}
?>
