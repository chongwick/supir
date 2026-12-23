  def opt_kw(a, b = 2, c = b, k: 0, j: a) = [a, b, c, k, j]
  def opt_kw_self_reading(a = a, k:) = [a, k]
  # repeat so that the cached call path runs too
  3.times.map {
    [opt_kw(1), opt_kw(1, 7, 8, j: 9), opt_kw_self_reading(k: 1), opt_kw_self_reading(5, k: 2)]
  }.uniq.first
