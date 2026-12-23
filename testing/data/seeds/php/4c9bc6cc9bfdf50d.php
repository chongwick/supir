<?php

class foo extends ArrayObject
{
    public function offsetGet($key): mixed
    {
        echo __METHOD__ . "($key)\n";
        throw new Exception("hi");
    }
}

$test = new foo();

try
{
    var_dump($test['bar']);
}
catch (Exception $e)
{
    echo "got exception\n";
}

?>
