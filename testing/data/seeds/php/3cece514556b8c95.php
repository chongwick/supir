<?php
function a ($field_type, $allowed_values) {
    $settings = [
        'list_string' => [
            'allowed_values' => $allowed_values,
        ],
    ];

    return $settings[$field_type];
}

var_dump(a("list_string", ["xxx"]));
?>
