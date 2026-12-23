  def iter
    yield 10
  end

  iter{|a|
    iter{|a|
      a + 1
    } + a
  }
