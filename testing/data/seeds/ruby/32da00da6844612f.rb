  def m
    yield [0]
  end
  m{|v, &b| v}.inspect
