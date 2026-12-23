  def m()
    yield [0]
  end
  m {|*,v| v}.inspect
