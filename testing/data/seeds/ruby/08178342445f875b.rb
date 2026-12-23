  def iter
    yield 1
  end

  iter{|i, j|
    [i, j]
  }
