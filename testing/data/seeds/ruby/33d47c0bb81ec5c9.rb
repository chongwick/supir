  def m
    a = :ok
    $b = binding
  end
  m
  eval('a', $b)
