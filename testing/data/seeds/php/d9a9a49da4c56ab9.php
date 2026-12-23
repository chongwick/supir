<?php
class Foo
{
    public function __toString()
    {
        return 'string_representation';
    }
}

var_dump(mb_check_encoding(new Foo, 'UTF-8'));
?>
