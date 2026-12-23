  def foo(bar)
    bar.replace(foo: 123)
  end

  foo({})
  foo({})
