class A; def m(a) a end end
                           class B < A; end
                           B.new.m(1)
