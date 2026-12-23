<?php
function test(){
    $arr = [1,2];
    $j = 0;
    $cond = true;
    foreach ($arr as $i => $v){
        while(1){
            if($cond){
                break;
            }
        }
        $j++;
        echo $j."\n";
        if ($j>10) break;
    }
}
test();
?>
