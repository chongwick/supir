    m = Module.new
    n = Module.new
    b = Class.new do
      include m
      include n
      class_eval "def self.x; @@x; end"
    end
    m.class_variable_set(:@@x, 1)
    assert_equal 1, b.x # warm cache
    n.class_variable_set(:@@x, 2)
    error = assert_raise(RuntimeError) { b.x }
    assert_match(/class variable @@x of .+ is overtaken by .+/, error.message)
