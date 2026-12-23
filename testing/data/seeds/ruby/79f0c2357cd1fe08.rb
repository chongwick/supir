  def splat_kw(kwargs) = yield(**kwargs)

  splat_kw({}) { _1 }.inspect
