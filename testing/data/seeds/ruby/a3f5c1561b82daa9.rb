  def plus(a) = a + 1
  def minus(a) = a - 1
  def mult(a) = a * a
  def succ(a) = a.succ
  def pred(a) = a.pred
  def lshift(a) = a << 30

  [
    plus(1073741823) == 1073741824,
    minus(-1073741824) == -1073741825,
    mult(32768) == 1073741824,
    succ(1073741823) == 1073741824,
    pred(-1073741824) == -1073741825,
    lshift(1) == 1073741824,
  ]
