      -> {
        (..'a').reverse_each { |x| x }
      }.should.raise(TypeError, /can't iterate from NilClass/)
