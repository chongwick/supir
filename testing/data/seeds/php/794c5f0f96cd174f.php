<?php

try {
	time_nanosleep(0, -10);
} catch (ValueError $exception) {
    echo $exception->getMessage(), "\n";
}

?>
