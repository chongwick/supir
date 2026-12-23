  def m
    yield
  end
  def n
    yield
  end

  m{
    n{
      100
    }
  }
