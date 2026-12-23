    def self.a
      -> do
        Proc.new{return :a}
      end
    end
    assert_raise(LocalJumpError) {a.call.call}

    def self.b
      lambda do
        Proc.new{return :b}
      end
    end
    assert_raise(LocalJumpError) {b.call.call}
