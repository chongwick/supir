  def first_self_reading(a = a, b = 2, kw:) = [a, b]
  def last_self_reading(a = 1, b = b, kw:) = [a, b]
  [first_self_reading(kw: 1), last_self_reading(kw: 1), last_self_reading(5, kw: 1)]
