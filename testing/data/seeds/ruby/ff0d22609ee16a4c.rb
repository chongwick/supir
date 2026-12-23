 class C
                              def method_missing(mid, *args) mid end
                            end
                            C.new.m.inspect
