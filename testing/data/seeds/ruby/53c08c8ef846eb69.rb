      m = Module.new
      module m::N; end
      -> { Marshal.dump(m::N) }.should.raise(TypeError, /can't dump anonymous module #<Module:0x\h+>::N/)
