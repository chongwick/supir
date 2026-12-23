class A; end
                           module M; def m(a) a end end
                           class B < A; include M; end
                           B.new.m(1)
