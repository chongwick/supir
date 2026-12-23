<?php
trait Stream00ploiter{
  public function s() {}
  public function n($_) {}
}

try {
	stream_wrapper_register('e0ploit','Stream00ploiter');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
