<?php
function assign_dim_value($q = null) {
	$q = array_merge([], [0 => 1]);
	$q['a'] = isset($q['x']) ? 1 : 0;
	compact('q');
	return $q;
}
function assign_dim_key($q = null) {
	$q = array_merge([], [0 => 1]);
	$q[isset($q['x']) ? 1 : 0] = 2;
	compact('q');
	return $q;
}
function assign_dim_op($q = null) {
	$q = array_merge([], ['a' => 1]);
	$q['a'] += isset($q['x']) ? 1 : 0;
	compact('q');
	return $q;
}
function fetch_dim_w($q = null) {
	$q = array_merge([], [0 => [1]]);
	$q[isset($q['x']) ? 1 : 0][] = 2;
	compact('q');
	return $q;
}
function fetch_dim_r($q = null) {
	$q = array_merge([], [0 => 1]);
	$r = $q[isset($q['x']) ? 1 : 0];
	compact('q');
	return $r;
}
function fetch_dim_is($q = null) {
	$q = array_merge([], [0 => 1]);
	$r = $q[isset($q['x']) ? 1 : 0] ?? 2;
	compact('q');
	return $r;
}
function isset_dim($q = null) {
	$q = array_merge([], [0 => 1]);
	$r = isset($q[isset($q['x']) ? 1 : 0]);
	compact('q');
	return $r;
}
var_dump(assign_dim_value());
var_dump(assign_dim_key());
var_dump(assign_dim_op());
var_dump(fetch_dim_w());
var_dump(fetch_dim_r());
var_dump(fetch_dim_is());
var_dump(isset_dim());
?>
