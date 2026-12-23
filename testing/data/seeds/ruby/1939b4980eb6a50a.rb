  def x
    binding
  end
  eval("x { 'ok' }").eval "yield"
