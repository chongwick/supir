 Object.__send__(:remove_const, :FalseClass)
                            GC.start
                            false.inspect
