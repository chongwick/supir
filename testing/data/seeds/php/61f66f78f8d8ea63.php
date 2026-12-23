<?php
declare(strict_types=1);

ini_set('docref_root', null);
var_dump(ini_get('docref_root'));
ini_set('html_errors', true);
var_dump(ini_get('html_errors'));
ini_set('html_errors', false);
var_dump(ini_get('html_errors'));
ini_set('precision', 6);
var_dump(ini_get('precision'));

// There are no float options in always enabled extensions.
// Just use a random string property, even though it doesn't make sense.
ini_set('user_agent', 3.14);
var_dump(ini_get('user_agent'));

try {
    ini_set('foo', []);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
