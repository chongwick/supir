<?php

function createDeepArray($depth) {
    if ($depth <= 0) {
        return 'deep value';
    }
    return ['nested' => createDeepArray($depth - 1)];
}

// Create a deeply nested array that will trigger stack limit
$deepArray = createDeepArray(15000);

mb_convert_variables('utf-8', 'utf-8', $deepArray);

echo "Done\n";
?>
