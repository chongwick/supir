    assert_raise(TypeError) do
      c = Class.new
      mixin = Module.new

      Module.new do
        refine c do
          prepend mixin
        end
      end
    end
