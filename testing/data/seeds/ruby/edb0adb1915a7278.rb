  def x
    binding
  end
  b = x{|a| a }
  b.eval('yield("ok")')
