  def x
    binding
  end
  def m
    x{ 'ok' }
  end
  eval('yield', m)
