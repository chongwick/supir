  def m()
    yield
  end
  m {|((*))|}.inspect
