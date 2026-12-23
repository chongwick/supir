class A; def m(a) a end end
                           module M; end
                           class B < A; include M; end
                           B.new.m(1)
