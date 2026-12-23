  def foo(&block)
    yield
  end

  foo do
    s = defined?(raise + 1)
    Class
  end
