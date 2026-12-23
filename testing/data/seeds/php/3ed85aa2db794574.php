<?php
function loadEntities($entity_information) {
    $entity_types = new StdClass();
    $entity_types->a = 1;
    foreach ($entity_information as $info) {
        $entity_types->a = 0;
    }
    var_dump((bool)($entity_types->a));
}

loadEntities(array("first", "second"));
?>
