    self_in_block = nil
    klass = Class.new do
      self_in_block = self
    end
    self_in_block.should.equal? klass
