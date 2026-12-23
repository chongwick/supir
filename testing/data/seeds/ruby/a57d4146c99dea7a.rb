  def iter
    yield 1,2,3
  end

  iter{|i, j|
    [i, j]
  }
