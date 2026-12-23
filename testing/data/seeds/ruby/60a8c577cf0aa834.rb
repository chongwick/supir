  $a = []

  def iter
    yield 1
  end

  def m
    x = iter{|x|
      $a << x
      y = 0
    }
  end
  m
  $a
