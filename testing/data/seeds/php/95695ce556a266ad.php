<?php
function createTree($depth) {
    if (!$depth) {
        return;
    }
    $depth--;
    [createTree($d), createTree($depth)]();
}
createTree(4);
?>
