 class C
                              def method_missing(mid, *args) args end
                            end
                            C.new.m(1,2).inspect
