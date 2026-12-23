  def foo(args) = bar(*args, &proc { _1 })
  def bar(_, _, _, _, *rest) = yield rest

  GC.stress = true
  foo([1,2,3,4])
  foo([1,2,3,4])
