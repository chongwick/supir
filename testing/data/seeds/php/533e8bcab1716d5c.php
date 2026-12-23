<?php

class a extends ArrayIterator
{
    public ?int $property;
}
$a = new a();
$a->property = &$b;
$a->property;

echo "Done\n";

?>
