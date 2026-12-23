<?php
class foo extends php_user_filter {
  function filter($in, $out, &$consumed, $closing): int {
  }
}

class bar extends php_user_filter {
  function filter($in, $out, &$consumed, $closing): int {
  }
}

var_dump(stream_filter_register("myfilter","foo"));
var_dump(stream_filter_register("myfilter","bar"));
var_dump(stream_filter_register("foo","foo"));
?>
