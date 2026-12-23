  def foo(path)
    Dir.open(path).path
  end

  foo(".")
  foo(".")
