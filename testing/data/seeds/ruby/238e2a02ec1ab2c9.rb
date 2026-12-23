  def iter
    yield 1, 2
  end

  iter{|*a|
    [a]
  }
