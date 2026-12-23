    obj = Object.new
    def obj.method_missing(*) = nil
    out = Object.new
    def out.write(*) = nil
    def out.puts(*) = yield # called without a block; must raise, not crash
    begin
      original_stdout, $stdout = $stdout, out
      [1].zip(obj)
      assert_raise(LocalJumpError) { puts 1 }
    ensure
      $stdout = original_stdout
    end
