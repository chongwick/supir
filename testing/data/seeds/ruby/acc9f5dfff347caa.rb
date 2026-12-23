  def m
    yield 1
  end
  m{|ib|
    ib*2
  }
