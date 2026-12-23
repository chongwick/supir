<?php
function long_switch() {
    switch (null) {
        case 0: return 1;
        case 1: return 2;
        case 2: return 3;
        case 3: return 4;
        case 4: return 5;
        default: return 6;
    }
}

function string_switch() {
    switch (0) {
        case "aa": return 1;
        case "bb": return 2;
        case "cc": return 3;
        default: return 6;
    }
}

var_dump(long_switch());
var_dump(string_switch());
?>
