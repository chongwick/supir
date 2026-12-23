    stress = nil
    original_gc_stress = GC.stress

    begin
      GC.stress = Object.new
      stress = GC.stress
    ensure
      GC.stress = original_gc_stress
    end

    assert_equal(true, stress)
