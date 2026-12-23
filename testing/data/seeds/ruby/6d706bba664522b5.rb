    assert_raise(ArgumentError) do
      Module.new {
        refine(String, &Proc.new {})
      }
    end
