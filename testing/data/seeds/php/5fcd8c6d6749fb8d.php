<?php

try {
  var_dump(json_validate("-", PHP_INT_MAX));
} catch (Throwable $error) {
  echo $error::class, ': ', $error->getMessage(), "\n";
  var_dump(json_last_error(), json_last_error_msg());
}

?>
