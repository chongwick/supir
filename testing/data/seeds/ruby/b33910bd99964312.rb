class A; end
                           class B < A; def m(a) a end end
                           B.new.m(1)
