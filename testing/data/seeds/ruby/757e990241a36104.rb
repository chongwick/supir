    -> {
      eval("class singleton_class::A; @@doesnt_exist end", binding, __FILE__, __LINE__)
    }.should.raise(NameError) {|e| e.receiver.should.equal?(singleton_class::A) }
