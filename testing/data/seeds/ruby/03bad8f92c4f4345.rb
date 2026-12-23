begin
      before = GC.auto_compact
      GC.auto_compact = true
      assert_predicate GC, :auto_compact
    ensure
      GC.auto_compact = before
end
