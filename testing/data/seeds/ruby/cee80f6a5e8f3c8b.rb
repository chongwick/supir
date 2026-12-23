    assert_raise(ArgumentError) do
      {a: 1}.each(&->(k, v) {})
    end
