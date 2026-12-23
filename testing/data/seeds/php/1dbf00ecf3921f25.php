<?php
function test() {
    for(;;) {
        $arr[] = $obj = new stdClass;
        $obj->y = set_error_handler(function(){});
        foreach($obj as $y) {
        }
        $arr = ['' => y];
    }
}
test();
?>
