<?php

$obj = (object)[
    "\0A\0b" => 42,
    "\0*\0c" => 24,
    12 => 6,
];
$obj->test = new class implements JsonSerializable {
    public function jsonSerialize(): mixed {
        var_dump(get_object_vars($GLOBALS['obj']));
        return null;
    }
};

var_dump(get_object_vars($obj));

// Use json_encode to get a dump with apply_count > 0
json_encode($obj);

?>
