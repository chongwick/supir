  def foo(&block)
    block.call
  end
  foo { "foo" }
