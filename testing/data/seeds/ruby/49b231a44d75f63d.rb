    def self.a
      -> do
        p = Proc.new{return :a}
        p.call
      end.call
    end
    assert_equal(:a, a)

    def self.b
      lambda do
        p = Proc.new{return :b}
        p.call
      end.call
    end
    assert_equal(:b, b)
