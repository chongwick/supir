 class C
                              def method_missing(mid, *args, &block) block end
                            end
                            C.new.m.inspect
