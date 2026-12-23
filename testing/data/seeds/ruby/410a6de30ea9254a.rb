  def target(*args) = args
  def x = [1]
  def forwarder(...) = target(*x, 2, ...)
  forwarder(3).inspect
