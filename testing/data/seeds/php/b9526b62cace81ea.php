<?php

class A
{

    static function foo()
    {
        while ($undef) {
            $arr[][] = NULL;
        }

        foreach ($arr as $a) {
            bar($a + []);
        }
    }

}

echo "okey";
?>
