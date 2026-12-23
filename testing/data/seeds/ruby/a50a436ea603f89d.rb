  ans = []
  trace_var(:$a){|v| ans << v}
  trace_var(:$b){|v| ans << v}
  $a, $b = 1, 2
  ans
