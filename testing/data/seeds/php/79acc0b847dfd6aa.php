<?php
interface foo { }

interface biz {}

class qux implements foo {
    public function bar(): biz {
        $x = $this;
        return $x;
    }
}

?>
===DONE===
