    no_inspect_key = Class.new { undef_method :inspect }.new.freeze
    refute Ractor.shareable?({ no_inspect_key => +"mutable" }.freeze)

    bad_inspect_key = Class.new do
      def inspect = raise "should not inspect"
    end.new.freeze
    refute Ractor.shareable?({ bad_inspect_key => +"mutable" }.freeze)
