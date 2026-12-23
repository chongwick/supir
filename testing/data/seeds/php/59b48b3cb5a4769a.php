<?php
class Test
{
    public int $value = 0;

    public function inc(): void
    {
        $this->value++;
    }

    public function dec(): void
    {
        $this->value--;
    }
}

$test = new Test();
$ref = &$test->value;
$test->inc();
var_dump($test->value);
$test->dec();
$test->dec();
var_dump($test->value, $ref);
?>
