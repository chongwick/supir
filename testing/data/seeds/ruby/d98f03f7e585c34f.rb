  def m
    yield
  end
  m{|&b| b}.inspect
