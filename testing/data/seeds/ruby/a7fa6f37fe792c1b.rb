  func = proc { [] }
  proc do
    _x, _y = func.call
  end.call
