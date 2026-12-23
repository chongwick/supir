  def iter
    yield 1, 2
  end

  iter{|a, *b|
    [a, b]
  }
