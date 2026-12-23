<?php
register_shutdown_function(function () {
    preg_match_all('/(?<l>[a-z])(?<d>\d)/', 'a1b2', $matches);
    echo json_encode($matches), "\n";
});

$subject = str_repeat("ab12 ", 400000);
preg_match_all('/(?<l>[a-z])(?<d>\d)/', $subject, $matches);
?>
