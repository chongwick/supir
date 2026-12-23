class MyRelation
  def callee(...)
    :ok
  end

  def uncached(...)
    callee(...)
  end

  def takes_block(&block)
    # push blockhandler
    uncached(&block) # CI1
  end
end

relation = MyRelation.new
relation.takes_block { }
