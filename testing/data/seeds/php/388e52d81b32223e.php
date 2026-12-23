<?php

try {
    var_dump(json_decode("{", false, 512, JSON_THROW_ON_ERROR));
} catch (JsonException $e) {
    var_dump($e);
}

?>
