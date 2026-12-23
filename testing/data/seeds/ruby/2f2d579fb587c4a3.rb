  class C
    def x=(n)
    end
    def m
      self.x = :ok
    end
  end
  C.new.m
