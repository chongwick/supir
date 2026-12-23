  def foo(&block)
    block.call
  end

  [foo {1}, foo {2}, foo {42}]
