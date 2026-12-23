    m = Module.new { class_variable_set(:@@x, 1) }
    a = Class.new
    b = Class.new(a) do
      include m
      class_eval "def self.x; @@x; end"
    end
    assert_equal 1, b.x # warm cache
    a.class_variable_set(:@@x, 2)
    error = assert_raise(RuntimeError) { b.x }
    assert_match(/class variable @@x of .+ is overtaken by .+/, error.message)
