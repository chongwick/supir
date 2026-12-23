  def m(pos, splat) = yield pos, *splat

  m([:ok], []) {|v0,| v0 }
