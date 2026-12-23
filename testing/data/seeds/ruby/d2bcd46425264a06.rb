  def bar(x, *rest)
    rest.insert(0, x)
  end
  send(:bar, 1, 2, 3)
