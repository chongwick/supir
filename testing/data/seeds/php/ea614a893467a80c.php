<?php

$queries = array(
  "\x80\x80\x80",
  "\xFF=\xFF"
);

foreach ($queries as $query) {
  echo "Query: " . bin2hex($query) . "\n";

  $array = [];
  mb_parse_str($query, $array);

  foreach ($array as $key => $value) {
    echo bin2hex($key) . "=>" . bin2hex($value) . "\n";
  }
}

?>
