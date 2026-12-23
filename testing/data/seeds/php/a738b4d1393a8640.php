<?php
try {
	array_unique([new stdClass, new stdClass], SORT_STRING | SORT_FLAG_CASE);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
