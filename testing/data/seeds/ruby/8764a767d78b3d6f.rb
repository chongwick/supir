    -> {
      eval('KernelSpecs::EvalTest.call_yield') { "content" }
    }.should.raise(LocalJumpError)
