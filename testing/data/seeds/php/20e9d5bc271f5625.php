<?php

try {
	time_nanosleep(0, 1000000000);
} catch (ValueError $exception) {
    echo $exception->getMessage(), "\n";
}

?>
