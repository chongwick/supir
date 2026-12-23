  def foo(*b) = b

  def forward(...)
    splat = [1,2,3]
    foo(*splat, ...)
  end

  forward(4)
