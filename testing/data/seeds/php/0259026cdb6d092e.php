<?php
class A implements Serializable {
	public function serialize() {}
	public function unserialize($data) {}
	public function __serialize() {}
	public function __unserialize($data) {}
}

var_dump(unserialize('C:1:"A":3x{foo}'));
                    //012345678901234
var_dump(unserialize('C:1:"A":3:xfoo}'));
                    //012345678901234
var_dump(unserialize('C:1:"A":3:{foox'));
                    //012345678901234
var_dump(unserialize('C:1:"A":'));
                    //01234567

?>
