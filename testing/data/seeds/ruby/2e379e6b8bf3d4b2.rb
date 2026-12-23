    class EvalSpecs
      method(:eval).call("def eval_spec_method_call; end")
      EvalSpecs.should.method_defined?(:eval_spec_method_call, false)
    end
