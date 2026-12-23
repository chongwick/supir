  class C
    def m
      defined?(super())
    end
  end
  C.new.m
