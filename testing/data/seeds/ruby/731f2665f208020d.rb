  def iter
    yield 10
  end

  a = nil
  [iter{|a|
    a
  }, a]
