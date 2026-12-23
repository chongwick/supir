  def foo(bar)
    bar.replace(foo: 123, bar: 456)
  end

  foo({})
  foo({})
