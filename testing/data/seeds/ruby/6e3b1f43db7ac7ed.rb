  def m() yield nil,[] end
  l = lambda {|*v| v}
  GC.stress=true
  r = m(&l)
  GC.stress=false
  r.inspect
