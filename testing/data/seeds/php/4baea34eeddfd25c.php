<?php

class filter_string_toupper {}
try {
	var_dump(stream_filter_register('string.toupper', 'filter_string_toupper'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
