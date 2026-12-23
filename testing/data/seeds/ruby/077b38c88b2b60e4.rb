  a = []
  100.times {|i| a << i << nil << nil }
  p a.compact!
