  def m()
    yield
  end
  m {|(*,a,b)|}.inspect
