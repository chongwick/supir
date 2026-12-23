  def foo(bar)
    bar.merge(foo: 123)
  end

  foo({})
  foo({})
