<?php
date_default_timezone_set('America/Sao_Paulo');

function print_sun_info(string $date) {
    echo $date, "\n";
    $sun_info = date_sun_info(strtotime($date), 89.00, 1.00);
    foreach ($sun_info as $key => $elem ) {
        echo "$key: " . match ($elem) {
            true => 'always',
            false => 'never',
            default => date("H:i:s", $elem),
        } . "\n";
    }
}

print_sun_info("2015-01-12 00:00:00 UTC");
echo "\n";
print_sun_info("2015-09-12 00:00:00 UTC");

?>
