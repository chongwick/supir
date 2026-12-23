class A; def m(a) a end end
                           class B < A; end
                           class C < B; end
                           C.new.m(1)
