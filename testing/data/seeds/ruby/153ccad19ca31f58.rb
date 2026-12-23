  def m
    yield
  end

  m{
    next :ok
  }
