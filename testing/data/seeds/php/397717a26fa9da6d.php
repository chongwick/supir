<?php
class C implements I {
    public static function wrap(\Throwable $e): C {
        return $e instanceof C ? $e : new C($e->getMessage());
    }
}
?>
