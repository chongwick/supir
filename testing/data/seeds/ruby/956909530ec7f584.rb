  def foo(&block)
    block
  end
  foo { "foo" }.call
