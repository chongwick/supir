  def m()
    yield
  end
  m {|(v,(*))|}.inspect
