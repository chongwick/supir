<?php

if (!isset($badvar)) {
    throw new Exception("Should happen");
}
try {
    goto foo;
} catch (Throwable $e) {
    echo "foo";
    foo:;
} finally {
    throw new Exception("Should not happen");
}

?>
